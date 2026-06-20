import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Post() create(@Body() dto: any) { return this.userService.create(dto); }
  @Get(':id') @UseGuards(AuthGuard('jwt')) findOne(@Param('id') id: string) { return this.userService.findById(id); }
  @Patch(':id') @UseGuards(AuthGuard('jwt')) update(@Param('id') id: string, @Body() dto: any) { return this.userService.update(id, dto); }
  @Delete(':id') @UseGuards(AuthGuard('jwt')) remove(@Param('id') id: string) { return this.userService.softDelete(id); }
}
