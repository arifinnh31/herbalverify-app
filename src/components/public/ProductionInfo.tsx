import { Batch } from '@/types';
import { Factory } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface ProductionInfoProps {
  batch: Batch;
}

export function ProductionInfo({ batch }: ProductionInfoProps) {
  const formatDate = (date: Date) => {
    return format(new Date(date), 'dd MMMM yyyy', { locale: id });
  };

  return (
    <div className="mt-6 border border-border rounded-xl bg-white overflow-hidden shadow-sm">
      <div className="bg-muted px-6 py-4 flex items-center gap-2 border-b border-border">
        <Factory className="w-5 h-5 text-brand-primary" />
        <h3 className="font-bold text-foreground text-sm tracking-wide">INFORMASI PRODUKSI</h3>
      </div>
      
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
        <div>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Batch Produksi</div>
          <div className="font-medium text-foreground">{batch.batchNumber}</div>
        </div>
        
        <div>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Tanggal Produksi</div>
          <div className="font-medium text-foreground">{formatDate(batch.productionDate)}</div>
        </div>
        
        <div>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Tanggal Kadaluarsa</div>
          <div className="font-medium text-foreground">{formatDate(batch.expiryDate)}</div>
        </div>
        
        <div>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Pabrik</div>
          <div className="font-medium text-foreground">{batch.factoryName || '-'}</div>
        </div>
        
        {batch.factoryLocation && (
          <div className="md:col-span-2 pt-2 md:pt-0">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Lokasi Produksi</div>
            <div className="font-medium text-foreground">{batch.factoryLocation}</div>
          </div>
        )}
      </div>
    </div>
  );
}
