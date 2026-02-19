import mongoose, { Schema, Document } from 'mongoose';

interface Size {
  size: string;
  sku: string;
  originalPrice: number;
  sellingPrice: number;
  quantity: number;
  condition: string;
}

interface Variant {
  color: string;
  images: string[];
  sizes: Size[];
}

interface Seller {
  name: string;
  phone: string;
}

interface Product extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  brand: string;
  description: string;
  category: string;
  subcategory: string;
  specifications: string;
  sellerUid: string;
  seller: Seller;
  variants: Variant[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SizeSchema: Schema<Size> = new Schema({
  size: { type: String, required: true },
  sku: { type: String, required: true },
  originalPrice: { type: Number, required: true },
  sellingPrice: { type: Number, required: true },
  quantity: { type: Number, required: true },
  condition: { type: String, required: true },
});

const VariantSchema: Schema<Variant> = new Schema({
  color: { type: String, required: true },
  images: { type: [String], required: true },
  sizes: { type: [SizeSchema], required: true },
});

const SellerSchema: Schema<Seller> = new Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
});

const ProductSchema: Schema<Product> = new Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  subcategory: { type: String, required: true },
  specifications: { type: String, required: true },
  sellerUid: { type: String, required: true },
  seller: { type: SellerSchema, required: true },
  variants: { type: [VariantSchema], required: true },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update the updatedAt field on save
ProductSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Add indexes for searchable fields
ProductSchema.index({ name: 'text', brand: 'text', description: 'text', category: 'text', subcategory: 'text' });
ProductSchema.index({ name: 1 });
ProductSchema.index({ brand: 1 });
ProductSchema.index({ category: 1 });
ProductSchema.index({ subcategory: 1 });

// Check if model exists before compiling
const ProductModel = mongoose.models.Product || mongoose.model<Product>('Product', ProductSchema);

export default ProductModel;
export type { Product, Variant, Size, Seller };
