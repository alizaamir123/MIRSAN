import fs from 'fs';
import path from 'path';
import { Pool } from 'pg';
import { CartEvent, ContactMessage, Order, Product, ProductCategory, User } from './types';

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;

let pool: Pool | null = null;
if (connectionString) {
  pool = new Pool({
    connectionString,
    ssl: connectionString.includes('localhost') ? false : { rejectUnauthorized: false },
  });
}

const LOCAL_DATA_FILE = path.join(process.cwd(), '.mirsan-data.json');

const SEED_PRODUCTS: Omit<Product, 'id' | 'createdAt'>[] = [
  {
    slug: 'relaxed-tailored-pants-white',
    name: 'Relaxed Tailored Pants - White',
    category: 'trousers',
    color: 'White',
    price: 2995,
    compareAtPrice: 5990,
    description:
      'Crafted from breathable cotton-linen blend with a relaxed tailored silhouette, elasticated drawstring waist, and side pockets. Effortless comfort for everyday smart-casual wear.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: ['/images/trouser-white.png'],
    inStock: true,
    featured: true,
  },
  {
    slug: 'relaxed-tailored-pants-sand-beige',
    name: 'Relaxed Tailored Pants - Sand Beige',
    category: 'trousers',
    color: 'Sand Beige',
    price: 3495,
    compareAtPrice: 5990,
    description:
      'Our signature relaxed tailored trouser in warm Sand Beige. Designed with a clean drape, concealed drawstring, and soft-touch finish.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: ['/images/trouser-beige.png'],
    inStock: true,
    featured: true,
  },
  {
    slug: 'deep-steel-blue-slim-fit-dress-pants',
    name: 'Deep Steel Blue Slim-Fit Dress Pants',
    category: 'dress-pants',
    color: 'Deep Steel Blue',
    price: 4250,
    compareAtPrice: null,
    description:
      'Precision-tailored slim-fit dress pants in Deep Steel Blue. Features a structured waistband, crisp front crease, and wrinkle-resistant suiting fabric.',
    sizes: ['30', '32', '34', '36', '38'],
    images: ['/images/dress-steel-blue.png'],
    inStock: true,
    featured: true,
  },
  {
    slug: 'slate-grey-slim-fit-dress-pants',
    name: 'Slate Grey Slim-Fit Dress Pants',
    category: 'dress-pants',
    color: 'Slate Grey',
    price: 4250,
    compareAtPrice: null,
    description:
      'Versatile Slate Grey slim-fit dress pants tailored for boardroom meetings and formal evenings. Breathable stretch-wool blend for all-day movement.',
    sizes: ['30', '32', '34', '36', '38'],
    images: ['/images/dress-slate-grey.png'],
    inStock: true,
    featured: true,
  },
  {
    slug: 'dark-charcoal-slim-fit-dress-pants',
    name: 'Dark Charcoal Slim-Fit Dress Pants',
    category: 'dress-pants',
    color: 'Dark Charcoal',
    price: 4250,
    compareAtPrice: 4950,
    description:
      'Timeless Dark Charcoal slim-fit dress pants with a modern tapered leg, horn-style button closure, and fine twill texture.',
    sizes: ['30', '32', '34', '36', '38'],
    images: ['/images/dress-charcoal.png'],
    inStock: true,
    featured: true,
  },
];

interface LocalStore {
  products: Product[];
  orders: Order[];
  messages?: ContactMessage[];
  users?: User[];
  cartEvents?: CartEvent[];
}

function readLocalStore(): LocalStore {
  if (!fs.existsSync(LOCAL_DATA_FILE)) {
    const seeded: LocalStore = {
      products: SEED_PRODUCTS.map((p, idx) => ({
        ...p,
        id: `prod_${idx + 1}`,
        createdAt: new Date(Date.now() - idx * 3600_000).toISOString(),
      })),
      orders: [],
    };
    fs.writeFileSync(LOCAL_DATA_FILE, JSON.stringify(seeded, null, 2), 'utf-8');
    return seeded;
  }
  const raw = fs.readFileSync(LOCAL_DATA_FILE, 'utf-8');
  return JSON.parse(raw) as LocalStore;
}

function writeLocalStore(store: LocalStore) {
  fs.writeFileSync(LOCAL_DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

let pgInitialized = false;

async function ensurePgTables() {
  if (!pool || pgInitialized) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      color TEXT NOT NULL,
      price INTEGER NOT NULL,
      compare_at_price INTEGER,
      description TEXT NOT NULL,
      sizes JSONB NOT NULL DEFAULT '[]'::jsonb,
      images JSONB NOT NULL DEFAULT '[]'::jsonb,
      in_stock BOOLEAN NOT NULL DEFAULT true,
      featured BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      shipping_address TEXT NOT NULL,
      city TEXT NOT NULL,
      items JSONB NOT NULL DEFAULT '[]'::jsonb,
      total_amount INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS cart_events (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      product_name TEXT NOT NULL,
      color TEXT NOT NULL,
      size TEXT NOT NULL,
      price INTEGER NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const countRes = await pool.query('SELECT COUNT(*)::int AS count FROM products');
  if (countRes.rows[0].count === 0) {
    for (let i = 0; i < SEED_PRODUCTS.length; i++) {
      const p = SEED_PRODUCTS[i];
      await pool.query(
        `INSERT INTO products (id, slug, name, category, color, price, compare_at_price, description, sizes, images, in_stock, featured)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10::jsonb, $11, $12)
         ON CONFLICT (slug) DO NOTHING`,
        [
          `prod_${i + 1}`,
          p.slug,
          p.name,
          p.category,
          p.color,
          p.price,
          p.compareAtPrice ?? null,
          p.description,
          JSON.stringify(p.sizes),
          JSON.stringify(p.images),
          p.inStock,
          p.featured,
        ]
      );
    }
  }
  pgInitialized = true;
}

function mapPgProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    category: row.category as ProductCategory,
    color: String(row.color),
    price: Number(row.price),
    compareAtPrice: row.compare_at_price !== null ? Number(row.compare_at_price) : null,
    description: String(row.description),
    sizes: Array.isArray(row.sizes) ? (row.sizes as string[]) : [],
    images: Array.isArray(row.images) ? (row.images as string[]) : [],
    inStock: Boolean(row.in_stock),
    featured: Boolean(row.featured),
    createdAt: new Date(String(row.created_at)).toISOString(),
  };
}

export async function getProducts(filters?: {
  category?: string;
  search?: string;
  sort?: string;
}): Promise<Product[]> {
  let products: Product[];

  if (pool) {
    await ensurePgTables();
    const res = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    products = res.rows.map(mapPgProduct);
  } else {
    products = readLocalStore().products;
  }

  if (filters?.category && filters.category !== 'all') {
    products = products.filter((p) => p.category === filters.category);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }
  if (filters?.sort === 'price-asc') {
    products.sort((a, b) => a.price - b.price);
  } else if (filters?.sort === 'price-desc') {
    products.sort((a, b) => b.price - a.price);
  } else {
    products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return products;
}

export async function getProductBySlug(slugOrId: string): Promise<Product | null> {
  if (pool) {
    await ensurePgTables();
    const res = await pool.query('SELECT * FROM products WHERE slug = $1 OR id = $1 LIMIT 1', [
      slugOrId,
    ]);
    return res.rows[0] ? mapPgProduct(res.rows[0]) : null;
  }
  const store = readLocalStore();
  return store.products.find((p) => p.slug === slugOrId || p.id === slugOrId) ?? null;
}

export async function createProduct(
  input: Omit<Product, 'id' | 'slug' | 'createdAt'>
): Promise<Product> {
  const id = `prod_${Date.now()}`;
  const baseSlug = input.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
  const createdAt = new Date().toISOString();

  const product: Product = { ...input, id, slug, createdAt };

  if (pool) {
    await ensurePgTables();
    await pool.query(
      `INSERT INTO products (id, slug, name, category, color, price, compare_at_price, description, sizes, images, in_stock, featured, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10::jsonb, $11, $12, $13)`,
      [
        product.id,
        product.slug,
        product.name,
        product.category,
        product.color,
        product.price,
        product.compareAtPrice ?? null,
        product.description,
        JSON.stringify(product.sizes),
        JSON.stringify(product.images),
        product.inStock,
        product.featured,
        product.createdAt,
      ]
    );
  } else {
    const store = readLocalStore();
    store.products.unshift(product);
    writeLocalStore(store);
  }

  return product;
}

export async function updateProduct(
  slugOrId: string,
  updates: Partial<Omit<Product, 'id' | 'slug' | 'createdAt'>>
): Promise<Product | null> {
  const existing = await getProductBySlug(slugOrId);
  if (!existing) return null;

  const updated: Product = { ...existing, ...updates };

  if (pool) {
    await ensurePgTables();
    await pool.query(
      `UPDATE products
       SET name = $1, category = $2, color = $3, price = $4, compare_at_price = $5,
           description = $6, sizes = $7::jsonb, images = $8::jsonb, in_stock = $9, featured = $10
       WHERE id = $11`,
      [
        updated.name,
        updated.category,
        updated.color,
        updated.price,
        updated.compareAtPrice ?? null,
        updated.description,
        JSON.stringify(updated.sizes),
        JSON.stringify(updated.images),
        updated.inStock,
        updated.featured,
        existing.id,
      ]
    );
  } else {
    const store = readLocalStore();
    const idx = store.products.findIndex((p) => p.id === existing.id);
    if (idx !== -1) {
      store.products[idx] = updated;
      writeLocalStore(store);
    }
  }

  return updated;
}

export async function deleteProduct(slugOrId: string): Promise<boolean> {
  const existing = await getProductBySlug(slugOrId);
  if (!existing) return false;

  if (pool) {
    await ensurePgTables();
    await pool.query('DELETE FROM products WHERE id = $1', [existing.id]);
  } else {
    const store = readLocalStore();
    store.products = store.products.filter((p) => p.id !== existing.id);
    writeLocalStore(store);
  }
  return true;
}

export async function getOrders(): Promise<Order[]> {
  if (pool) {
    await ensurePgTables();
    const res = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    return res.rows.map((row) => ({
      id: String(row.id),
      customerName: String(row.customer_name),
      customerEmail: String(row.customer_email),
      customerPhone: String(row.customer_phone),
      shippingAddress: String(row.shipping_address),
      city: String(row.city),
      items: Array.isArray(row.items) ? row.items : [],
      totalAmount: Number(row.total_amount),
      status: row.status as Order['status'],
      createdAt: new Date(String(row.created_at)).toISOString(),
    }));
  }
  return readLocalStore().orders;
}

export async function createOrder(
  input: Omit<Order, 'id' | 'status' | 'createdAt'>
): Promise<Order> {
  const order: Order = {
    ...input,
    id: `ORD-${Date.now().toString().slice(-6)}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  if (pool) {
    await ensurePgTables();
    await pool.query(
      `INSERT INTO orders (id, customer_name, customer_email, customer_phone, shipping_address, city, items, total_amount, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9, $10)`,
      [
        order.id,
        order.customerName,
        order.customerEmail,
        order.customerPhone,
        order.shippingAddress,
        order.city,
        JSON.stringify(order.items),
        order.totalAmount,
        order.status,
        order.createdAt,
      ]
    );
  } else {
    const store = readLocalStore();
    store.orders.unshift(order);
    writeLocalStore(store);
  }
  return order;
}

export async function updateOrderStatus(
  id: string,
  status: Order['status']
): Promise<Order | null> {
  if (pool) {
    await ensurePgTables();
    const res = await pool.query('UPDATE orders SET status = $1 WHERE id = $2 RETURNING *', [
      status,
      id,
    ]);
    if (!res.rows[0]) return null;
    const row = res.rows[0];
    return {
      id: String(row.id),
      customerName: String(row.customer_name),
      customerEmail: String(row.customer_email),
      customerPhone: String(row.customer_phone),
      shippingAddress: String(row.shipping_address),
      city: String(row.city),
      items: Array.isArray(row.items) ? row.items : [],
      totalAmount: Number(row.total_amount),
      status: row.status as Order['status'],
      createdAt: new Date(String(row.created_at)).toISOString(),
    };
  }
  const store = readLocalStore();
  const order = store.orders.find((o) => o.id === id);
  if (!order) return null;
  order.status = status;
  writeLocalStore(store);
  return order;
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  if (pool) {
    await ensurePgTables();
    const res = await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
    return res.rows.map((row) => ({
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      phone: String(row.phone || ''),
      subject: String(row.subject),
      message: String(row.message),
      status: row.status as ContactMessage['status'],
      createdAt: new Date(String(row.created_at)).toISOString(),
    }));
  }
  return readLocalStore().messages || [];
}

export async function createContactMessage(
  input: Omit<ContactMessage, 'id' | 'status' | 'createdAt'>
): Promise<ContactMessage> {
  const msg: ContactMessage = {
    ...input,
    id: `MSG-${Date.now().toString().slice(-6)}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  if (pool) {
    await ensurePgTables();
    await pool.query(
      `INSERT INTO contact_messages (id, name, email, phone, subject, message, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [msg.id, msg.name, msg.email, msg.phone, msg.subject, msg.message, msg.status, msg.createdAt]
    );
  } else {
    const store = readLocalStore();
    store.messages = [msg, ...(store.messages || [])];
    writeLocalStore(store);
  }
  return msg;
}

export async function updateContactMessageStatus(
  id: string,
  status: ContactMessage['status']
): Promise<ContactMessage | null> {
  if (pool) {
    await ensurePgTables();
    const res = await pool.query(
      'UPDATE contact_messages SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    if (!res.rows[0]) return null;
    const row = res.rows[0];
    return {
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      phone: String(row.phone || ''),
      subject: String(row.subject),
      message: String(row.message),
      status: row.status as ContactMessage['status'],
      createdAt: new Date(String(row.created_at)).toISOString(),
    };
  }
  const store = readLocalStore();
  const msg = (store.messages || []).find((m) => m.id === id);
  if (!msg) return null;
  msg.status = status;
  writeLocalStore(store);
  return msg;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const normalized = email.trim().toLowerCase();
  if (pool) {
    await ensurePgTables();
    const res = await pool.query('SELECT * FROM users WHERE LOWER(email) = $1 LIMIT 1', [
      normalized,
    ]);
    if (!res.rows[0]) return null;
    const row = res.rows[0];
    return {
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      password: String(row.password),
      role: row.role as User['role'],
      createdAt: new Date(String(row.created_at)).toISOString(),
    };
  }
  const store = readLocalStore();
  return (store.users || []).find((u) => u.email.toLowerCase() === normalized) ?? null;
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
}): Promise<User> {
  const user: User = {
    id: `USR-${Date.now().toString().slice(-6)}`,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    password: input.password,
    role: 'user',
    createdAt: new Date().toISOString(),
  };

  if (pool) {
    await ensurePgTables();
    await pool.query(
      `INSERT INTO users (id, name, email, password, role, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [user.id, user.name, user.email, user.password, user.role, user.createdAt]
    );
  } else {
    const store = readLocalStore();
    store.users = [user, ...(store.users || [])];
    writeLocalStore(store);
  }
  return user;
}

export async function getCartEvents(): Promise<CartEvent[]> {
  if (pool) {
    await ensurePgTables();
    const res = await pool.query('SELECT * FROM cart_events ORDER BY created_at DESC LIMIT 50');
    return res.rows.map((row) => ({
      id: String(row.id),
      productId: String(row.product_id),
      productName: String(row.product_name),
      color: String(row.color),
      size: String(row.size),
      price: Number(row.price),
      quantity: Number(row.quantity),
      createdAt: new Date(String(row.created_at)).toISOString(),
    }));
  }
  return (readLocalStore().cartEvents || []).slice(0, 50);
}

export async function createCartEvent(
  input: Omit<CartEvent, 'id' | 'createdAt'>
): Promise<CartEvent> {
  const evt: CartEvent = {
    ...input,
    id: `CART-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toISOString(),
  };

  if (pool) {
    await ensurePgTables();
    await pool.query(
      `INSERT INTO cart_events (id, product_id, product_name, color, size, price, quantity, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [evt.id, evt.productId, evt.productName, evt.color, evt.size, evt.price, evt.quantity, evt.createdAt]
    );
  } else {
    const store = readLocalStore();
    store.cartEvents = [evt, ...(store.cartEvents || [])].slice(0, 50);
    writeLocalStore(store);
  }
  return evt;
}
