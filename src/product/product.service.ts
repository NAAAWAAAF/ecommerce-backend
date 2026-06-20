import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schemas/product.schema';
@Injectable()
export class ProductService {
  constructor(@InjectModel(Product.name) private productModel: Model<Product>) {}
  async create(data: any) { return new this.productModel(data).save(); }
  async findAll() { return this.productModel.find().populate('category brand').exec(); }
  async findOne(id: string) { return this.productModel.findById(id).populate('category brand').exec(); }
  async update(id: string, data: any) { return this.productModel.findByIdAndUpdate(id, data, { new: true }).exec(); }
  async remove(id: string) { const product = await this.productModel.findById(id); return product ? (product as any).softDelete() : null; }
}
