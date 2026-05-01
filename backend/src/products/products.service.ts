import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IsString, IsNumber, IsOptional, IsBoolean, IsArray } from 'class-validator';

export class CreateProductDto {
  @IsString() name: string;
  @IsString() slug: string;
  @IsOptional() @IsString() description?: string;
  @IsNumber() price: number;
  @IsOptional() @IsNumber() comparePrice?: number;
  @IsOptional() @IsArray() images?: string[];
  @IsOptional() @IsBoolean() inStock?: boolean;
  @IsOptional() @IsNumber() stockCount?: number;
  @IsOptional() @IsString() fabric?: string;
  @IsOptional() @IsString() brand?: string;
  @IsOptional() @IsString() color?: string;
  @IsOptional() @IsArray() tags?: string[];
  @IsOptional() @IsBoolean() featured?: boolean;
  @IsString() categoryId: string;
}

export class UpdateProductDto extends CreateProductDto {}

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: {
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    featured?: boolean;
    page?: number;
    limit?: number;
    sort?: string;
  }) {
    const { category, search, minPrice, maxPrice, featured, page = 1, limit = 24, sort = 'createdAt' } = query;

    const where: any = {};
    if (category) where.category = { slug: category };
    if (search) where.name = { contains: search, mode: 'insensitive' };
    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) where.price.gte = minPrice;
      if (maxPrice !== undefined) where.price.lte = maxPrice;
    }
    if (featured !== undefined) where.featured = featured;

    const orderBy: any = {};
    if (sort === 'price_asc') orderBy.price = 'asc';
    else if (sort === 'price_desc') orderBy.price = 'desc';
    else orderBy.createdAt = 'desc';

    const skip = (page - 1) * limit;
    const [total, products] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        include: { category: true },
        orderBy,
        skip,
        take: limit,
      }),
    ]);

    return {
      data: products,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findOne(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug },
      include: { category: true },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async findById(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async create(dto: CreateProductDto) {
    return this.prisma.product.create({
      data: dto,
      include: { category: true },
    });
  }

  async update(id: string, dto: Partial<UpdateProductDto>) {
    return this.prisma.product.update({
      where: { id },
      data: dto,
      include: { category: true },
    });
  }

  async remove(id: string) {
    return this.prisma.product.delete({ where: { id } });
  }

  async getFeatured() {
    return this.prisma.product.findMany({
      where: { featured: true, inStock: true },
      include: { category: true },
      take: 8,
      orderBy: { createdAt: 'desc' },
    });
  }
}
