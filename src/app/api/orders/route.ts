import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb/connection';
import OrderModel from '@/lib/mongodb/models/Order';
import { Order, ShippingAddress } from '@/lib/mongodb/models/Order';

// Create a new order
export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { userId, items, shippingAddress, totalAmount, paymentMethod } = body;

    if (!userId || !items || !shippingAddress || !totalAmount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate unique order number
    const orderNumber = `ORD${Date.now()}${Math.floor(Math.random() * 1000)}`;

    const order = new OrderModel({
      userId,
      orderNumber,
      items,
      shippingAddress,
      totalAmount,
      paymentMethod: paymentMethod || 'Cash on Delivery',
      paymentStatus: 'pending',
      orderStatus: 'pending',
    });

    const savedOrder = await order.save();

    return NextResponse.json({
      success: true,
      order: savedOrder,
    });
  } catch (error: any) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    );
  }
}

// Get orders for a specific user
export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const orderId = searchParams.get('id');

    if (orderId) {
      // Fetch single order by ID
      console.log('Fetching order by ID:', orderId);
      const order = await OrderModel.findById(orderId).lean();
      
      if (!order) {
        return NextResponse.json(
          { error: 'Order not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        order,
      });
    } else if (userId) {
      // Fetch orders by user ID
      const orders = await OrderModel.find({ userId })
        .sort({ createdAt: -1 })
        .lean();

      return NextResponse.json({
        success: true,
        orders,
      });
    } else {
      return NextResponse.json(
        { error: 'Either user ID or order ID is required' },
        { status: 400 }
      );
    }
  } catch (error: any) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}
