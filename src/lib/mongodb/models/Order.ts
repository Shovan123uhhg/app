import mongoose, { Schema, Document } from 'mongoose';

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  color: string;
  size: string;
  sku: string;
  sellerUid: string;
}

interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  landmark?: string;
}

interface Order extends Document {
  _id: mongoose.Types.ObjectId;
  userId: string;
  orderNumber: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema: Schema<OrderItem> = new Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  image: { type: String, required: true },
  color: { type: String, required: true },
  size: { type: String, required: true },
  sku: { type: String, required: true },
  sellerUid: { type: String, required: false },
});

const ShippingAddressSchema: Schema<ShippingAddress> = new Schema({
  fullName: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  pincode: { type: String, required: true },
  phone: { type: String, required: true },
  landmark: { type: String, required: false },
});

const OrderSchema: Schema<Order> = new Schema({
  userId: { type: String, required: true },
  orderNumber: { type: String, required: true },
  items: { type: [OrderItemSchema], required: true },
  shippingAddress: { type: ShippingAddressSchema, required: true },
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, required: true, default: 'Cash on Delivery' },
  paymentStatus: { 
    type: String, 
    required: true, 
    default: 'pending',
    enum: ['pending', 'paid', 'failed', 'refunded']
  },
  orderStatus: { 
    type: String, 
    required: true, 
    default: 'pending',
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update the updatedAt field on save
OrderSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Add indexes for common queries
OrderSchema.index({ userId: 1 });
OrderSchema.index({ orderNumber: 1 }, { unique: true });
OrderSchema.index({ orderStatus: 1 });
OrderSchema.index({ createdAt: -1 });

// Check if model exists before compiling
const OrderModel = mongoose.models.Order || mongoose.model<Order>('Order', OrderSchema);

export default OrderModel;
export type { Order, OrderItem, ShippingAddress };
