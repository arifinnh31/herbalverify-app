import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-brand-background/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-border">
            <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary mb-6">Kebijakan Privasi</h1>
            <p className="text-muted-foreground mb-8">Terakhir Diperbarui: 13 April 2026</p>
            
            <div className="prose prose-brand max-w-none text-foreground/80 space-y-6">
              <p>
                Selamat datang di HerbalVerify. Kami sangat menghargai privasi Anda dan berkomitmen penuh untuk melindunginya. 
                Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan menjaga informasi Anda ketika 
                Anda menggunakan Platform Verifikasi Resmi kami.
              </p>

              <h2 className="text-xl font-bold text-foreground mt-8 mb-4">1. Informasi yang Kami Kumpulkan</h2>
              <p>Saat Anda memindai kode QR atau memasukkan kode verifikasi secara manual pada platform kami, sistem mungkin merekam dan menyimpan informasi log anonim atau non-pribadi seperti:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Alamat IP (Internet Protocol) parsial untuk keperluan analisis anomali.</li>
                <li>Jenis peramban web (browser) dan sistem operasi perangkat.</li>
                <li>Waktu dan tanggal aktivitas pemindaian.</li>
              </ul>
              <p>Kami <strong>tidak pernah meminta atau menyimpan</strong> data pribadi berupaa nama, nomor identitas, atau detail sensitif pengguna akhir tanpa izin spesifik.</p>

              <h2 className="text-xl font-bold text-foreground mt-8 mb-4">2. Bagaimana Kami Menggunakan Informasi Anda</h2>
              <p>Informasi teknis yang dikumpulkan secara otomatis melalui platform digunakan murni untuk operasional sistem, terutama dalam hal:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Memvalidasi keaslian produk dan mencegah tindakan pemalsuan (anti-counterfeiting).</li>
                <li>Mendeteksi anomali pada frekuensi pemindaian (misal: satu kode dipindai ribuan kali dari lokasi berbeda).</li>
                <li>Meningkatkan stabilitas fungsionalitas dan keamanan platform kami.</li>
              </ul>

              <h2 className="text-xl font-bold text-foreground mt-8 mb-4">3. Keamanan Data</h2>
              <p>
                Kami menerapkan standar industri keamanan dan protokol enkripsi yang mutakhir untuk melindungi data dari insiden bocor, modifikasi, 
                atau akses dari pihak tak wewenang. Infrastruktur kami dilindungi oleh firewall berlapis dan dipantau 24/7.
              </p>

              <h2 className="text-xl font-bold text-foreground mt-8 mb-4">4. Perubahan Pada Kebijakan</h2>
              <p>
                HerbalVerify memiliki hak untuk mengubah atau memperbarui Kebijakan Privasi ini kapan saja. Setiap pembaharuan signifikan 
                akan kami siarkan melalui halaman ini bersamaan dengan riwayat "Terakhir Diperbarui" di bagian paling atas dokumen.
              </p>
              
              <div className="mt-12 p-6 bg-brand-surface/50 rounded-xl border border-brand-primary/10">
                <p className="font-semibold text-brand-primary mb-2">Punya pertanyaan mengenai Kebijakan Privasi ini?</p>
                <p>Silakan hubungi tim kami dengan mengunjungi halaman <a href="/kontak" className="text-brand-primary underline hover:text-brand-primary/80">Kontak</a>.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
