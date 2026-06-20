import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';
@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async findByEmail(email: string) { return this.userModel.findOne({ email }).exec(); }
  async findById(id: string) { return this.userModel.findById(id).exec(); }
  async create(userData: any) {
    const data = { ...userData };
    if (data.password) { const salt = await bcrypt.genSalt(); data.password = await bcrypt.hash(data.password, salt); }
    return new this.userModel(data).save();
  }
  async update(id: string, userData: any) {
    const data = { ...userData };
    if (data.password) { const salt = await bcrypt.genSalt(); data.password = await bcrypt.hash(data.password, salt); }
    return this.userModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }
  async softDelete(id: string) { const user = await this.userModel.findById(id); return user ? (user as any).softDelete() : null; }
}
