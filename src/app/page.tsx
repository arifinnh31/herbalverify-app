import { Suspense } from 'react';
import { ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import { VerifyForm } from '@/components/public/VerifyForm';
import { HowItWorks } from '@/components/public/HowItWorks';
import { WhySection } from '@/components/public/WhySection';

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-brand-background pt-16 pb-24 md:pt-24 md:pb-32">
          {/* Decorative background circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-surface rounded-full opacity-50 blur-3xl -z-10 pointer-events-none"></div>
          
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center space-x-2 rounded-full border border-brand-primary/20 bg-brand-surface/80 backdrop-blur px-4 py-1.5 mb-6 shadow-sm">
              <ShieldCheck className="h-4 w-4 text-brand-primary" />
              <span className="text-sm font-semibold tracking-wide text-brand-primary uppercase">Platform Verifikasi Resmi</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 max-w-4xl mx-auto leading-tight">
              Pastikan Produk Herbal Anda <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">100% Asli</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
              Masukkan kode unik pada kemasan atau scan QR code untuk memverifikasi keaslian produk herbal langsung dari produsen resmi.
            </p>

            <Suspense fallback={<div className="h-64 flex items-center justify-center">Loading...</div>}>
              <VerifyForm />
            </Suspense>
          </div>
        </section>

        {/* Info Sections */}
        <HowItWorks />
        <WhySection />
      </main>

      <Footer />
    </>
  );
}
