import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb/connection';
import OrderModel from '@/lib/mongodb/models/Order';
import mongoose from 'mongoose';

// Get a single order by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectToDatabase();

    console.log('Fetching order with ID:', id);
    console.log('Is valid ObjectId:', mongoose.Types.ObjectId.isValid(id));

    const order = await OrderModel.findById(id).lean();

    if (!order) {
      console.log('Order not found');
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    console.log('Found order:', order);
    return NextResponse.json({
      success: true,
      order,
    });
  } catch (error: any) {
    console.error('Error fetching order:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch order' },
      { status: 500 }
    );
  }
}
