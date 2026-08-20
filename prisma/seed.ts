import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DIRECT_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Buat Produk
  const product = await prisma.product.upsert({
    where: { bpomNumber: 'TR123456' },
    update: {},
    create: {
      name: 'Madu Hitam Pahit Premium',
      description: 'Madu hitam pahit murni 100% dari lebah Apis Dorsata liar hutan Sumatera. Membantu menjaga daya tahan tubuh, menurunkan gula darah, dan meningkatkan stamina.',
      imageUrl: 'https://images.unsplash.com/photo-1587049352847-accd35661dc9?q=80&w=400&auto=format&fit=crop',
      bpomNumber: 'TR123456',
      badges: ['Halal MUI', 'BPOM TR123456', '100% Alami', 'Non-Alkohol'],
    },
  });
  console.log(`✅ Produk: ${product.name}`);

  // 2. Buat Batch
  const batch = await prisma.batch.upsert({
    where: { batchNumber: 'HRB-PRD-2026-04' },
    update: {},
    create: {
      batchNumber: 'HRB-PRD-2026-04',
      productId: product.id,
      productionDate: new Date('2026-04-02T00:00:00Z'),
      expiryDate: new Date('2028-04-02T00:00:00Z'),
      factoryName: 'PT. Herbal Nusantara Sejahtera',
      factoryLocation: 'Bogor, Jawa Barat, Indonesia',
    },
  });
  console.log(`✅ Batch: ${batch.batchNumber}`);

  // 3. Buat Kode Demo
  const codeData = [
    { code: 'HRB-2026-A1B2C3', batchId: batch.id, isScanned: false, scanCount: 0 },
    { code: 'HRB-2026-USED99', batchId: batch.id, isScanned: true, scanCount: 3, firstScannedAt: new Date('2026-04-10T14:30:00Z'), lastScannedAt: new Date('2026-04-12T08:15:00Z') },
  ];

  for (const data of codeData) {
    const code = await prisma.code.upsert({
      where: { code: data.code },
      update: {},
      create: data,
    });
    console.log(`✅ Kode: ${code.code} (${code.isScanned ? 'Digunakan' : 'Tersedia'})`);
  }

  // 4. Buat ScanLog untuk kode yang sudah di-scan
  const usedCode = await prisma.code.findUnique({ where: { code: 'HRB-2026-USED99' } });
  if (usedCode) {
    const existingLogs = await prisma.scanLog.count({ where: { codeId: usedCode.id } });
    if (existingLogs === 0) {
      await prisma.scanLog.createMany({
        data: [
          { codeId: usedCode.id, ipAddress: '114.122.45.78', userAgent: 'Mozilla/5.0 (Linux; Android 14) Chrome/125.0', scannedAt: new Date('2026-04-10T14:30:00Z') },
          { codeId: usedCode.id, ipAddress: '114.122.45.78', userAgent: 'Mozilla/5.0 (Linux; Android 14) Chrome/125.0', scannedAt: new Date('2026-04-11T09:20:00Z') },
          { codeId: usedCode.id, ipAddress: '182.1.99.201', userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Safari/605.1.15', scannedAt: new Date('2026-04-12T08:15:00Z') },
        ],
      });
      console.log('✅ ScanLogs: 3 entri');
    }
  }

  console.log('\n🎉 Seeding selesai!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
