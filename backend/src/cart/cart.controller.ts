import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { CartService, AddToCartDto } from './cart.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private cartService: CartService) {}

  @Get()
  getCart(@Request() req) {
    return this.cartService.getCart(req.user.id);
  }

  @Post()
  addToCart(@Request() req, @Body() dto: AddToCartDto) {
    return this.cartService.addToCart(req.user.id, dto);
  }

  @Put(':productId')
  updateQuantity(@Request() req, @Param('productId') productId: string, @Body('quantity') quantity: number) {
    return this.cartService.updateQuantity(req.user.id, productId, quantity);
  }

  @Delete(':productId')
  removeFromCart(@Request() req, @Param('productId') productId: string) {
    return this.cartService.removeFromCart(req.user.id, productId);
  }

  @Delete()
  clearCart(@Request() req) {
    return this.cartService.clearCart(req.user.id);
  }

  // Wishlist
  @Get('wishlist')
  getWishlist(@Request() req) {
    return this.cartService.getWishlist(req.user.id);
  }

  @Post('wishlist/:productId')
  toggleWishlist(@Request() req, @Param('productId') productId: string) {
    return this.cartService.toggleWishlist(req.user.id, productId);
  }
}
