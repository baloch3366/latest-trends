
import { NextResponse } from 'next/server';
import { getAllProducts } from '@/lib/services/product-service';

export async function GET() {
  try {
    const products = await getAllProducts();

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { message: 'Error fetching products' },
      { status: 500 }
    );
  }
}

