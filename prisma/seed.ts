import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Prisma } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("Missing DATABASE_URL");

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

function dec(v: string) {
  return new Prisma.Decimal(v);
}

async function main() {
  const userId = process.env.SEED_USER_ID;
  if (!userId) throw new Error("Missing SEED_USER_ID");

  const products: Prisma.ProductCreateInput[] = [
    // Apparel
    { userId, name: "Basic T-Shirt Black", sku: "APP-TSH-BLK-001", price: dec("299.00"), quantity: 40, lowStockAt: 8 },
    { userId, name: "Basic T-Shirt White", sku: "APP-TSH-WHT-001", price: dec("299.00"), quantity: 35, lowStockAt: 8 },
    { userId, name: "Basic T-Shirt Navy", sku: "APP-TSH-NVY-001", price: dec("299.00"), quantity: 28, lowStockAt: 8 },
    { userId, name: "Oversized Tee Gray", sku: "APP-TSH-GRY-001", price: dec("399.00"), quantity: 22, lowStockAt: 6 },
    { userId, name: "Oversized Tee Beige", sku: "APP-TSH-BGE-001", price: dec("399.00"), quantity: 18, lowStockAt: 6 },
    { userId, name: "Polo Shirt Black", sku: "APP-POL-BLK-001", price: dec("449.00"), quantity: 16, lowStockAt: 5 },
    { userId, name: "Polo Shirt White", sku: "APP-POL-WHT-001", price: dec("449.00"), quantity: 14, lowStockAt: 5 },
    { userId, name: "Hoodie Black", sku: "APP-HOD-BLK-001", price: dec("899.00"), quantity: 12, lowStockAt: 3 },
    { userId, name: "Hoodie Cream", sku: "APP-HOD-CRM-001", price: dec("899.00"), quantity: 9, lowStockAt: 3 },
    { userId, name: "Sweatshirt Gray", sku: "APP-SWT-GRY-001", price: dec("699.00"), quantity: 11, lowStockAt: 3 },
    { userId, name: "Jogger Pants Black", sku: "APP-JOG-BLK-001", price: dec("599.00"), quantity: 10, lowStockAt: 3 },
    { userId, name: "Shorts Black", sku: "APP-SRT-BLK-001", price: dec("349.00"), quantity: 20, lowStockAt: 6 },
    { userId, name: "Cap Black", sku: "APP-CAP-BLK-001", price: dec("249.00"), quantity: 18, lowStockAt: 5 },
    { userId, name: "Cap White", sku: "APP-CAP-WHT-001", price: dec("249.00"), quantity: 15, lowStockAt: 5 },
    { userId, name: "Socks Pair Black", sku: "APP-SCK-BLK-001", price: dec("79.00"), quantity: 60, lowStockAt: 15 },

    // Drinkware
    { userId, name: "Ceramic Mug White", sku: "DRK-MUG-WHT-001", price: dec("199.00"), quantity: 25, lowStockAt: 5 },
    { userId, name: "Ceramic Mug Black", sku: "DRK-MUG-BLK-001", price: dec("219.00"), quantity: 16, lowStockAt: 5 },
    { userId, name: "Ceramic Mug Red", sku: "DRK-MUG-RED-001", price: dec("219.00"), quantity: 13, lowStockAt: 5 },
    { userId, name: "Tumbler 500ml", sku: "DRK-TMB-500-001", price: dec("349.00"), quantity: 14, lowStockAt: 4 },
    { userId, name: "Tumbler 750ml", sku: "DRK-TMB-750-001", price: dec("449.00"), quantity: 9, lowStockAt: 3 },
    { userId, name: "Glass Cup Clear", sku: "DRK-GLS-CLR-001", price: dec("159.00"), quantity: 20, lowStockAt: 6 },
    { userId, name: "Water Bottle 1L", sku: "DRK-WBT-1L-001", price: dec("299.00"), quantity: 12, lowStockAt: 4 },

    // Stationery
    { userId, name: "Sticker Pack A", sku: "STN-STK-A-001", price: dec("49.00"), quantity: 150, lowStockAt: 30 },
    { userId, name: "Sticker Pack B", sku: "STN-STK-B-001", price: dec("49.00"), quantity: 120, lowStockAt: 30 },
    { userId, name: "Sticker Pack C", sku: "STN-STK-C-001", price: dec("49.00"), quantity: 90, lowStockAt: 25 },
    { userId, name: "Notebook A5 Dotted", sku: "STN-NBK-A5-001", price: dec("129.00"), quantity: 28, lowStockAt: 6 },
    { userId, name: "Notebook A6 Plain", sku: "STN-NBK-A6-001", price: dec("99.00"), quantity: 34, lowStockAt: 8 },
    { userId, name: "Planner Weekly", sku: "STN-PLN-WK-001", price: dec("179.00"), quantity: 18, lowStockAt: 5 },
    { userId, name: "Ballpen Black", sku: "STN-PEN-BLK-001", price: dec("29.00"), quantity: 200, lowStockAt: 50 },
    { userId, name: "Ballpen Blue", sku: "STN-PEN-BLU-001", price: dec("29.00"), quantity: 180, lowStockAt: 50 },
    { userId, name: "Highlighter Yellow", sku: "STN-HLT-YLW-001", price: dec("39.00"), quantity: 140, lowStockAt: 40 },

    // Accessories
    { userId, name: "Keychain Acrylic", sku: "ACC-KEY-ACR-001", price: dec("79.00"), quantity: 60, lowStockAt: 15 },
    { userId, name: "Keychain Metal", sku: "ACC-KEY-MTL-001", price: dec("99.00"), quantity: 40, lowStockAt: 10 },
    { userId, name: "Tote Bag Canvas", sku: "ACC-TOT-CNV-001", price: dec("249.00"), quantity: 20, lowStockAt: 5 },
    { userId, name: "Lanyard Black", sku: "ACC-LNY-BLK-001", price: dec("99.00"), quantity: 35, lowStockAt: 10 },
    { userId, name: "Lanyard Blue", sku: "ACC-LNY-BLU-001", price: dec("99.00"), quantity: 30, lowStockAt: 10 },
    { userId, name: "Wallet Minimal", sku: "ACC-WLT-MIN-001", price: dec("199.00"), quantity: 17, lowStockAt: 5 },

    // Tech
    { userId, name: "Mousepad Large", sku: "TCH-MPD-LRG-001", price: dec("199.00"), quantity: 18, lowStockAt: 4 },
    { userId, name: "Mousepad XL", sku: "TCH-MPD-XL-001", price: dec("249.00"), quantity: 10, lowStockAt: 3 },
    { userId, name: "Phone Case Clear", sku: "TCH-PHC-CLR-001", price: dec("149.00"), quantity: 24, lowStockAt: 6 },
    { userId, name: "Phone Grip", sku: "TCH-GRP-001", price: dec("59.00"), quantity: 70, lowStockAt: 20 },
    { userId, name: "Cable Organizer", sku: "TCH-CBO-ORG-001", price: dec("59.00"), quantity: 80, lowStockAt: 20 },
    { userId, name: "USB-C Cable 1m", sku: "TCH-CBL-USBC-1M-001", price: dec("99.00"), quantity: 45, lowStockAt: 10 },

    // Home
    { userId, name: "Scented Candle Small", sku: "HOM-CND-SML-001", price: dec("179.00"), quantity: 15, lowStockAt: 4 },
    { userId, name: "Scented Candle Large", sku: "HOM-CND-LRG-001", price: dec("299.00"), quantity: 8, lowStockAt: 3 },
    { userId, name: "Mini Plant Pot", sku: "HOM-POT-MIN-001", price: dec("99.00"), quantity: 26, lowStockAt: 6 },
    { userId, name: "Desk Organizer", sku: "HOM-DSK-ORG-001", price: dec("149.00"), quantity: 19, lowStockAt: 5 },

    // Limited, intentionally low quantity
    { userId, name: "Limited Shirt Navy", sku: "LIM-TSH-NVY-001", price: dec("499.00"), quantity: 3, lowStockAt: 5 },
    { userId, name: "Limited Mug Red", sku: "LIM-MUG-RED-001", price: dec("249.00"), quantity: 2, lowStockAt: 4 },
    { userId, name: "Limited Sticker Set", sku: "LIM-STK-SET-001", price: dec("79.00"), quantity: 5, lowStockAt: 10 },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { sku: p.sku! },
      update: {
        userId: p.userId,
        name: p.name,
        price: p.price,
        quantity: p.quantity,
        lowStockAt: p.lowStockAt,
      },
      create: p,
    });
  }

  console.log("Seeded products:", products.length);
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });