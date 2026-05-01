import { Controller, Get, Put, Body, Request, Query, UseGuards } from '@nestjs/common';
import { UsersService, UpdateProfileDto } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/roles.guard';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Put('profile')
  updateProfile(@Request() req, @Body() dto: UpdateProfileDto) {
    return this.usersService.updateProfile(req.user.id, dto);
  }

  @Get('admin/all')
  @Roles('ADMIN')
  getAllUsers(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.usersService.getAllUsers(page ? +page : 1, limit ? +limit : 20);
  }
}
