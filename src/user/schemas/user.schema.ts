import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { softDeletePlugin } from '../../common/plugins/soft-delete.plugin';
@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true }) name: string;
  @Prop({ required: true, unique: true }) email: string;
  @Prop() password?: string;
  @Prop() googleId?: string;
  @Prop({ default: 'user' }) role: string;
  @Prop({ default: false }) isDeleted: boolean;
  @Prop({ default: null }) deletedAt: Date;
}
export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.plugin(softDeletePlugin);
