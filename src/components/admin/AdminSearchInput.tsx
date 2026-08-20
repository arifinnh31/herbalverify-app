import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface AdminSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function AdminSearchInput({ value, onChange, placeholder = "Cari..." }: AdminSearchInputProps) {
  return (
    <div className="flex items-center max-w-sm relative w-full">
      <Search className="w-4 h-4 absolute left-3 text-muted-foreground" />
      <Input 
        placeholder={placeholder}
        className="pl-9"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
