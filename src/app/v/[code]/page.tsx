import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import { verifyCode } from '@/actions/verify';
import { ResultValid } from '@/components/public/ResultValid';
import { ResultUsed } from '@/components/public/ResultUsed';
import { ResultInvalid } from '@/components/public/ResultInvalid';
import { notFound } from 'next/navigation';

interface VerificationPageProps {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({ params }: VerificationPageProps): Promise<Metadata> {
  const { code } = await params;
  const uppercaseCode = code?.toUpperCase();

  const codeData = await prisma.code.findUnique({
    where: { code: uppercaseCode },
    include: { batch: { include: { product: true } } },
  });

  if (!codeData) {
    return {
      title: `Peringatan: Kode ${uppercaseCode} Tidak Valid | HerbalVerify`,
      description: 'Kode produk herbal ini tidak terdaftar dalam sistem database resmi HerbalVerify.',
    };
  }

  return {
    title: `Verifikasi: ${codeData.batch.product.name} | HerbalVerify`,
    description: `Hasil verifikasi keaslian produk ${codeData.batch.product.name} (Batch: ${codeData.batch.batchNumber}).`,
    openGraph: {
      title: `Verifikasi Resmi: ${codeData.batch.product.name}`,
      description: `Kode Seri: ${uppercaseCode} • Status: ${codeData.isScanned ? 'Sudah Pernah Di-scan' : '100% Asli Terverifikasi'}`,
      images: codeData.batch.product.imageUrl ? [{ url: codeData.batch.product.imageUrl }] : [],
    },
  };
}

export default async function VerificationPage({ params }: VerificationPageProps) {
  const { code } = await params;

  if (!code) {
    notFound();
  }

  const result = await verifyCode(code.toUpperCase());

  return (
    <>
      <Navbar />
      <main className="flex-1 min-h-[calc(100vh-64px-180px)] bg-brand-background/20 relative">
        {result.status === 'valid' && <ResultValid result={result} />}
        {result.status === 'used' && <ResultUsed result={result} />}
        {result.status === 'invalid' && <ResultInvalid result={result} codeString={code.toUpperCase()} />}
      </main>
      <Footer />
    </>
  );
}
