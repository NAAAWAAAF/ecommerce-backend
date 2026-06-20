import { Schema } from 'mongoose';
export const softDeletePlugin = (schema: Schema) => {
  schema.add({ isDeleted: { type: Boolean, default: false }, deletedAt: { type: Date, default: null } });
  schema.pre('find', function () { this.where({ isDeleted: false }); });
  schema.pre('findOne', function () { this.where({ isDeleted: false }); });
  schema.pre('aggregate', function () { this.pipeline().unshift({ $match: { isDeleted: { $ne: true } } }); });
  schema.methods.softDelete = async function () { this.isDeleted = true; this.deletedAt = new Date(); return this.save(); };
};
