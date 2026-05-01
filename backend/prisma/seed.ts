import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@mannova.pk' },
    update: {},
    create: {
      email: 'admin@mannova.pk',
      password: hashedPassword,
      name: 'Admin',
      role: 'ADMIN',
    },
  });

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'wash-wear' },
      update: {},
      create: { name: 'Wash & Wear', slug: 'wash-wear', description: 'Premium Wash & Wear fabric' },
    }),
    prisma.category.upsert({
      where: { slug: 'premium-light' },
      update: {},
      create: { name: 'Premium Light', slug: 'premium-light', description: 'Mannova Premium Light Collection' },
    }),
    prisma.category.upsert({
      where: { slug: 'new-in' },
      update: {},
      create: { name: 'New In', slug: 'new-in', description: 'Latest arrivals' },
    }),
    prisma.category.upsert({
      where: { slug: 'bonanza-satrangi' },
      update: {},
      create: { name: 'Bonanza Satrangi', slug: 'bonanza-satrangi', description: 'Bonanza Satrangi Collection' },
    }),
  ]);

  // Create sample products
  const products = [
    { name: 'Elite Class - Premium Wash & Wear - Cream', slug: 'elite-class-premium-wash-wear-cream', price: 3999, comparePrice: 7998, color: 'Cream', brand: 'Elite Class', categoryId: categories[0].id },
    { name: 'Elite Class - Premium Wash & Wear - Charcoal', slug: 'elite-class-premium-wash-wear-charcoal', price: 3999, comparePrice: 7998, color: 'Charcoal', brand: 'Elite Class', categoryId: categories[0].id },
    { name: 'Elite Class - Premium Wash & Wear - Grey', slug: 'elite-class-premium-wash-wear-grey', price: 3999, comparePrice: 7998, color: 'Grey', brand: 'Elite Class', categoryId: categories[0].id },
    { name: 'Elite Class - Premium Wash & Wear - Dark Grey', slug: 'elite-class-premium-wash-wear-dark-grey', price: 3999, comparePrice: 7998, color: 'Dark Grey', brand: 'Elite Class', categoryId: categories[0].id },
    { name: 'EDENROBE Men\'s Collection D-8810', slug: 'edenrobe-mens-d-8810', price: 2699, comparePrice: 5998, color: 'Midnight Blue', brand: 'EDENROBE', categoryId: categories[2].id },
    { name: 'EDENROBE Men\'s Collection D-8811', slug: 'edenrobe-mens-d-8811', price: 2699, comparePrice: 5998, color: 'Sea Green', brand: 'EDENROBE', categoryId: categories[2].id },
    { name: 'EDENROBE Men\'s Collection D-8815', slug: 'edenrobe-mens-d-8815', price: 2699, comparePrice: 5998, color: 'Turkish Coffee', brand: 'EDENROBE', categoryId: categories[2].id },
    { name: 'EDENROBE Men\'s Collection D-8818', slug: 'edenrobe-mens-d-8818', price: 2699, comparePrice: 5998, color: 'Peanut Butter', brand: 'EDENROBE', categoryId: categories[2].id },
    { name: 'All Season Wash & Wear (Charcoal Grey)', slug: 'all-season-wash-wear-charcoal-grey', price: 3999, comparePrice: 7998, color: 'Charcoal Grey', brand: 'Mannova', categoryId: categories[0].id, featured: true },
    { name: 'Bonanza Satrangi Wash & Wear - Black', slug: 'bonanza-satrangi-wash-wear-black', price: 3500, comparePrice: 7000, color: 'Black', brand: 'Bonanza Satrangi', categoryId: categories[3].id },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        ...product,
        images: [],
        inStock: true,
        stockCount: 50,
        tags: ['men', 'unstitched', 'suit'],
      },
    });
  }

  console.log('✅ Seed completed');
  console.log('Admin login: admin@mannova.pk / admin123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
