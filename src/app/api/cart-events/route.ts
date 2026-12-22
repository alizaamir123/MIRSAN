import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createCartEvent, getCartEvents } from '@/lib/db';

export async function GET() {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const events = await getCartEvents();
    return NextResponse.json({ events });
  } catch (error) {
    console.error('GET /api/cart-events error:', error);
    return NextResponse.json({ error: 'Failed to load cart activity' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const evt = await createCartEvent({
      productId: String(body.productId || ''),
      productName: String(body.name || body.productName || ''),
      color: String(body.color || ''),
      size: String(body.size || ''),
      price: Number(body.price || 0),
      quantity: Number(body.quantity || 1),
    });
    return NextResponse.json({ event: evt }, { status: 201 });
  } catch (error) {
    console.error('POST /api/cart-events error:', error);
    return NextResponse.json({ error: 'Failed to log cart event' }, { status: 500 });
  }
}
