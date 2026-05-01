import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { CategoriesService, CreateCategoryDto } from './categories.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/roles.guard';
import { Public } from '../auth/public.decorator';

@Controller('categories')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @Public()
  @Get()
  findAll() { return this.categoriesService.findAll(); }

  @Public()
  @Get(':slug')
  findOne(@Param('slug') slug: string) { return this.categoriesService.findOne(slug); }

  @Post()
  @Roles('ADMIN')
  create(@Body() dto: CreateCategoryDto) { return this.categoriesService.create(dto); }

  @Put(':id')
  @Roles('ADMIN')
  update(@Param('id') id: string, @Body() dto: Partial<CreateCategoryDto>) { return this.categoriesService.update(id, dto); }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) { return this.categoriesService.remove(id); }
}
