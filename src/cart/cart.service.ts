import { Injectable, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
@Injectable()
export class CartService {
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}
  private getCartKey(userId: string) { return `cart:${userId}`; }
  async getCart(userId: string) { return (await this.cacheManager.get(this.getCartKey(userId))) || { items: [], userId, coupon: null }; }
  async updateCart(userId: string, item: any) {
    let cart: any = await this.getCart(userId);
    const index = cart.items.findIndex((i: any) => i.productId === item.productId);
    if (index > -1) cart.items[index].quantity += item.quantity; else cart.items.push(item);
    await this.cacheManager.set(this.getCartKey(userId), cart, 3600000);
    return cart;
  }
  async applyCoupon(userId: string, coupon: any) {
    let cart: any = await this.getCart(userId);
    cart.coupon = coupon;
    await this.cacheManager.set(this.getCartKey(userId), cart, 3600000);
    return cart;
  }
  async removeItem(userId: string, productId: string) {
    let cart: any = await this.getCart(userId);
    cart.items = cart.items.filter((i: any) => i.productId !== productId);
    await this.cacheManager.set(this.getCartKey(userId), cart, 3600000);
    return cart;
  }
  async clearCart(userId: string) { await this.cacheManager.del(this.getCartKey(userId)); }
}
