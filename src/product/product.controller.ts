import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { AuthGuard } from '@nestjs/passport';
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}
  @Post() @UseGuards(AuthGuard('jwt')) create(@Body() dto: any) { return this.productService.create(dto); }
  @Get() findAll() { return this.productService.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.productService.findOne(id); }
  @Patch(':id') @UseGuards(AuthGuard('jwt')) update(@Param('id') id: string, @Body() dto: any) { return this.productService.update(id, dto); }
  @Delete(':id') @UseGuards(AuthGuard('jwt')) remove(@Param('id') id: string) { return this.productService.remove(id); }
}
