import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-brand-background text-sm text-center py-6 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-muted-foreground flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} <span className="text-brand-primary font-semibold">HerbalVerify</span>. Hak Cipta Dilindungi.</p>
        <div className="flex flex-wrap justify-center gap-6">
          <Link href="/kebijakan-privasi" className="hover:text-brand-primary transition-colors">Kebijakan Privasi</Link>
          <Link href="/syarat-ketentuan" className="hover:text-brand-primary transition-colors">Syarat & Ketentuan</Link>
          <Link href="/kontak" className="hover:text-brand-primary transition-colors">Kontak</Link>
        </div>
      </div>
    </footer>
  );
}
