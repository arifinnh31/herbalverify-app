import { ShieldAlert, Zap, SearchCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function WhySection() {
  const features = [
    {
      icon: <ShieldAlert className="w-10 h-10 text-brand-accent mb-4" />,
      title: 'Anti Pemalsuan',
      description: 'Setiap kode unik yang dicetak hanya berlaku untuk 1 produk. Jika kode dipalsukan, sistem akan mendeteksi dari jumlah scan.',
    },
    {
      icon: <Zap className="w-10 h-10 text-brand-accent mb-4" />,
      title: 'Cepat & Mudah',
      description: 'Hasil verifikasi dapat diketahui secara instan dalam kurun waktu kurang dari 1 detik. Tanpa perlu download aplikasi.',
    },
    {
      icon: <SearchCheck className="w-10 h-10 text-brand-accent mb-4" />,
      title: 'Transparan',
      description: 'Lihat informasi detail langsung dari pabrik mulai dari nomor batch, tanggal kadaluarsa, hingga sertifikasi halal/BPOM.',
    },
  ];

  return (
    <section id="fitur" className="py-20 bg-brand-surface/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-brand-primary mb-12">Mengapa HerbalVerify?</h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow bg-white">
              <CardContent className="p-8 text-center flex flex-col items-center">
                <div className="p-4 bg-brand-background rounded-full mb-6 relative">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
