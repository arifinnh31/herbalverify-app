import { Badge as ShadcnBadge } from '@/components/ui/badge';
import { Product } from '@/types';
import { CheckCircle2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'warning';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const isWarning = variant === 'warning';
  
  return (
    <div className={`p-6 bg-white rounded-xl shadow-sm border mt-8 ${
      isWarning ? 'border-amber-500/50 relative overflow-hidden' : 'border-border'
    }`}>
      {isWarning && (
        <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
      )}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-48 h-48 bg-brand-surface rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
          {product.imageUrl ? (
            // Using img for mock since Next.js Image might require configured domains
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-20 h-20 bg-brand-light/20 rounded-full flex items-center justify-center">
              <span className="text-4xl text-brand-primary">📦</span>
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <div className="text-xs font-bold tracking-widest text-brand-light uppercase mb-2">
            HERBALVERIFY OFFICIAL
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">{product.name}</h2>
          
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {product.description || 'Deskripsi tidak tersedia.'}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {product.badges.map((badge, idx) => (
              <ShadcnBadge key={idx} variant="secondary" className="bg-brand-surface/50 text-brand-primary border-brand-surface hover:bg-brand-surface px-3 py-1 text-xs">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                {badge}
              </ShadcnBadge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
