'use client';

import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-brand-background/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">Hubungi Kami</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Lebih mementingkan orisinalitas brand Anda? Mari berdiskusi tentang bagaimana HerbalVerify dapat membantu mengamankan produk Anda dari tiruan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-border flex items-start space-x-4">
                <div className="bg-brand-primary/10 p-3 rounded-xl text-brand-primary shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Email</h3>
                  <p className="text-muted-foreground text-sm mt-1">Solusi & Kemitraan:</p>
                  <a href="mailto:hello@herbalverify.com" className="text-brand-primary font-medium text-sm hover:underline">hello@herbalverify.com</a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-border flex items-start space-x-4">
                <div className="bg-brand-primary/10 p-3 rounded-xl text-brand-primary shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Telepon</h3>
                  <p className="text-muted-foreground text-sm mt-1">Hotline (Jam Kerja):</p>
                  <a href="tel:+6281234567890" className="text-brand-primary font-medium text-sm hover:underline">+62 812-3456-7890</a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-border flex items-start space-x-4">
                <div className="bg-brand-primary/10 p-3 rounded-xl text-brand-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Kantor Pusat</h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    Gedung Inovasi Herbal, Lantai 5<br/>
                    Jl. Sudirman No 123, Jakarta<br/>
                    Indonesia 10220
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-border">
              <div className="flex items-center space-x-3 mb-6">
                <MessageSquare className="w-6 h-6 text-brand-primary" />
                <h2 className="text-2xl font-bold text-foreground">Kirim Pesan</h2>
              </div>
              
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Nama Lengkap</label>
                    <Input placeholder="John Doe" className="bg-muted/30" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email Perusahaan</label>
                    <Input type="email" placeholder="john@perusahaan.com" className="bg-muted/30" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Subjek</label>
                  <Input placeholder="Pertanyaan integrasi produk..." className="bg-muted/30" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Pesan Anda</label>
                  <textarea 
                    className="flex min-h-[150px] w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Ceritakan tentang skala produk yang ingin diverifikasi..."
                  ></textarea>
                </div>

                <Button 
                  type="button"
                  className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white flex items-center justify-center gap-2 h-12 text-base"
                >
                  <Send className="w-5 h-5" />
                  Kirim Sekarang
                </Button>
              </form>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
