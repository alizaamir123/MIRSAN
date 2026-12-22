import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createOrder, getOrders, updateOrderStatus } from '@/lib/db';

export async function GET() {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const orders = await getOrders();
    return NextResponse.json({ orders });
  } catch (error) {
    console.error('GET /api/orders error:', error);
    return NextResponse.json({ error: 'Failed to load orders' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customerName = String(body.customerName || '').trim();
    const customerEmail = String(body.customerEmail || '').trim();
    const customerPhone = String(body.customerPhone || '').trim();
    const shippingAddress = String(body.shippingAddress || '').trim();
    const city = String(body.city || '').trim();
    const items = Array.isArray(body.items) ? body.items : [];
    const totalAmount = Number(body.totalAmount);

    if (
      !customerName ||
      !customerPhone ||
      !shippingAddress ||
      !city ||
      items.length === 0 ||
      !Number.isFinite(totalAmount)
    ) {
      return NextResponse.json(
        { error: 'Please fill in all required shipping fields and have at least one item.' },
        { status: 400 }
      );
    }

    const order = await createOrder({
      customerName,
      customerEmail: customerEmail || 'guest@mirsan.pk',
      customerPhone,
      shippingAddress,
      city,
      items,
      totalAmount,
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error('POST /api/orders error:', error);
    return NextResponse.json({ error: 'Failed to place order' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const id = String(body.id || '');
    const status = body.status;

    if (!id || !['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].includes(status)) {
      return NextResponse.json({ error: 'Invalid order id or status' }, { status: 400 });
    }

    const order = await updateOrderStatus(id, status);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    return NextResponse.json({ order });
  } catch (error) {
    console.error('PATCH /api/orders error:', error);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}
