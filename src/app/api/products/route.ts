import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createProduct, getProducts } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined;
    const search = searchParams.get('search') || undefined;
    const sort = searchParams.get('sort') || undefined;

    const products = await getProducts({ category, search, sort });
    return NextResponse.json({ products });
  } catch (error) {
    console.error('GET /api/products error:', error);
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const name = String(body.name || '').trim();
    const category = body.category === 'dress-pants' ? 'dress-pants' : 'trousers';
    const color = String(body.color || '').trim();
    const price = Number(body.price);
    const compareAtPrice = body.compareAtPrice ? Number(body.compareAtPrice) : null;
    const description = String(body.description || '').trim();
    const sizes = Array.isArray(body.sizes)
      ? body.sizes.map(String)
      : ['S', 'M', 'L', 'XL'];
    const images = Array.isArray(body.images) && body.images.length > 0
      ? body.images.map(String)
      : ['/images/trouser-white.png'];
    const inStock = body.inStock !== undefined ? Boolean(body.inStock) : true;
    const featured = Boolean(body.featured);

    if (!name || !color || !Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { error: 'Name, color, and a valid price are required' },
        { status: 400 }
      );
    }

    const product = await createProduct({
      name,
      category,
      color,
      price,
      compareAtPrice,
      description: description || `${name} in ${color} by MIRSAN.`,
      sizes,
      images,
      inStock,
      featured,
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error('POST /api/products error:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
