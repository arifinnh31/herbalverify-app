'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const PRESET_BADGES = [
  'Halal MUI',
  'BPOM',
  '100% Alami',
  'Non-Alkohol',
  'Organik',
  'Bebas Gula',
  'Premium Quality',
  'Teruji Klinis',
  'GMP Certified',
  'ISO 22000',
];

interface BadgeSelectorProps {
  defaultBadges?: string[];
  onChange: (badges: string[]) => void;
}

export function BadgeSelector({ defaultBadges = [], onChange }: BadgeSelectorProps) {
  const [selectedPresets, setSelectedPresets] = useState<string[]>(
    defaultBadges.filter(b => PRESET_BADGES.includes(b))
  );
  const [customBadges, setCustomBadges] = useState<string[]>(
    defaultBadges.filter(b => !PRESET_BADGES.includes(b))
  );
  const [customInput, setCustomInput] = useState('');

  const emitChange = (presets: string[], customs: string[]) => {
    onChange([...presets, ...customs]);
  };

  const togglePreset = (badge: string) => {
    const newPresets = selectedPresets.includes(badge)
      ? selectedPresets.filter(b => b !== badge)
      : [...selectedPresets, badge];
    setSelectedPresets(newPresets);
    emitChange(newPresets, customBadges);
  };

  const addCustomBadge = () => {
    const trimmed = customInput.trim();
    if (!trimmed) return;
    if ([...selectedPresets, ...customBadges].includes(trimmed)) return;
    
    const newCustoms = [...customBadges, trimmed];
    setCustomBadges(newCustoms);
    setCustomInput('');
    emitChange(selectedPresets, newCustoms);
  };

  const removeCustomBadge = (badge: string) => {
    const newCustoms = customBadges.filter(b => b !== badge);
    setCustomBadges(newCustoms);
    emitChange(selectedPresets, newCustoms);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomBadge();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-base font-semibold">Badge Sertifikasi / Label</Label>
        <p className="text-sm text-muted-foreground mt-1">Pilih label yang sesuai dengan produk ini.</p>
      </div>

      {/* Preset badges as toggleable chips */}
      <div className="flex flex-wrap gap-2">
        {PRESET_BADGES.map((badge) => {
          const isSelected = selectedPresets.includes(badge);
          return (
            <button
              key={badge}
              type="button"
              onClick={() => togglePreset(badge)}
              className={`
                px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-150
                ${isSelected
                  ? 'bg-brand-primary text-white border-brand-primary shadow-sm shadow-brand-primary/20'
                  : 'bg-white text-muted-foreground border-border hover:border-brand-primary/40 hover:text-brand-primary'
                }
              `}
            >
              {isSelected && <span className="mr-1">✓</span>}
              {badge}
            </button>
          );
        })}
      </div>

      {/* Custom badge input */}
      <div>
        <Label className="text-sm font-medium text-muted-foreground">Label Tambahan (opsional)</Label>
        <div className="flex gap-2 mt-1.5">
          <Input
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Contoh: Bebas Pengawet"
            className="flex-1"
          />
          <Button
            type="button"
            variant="outline"
            onClick={addCustomBadge}
            disabled={!customInput.trim()}
            className="shrink-0"
          >
            <Plus className="w-4 h-4 mr-1" /> Tambah
          </Button>
        </div>
      </div>

      {/* Custom badges list */}
      {customBadges.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {customBadges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-amber-50 text-amber-700 border border-amber-200"
            >
              {badge}
              <button
                type="button"
                onClick={() => removeCustomBadge(badge)}
                className="hover:text-red-600 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
