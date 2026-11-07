# 🛍️ ArkanStore — Full-Stack E-Commerce Platform

A complete e-commerce platform inspired by ArkanStore.pk, built with **NestJS**, **PostgreSQL**, **Prisma ORM**, and **Next.js 14**.

---

## 📁 Project Structure

```
ArkanStore/
├── backend/          ← NestJS REST API
│   ├── prisma/
│   │   ├── schema.prisma      ← Database schema
│   │   └── seed.ts            ← Sample data seeder
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       ├── prisma/            ← Prisma service (global)
│       ├── auth/              ← JWT auth (register/login)
│       ├── users/             ← User profile management
│       ├── products/          ← Products CRUD
│       ├── categories/        ← Categories CRUD
│       ├── cart/              ← Cart + Wishlist
│       └── orders/            ← Orders + Admin stats
│
└── frontend/         ← Next.js 14 App
    └── src/
        ├── app/
        │   ├── page.tsx               ← Homepage
        │   ├── layout.tsx             ← Root layout
        │   ├── auth/login/            ← Login page
        │   ├── auth/register/         ← Register page
        │   ├── collections/[slug]/    ← Collection listing
        │   ├── products/[slug]/       ← Product detail
        │   ├── checkout/              ← Checkout (COD)
        │   ├── orders/[id]/           ← Order tracking
        │   ├── account/               ← User account + orders
        │   ├── wishlist/              ← Saved products
        │   ├── search/                ← Search results
        │   └── admin/                 ← Admin dashboard
        │       ├── page.tsx           ← Stats overview
        │       ├── products/          ← Product management
        │       ├── orders/            ← Order management
        │       └── users/             ← User management
        ├── components/
        │   ├── layout/Navbar.tsx
        │   ├── layout/Footer.tsx
        │   ├── product/ProductCard.tsx
        │   ├── product/ProductGrid.tsx
        │   ├── cart/CartDrawer.tsx
        │   └── Providers.tsx
        ├── lib/api.ts            ← Axios API client
        └── store/
            ├── authStore.ts      ← Zustand auth state
            └── cartStore.ts      ← Zustand cart state
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

---

### 1. Clone & Setup

```bash
git clone <your-repo>
cd ArkanStore
```

---

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy env file
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/ArkanStore_db"
JWT_SECRET="your-super-secret-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=3001
FRONTEND_URL="http://localhost:3000"
```

```bash
# Generate Prisma client
npx prisma generate

# Run migrations (creates all tables)
npx prisma migrate dev --name init

# Seed the database with sample data
npm run prisma:seed

# Start the dev server
npm run start:dev
```

Backend runs at: **http://localhost:3001**

---

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Copy env file
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

```bash
# Start dev server
npm run dev
```

Frontend runs at: **http://localhost:3000**

---

## 🔑 Default Admin Account

After seeding, login with:
- **Email:** `admin@ArkanStore.pk`
- **Password:** `admin123`

Access admin panel at: **http://localhost:3000/admin**

---

## 🗄️ Database Schema

### Tables
| Table | Description |
|-------|-------------|
| `users` | Customers & admins (role: CUSTOMER/ADMIN) |
| `categories` | Product categories with slugs |
| `products` | Products with images, pricing, stock |
| `orders` | Customer orders with status tracking |
| `order_items` | Individual items within orders |
| `cart_items` | Active shopping cart (per user) |
| `wishlist_items` | Saved/wishlisted products |

### Order Status Flow
```
PENDING → CONFIRMED → PROCESSING → SHIPPED → DELIVERED
                                          ↘
                                        CANCELLED
```

---

## 🌐 API Endpoints

### Auth
```
POST   /api/auth/register     Register new user
POST   /api/auth/login        Login
GET    /api/auth/me           Get current user (🔒)
```

### Products
```
GET    /api/products           List products (filters: category, search, price, featured, page)
GET    /api/products/featured  Featured products
GET    /api/products/:slug     Single product
POST   /api/products           Create product (🔒 ADMIN)
PUT    /api/products/:id       Update product (🔒 ADMIN)
DELETE /api/products/:id       Delete product (🔒 ADMIN)
```

### Categories
```
GET    /api/categories         All categories
GET    /api/categories/:slug   Single category
POST   /api/categories         Create (🔒 ADMIN)
PUT    /api/categories/:id     Update (🔒 ADMIN)
DELETE /api/categories/:id     Delete (🔒 ADMIN)
```

### Cart
```
GET    /api/cart               Get user's cart (🔒)
POST   /api/cart               Add to cart { productId, quantity } (🔒)
PUT    /api/cart/:productId    Update quantity (🔒)
DELETE /api/cart/:productId    Remove item (🔒)
DELETE /api/cart               Clear cart (🔒)
GET    /api/cart/wishlist       Get wishlist (🔒)
POST   /api/cart/wishlist/:id  Toggle wishlist (🔒)
```

### Orders
```
POST   /api/orders             Place order from cart (🔒)
GET    /api/orders             User's orders (🔒)
GET    /api/orders/:id         Order detail (🔒)
GET    /api/orders/admin/all   All orders (🔒 ADMIN)
GET    /api/orders/admin/stats Dashboard stats (🔒 ADMIN)
PUT    /api/orders/admin/:id/status  Update status (🔒 ADMIN)
```

### Users
```
PUT    /api/users/profile      Update profile (🔒)
GET    /api/users/admin/all    All users (🔒 ADMIN)
```

---

## 🖥️ Frontend Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, collections, featured products |
| `/collections/[slug]` | Collection product listing with filters |
| `/products/[slug]` | Product detail with add to cart |
| `/auth/login` | Login form |
| `/auth/register` | Registration form |
| `/checkout` | Checkout with shipping form (COD) |
| `/orders/[id]` | Order detail & tracking |
| `/account` | User profile & order history |
| `/wishlist` | Saved products |
| `/search?q=...` | Search results |
| `/admin` | Admin dashboard |
| `/admin/products` | Admin product management |
| `/admin/orders` | Admin order management |
| `/admin/users` | Admin user management |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend Framework | NestJS 10 |
| Language | TypeScript |
| Database | PostgreSQL 14+ |
| ORM | Prisma 5 |
| Authentication | JWT + Passport.js |
| Password Hashing | bcryptjs |
| Validation | class-validator |
| Frontend Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| State Management | Zustand |
| HTTP Client | Axios |
| Fonts | Playfair Display + Lato (Google Fonts) |

---

## 🚀 Production Deployment

### Backend (e.g. Railway / Render)
```bash
npm run build
npm start
# Set DATABASE_URL, JWT_SECRET, NODE_ENV=production, FRONTEND_URL
```

### Frontend (e.g. Vercel)
```bash
npm run build
# Set NEXT_PUBLIC_API_URL to your backend URL
```

### Database
Use **Supabase**, **Neon**, or **Railway** PostgreSQL.
Run `npx prisma migrate deploy` on first deploy.

---

## 🎨 Design System

The UI is based on the ArkanStore brand:
- **Primary Color:** `#B07C3F` (warm gold/bronze)
- **Dark:** `#1A1A1A`
- **Surface:** `#FAF8F5` (warm off-white)
- **Border:** `#E8E0D6`
- **Typography:** Playfair Display (headings) + Lato (body)

---

## ✅ Features Checklist

- [x] User registration & JWT authentication
- [x] Product listing with search, filter by category/price
- [x] Product detail page with add to cart
- [x] Shopping cart (add/remove/update qty) — slide-out drawer
- [x] Wishlist (toggle save/remove)
- [x] Checkout with Cash on Delivery
- [x] Order tracking with status progress bar
- [x] User account & profile management
- [x] Admin dashboard with stats
- [x] Admin product CRUD (create/edit/delete)
- [x] Admin order management (update status)
- [x] Admin user management
- [x] Responsive mobile-first design
- [x] Announcement bar, sticky navbar
- [x] Free delivery throughout Pakistan
- [x] Sale badge (% off) on products
- [x] "38 items sold in last 15 hours" style indicators
- [x] Database seeder with sample products

---

## 📝 Notes

- All product images are stored as URL arrays in PostgreSQL
- To add image upload support, install `multer` on the backend and serve from `/uploads`
- Payment is Cash on Delivery only — integrate JazzCash/Easypaisa via their APIs for online payment
- For SMS notifications on order updates, integrate Twilio or a Pakistani SMS gateway
