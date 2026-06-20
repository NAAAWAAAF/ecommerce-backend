import { Controller, Get, Post, Body, Delete, Param, UseGuards, Req, BadRequestException } from '@nestjs/common';
import { CartService } from './cart.service';
import { AuthGuard } from '@nestjs/passport';
@Controller('cart') @UseGuards(AuthGuard('jwt'))
export class CartController {
  constructor(private readonly cartService: CartService) {}
  @Get() async getCart(@Req() req) { return this.cartService.getCart(req.user.userId); }
  @Post() async updateCart(@Req() req, @Body() item: any) { return this.cartService.updateCart(req.user.userId, item); }
  @Post('apply-coupon') async applyCoupon(@Req() req, @Body('code') code: string) { return { message: "Coupons enabled" }; }
  @Delete(':productId') async removeItem(@Req() req, @Param('productId') productId: string) { return this.cartService.removeItem(req.user.userId, productId); }
  @Delete() async clearCart(@Req() req) { return this.cartService.clearCart(req.user.userId); }
}
