import { Package, Smartphone, ShieldCheck } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: <Package className="w-8 h-8 text-brand-primary" />,
      title: 'Temukan Kode Unik',
      description: 'Cari stiker atau cetakan kode unik / QR Code pada kemasan produk fisik Anda.',
    },
    {
      icon: <Smartphone className="w-8 h-8 text-brand-primary" />,
      title: 'Scan atau Ketik Kode',
      description: 'Gunakan kamera HP untuk scan QR atau masukkan kode unik secara manual di website ini.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-primary" />,
      title: 'Lihat Hasil Verifikasi',
      description: 'Sistem kami akan langsung memvalidasi kode dan menampilkan informasi keaslian produk.',
    },
  ];

  return (
    <section id="cara-verifikasi" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-brand-primary mb-12">Cara Verifikasi Produk</h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-border -z-10 border-t-2 border-dashed border-brand-light/30"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-brand-background border-4 border-white shadow-xl flex items-center justify-center mb-6 relative">
                {step.icon}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
