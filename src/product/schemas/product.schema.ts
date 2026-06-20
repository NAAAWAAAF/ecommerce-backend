import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { softDeletePlugin } from '../../common/plugins/soft-delete.plugin';
@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true }) name: string;
  @Prop() description: string;
  @Prop({ required: true }) price: number;
  @Prop({ required: true }) stock: number;
  @Prop({ type: Types.ObjectId, ref: 'Category', required: true }) category: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Brand', required: true }) brand: Types.ObjectId;
  @Prop([String]) images: string[];
  @Prop({ default: false }) isDeleted: boolean;
  @Prop({ default: null }) deletedAt: Date;
}
export const ProductSchema = SchemaFactory.createForClass(Product);
ProductSchema.plugin(softDeletePlugin);
