import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';

export default function TermsAndConditionsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-brand-background/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-border">
            <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary mb-6">Syarat & Ketentuan</h1>
            <p className="text-muted-foreground mb-8">Terakhir Diperbarui: 13 April 2026</p>
            
            <div className="prose prose-brand max-w-none text-foreground/80 space-y-6">
              <p>
                Syarat dan Ketentuan berikut (selanjutnya disebut "Ketentuan") merupakan ikatan yang mengatur akses dan penggunaan 
                layanan platform verifikasi keaslian independen yang disediakan oleh <strong>HerbalVerify</strong>.
              </p>

              <h2 className="text-xl font-bold text-foreground mt-8 mb-4">1. Persetujuan Syarat</h2>
              <p>
                Dengan mengakses dan menggunakan sistem kami melalui pemindaian QR atau melakukan validasi manual pada tautan dalam domain kami, 
                Anda (Pengguna) dianggap telah mutlak setuju tanpa paksaan terikat dengan Syarat & Ketentuan yang tertulis pada halaman ini.
              </p>

              <h2 className="text-xl font-bold text-foreground mt-8 mb-4">2. Sifat Layanan</h2>
              <p>Platform kami didesain guna membantu identifikasi orisinalitas rantai pasok. Namun demkian, perlu dipahami:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Kami hanya memberikan informasi berdasarkan basis rekam data produksi final (pabrikan).</li>
                <li>Sistem tidak dapat mempertanggungjawabkan penipuan fisik luar aplikasi seperti pemindahan isian kemasan.</li>
                <li>Kami bukan representasi medis dari khasiat produk. Khasiat dan uji lab produk sepenuhnya berada pada tanggung jawab pihak Brand terkait.</li>
              </ul>

              <h2 className="text-xl font-bold text-foreground mt-8 mb-4">3. Larangan Penggunaan</h2>
              <p>Setiap Pengguna secara mutlak dilarang untuk melakukan hal berikut:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Mencoba merekayasa balik (reverse-engineer) alur validasi algoritma pembuatan kode.</li>
                <li>Melakukan pengeboman pemindaian secara masif / DDoS yang dapat membebani server operasional.</li>
                <li>Membuat program otomatis seperti bot (scrapping) untuk mengekstrak identitas seri kode ke dalam database eksternal.</li>
              </ul>

              <h2 className="text-xl font-bold text-foreground mt-8 mb-4">4. Penolakan Tanggung Jawab (Disclaimer)</h2>
              <p>
                HerbalVerify tidak bisa dituntut hukum atas kerusakan, kerugian material, atau risiko keselamatan akibat 
                mengkonsumsi produk herbal yang tidak valid atau telah usang status verifikasinya. Validitas ditunjukkan sekadar sebagai indikasi 
                pemalsuan segel cetak, bukan jaminan kemanjuran obat tersebut. Laporan kendala keaslian pasca indikasi barang palsu 
                harap dilayangkan pada layanan konsumen brand produk tersebut.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
