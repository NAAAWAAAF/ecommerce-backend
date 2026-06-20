import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Brand } from './schemas/brand.schema';

@Injectable()
export class BrandService {
  constructor(@InjectModel(Brand.name) private brandModel: Model<Brand>) {}

  async create(data: any): Promise<Brand> {
    return new this.brandModel(data).save();
  }

  async findAll(): Promise<Brand[]> {
    return this.brandModel.find().exec();
  }

  async findOne(id: string): Promise<Brand> {
    return this.brandModel.findById(id).exec();
  }

  async update(id: string, data: any): Promise<Brand> {
    return this.brandModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async remove(id: string): Promise<any> {
    const brand = await this.brandModel.findById(id);
    return (brand as any)?.softDelete();
  }
}
