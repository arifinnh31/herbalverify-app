export interface Product {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  bpomNumber: string | null;
  badges: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Batch {
  id: string;
  batchNumber: string;
  productId: string;
  productionDate: Date;
  expiryDate: Date;
  factoryName: string | null;
  factoryLocation: string | null;
  createdAt: Date;
}

export interface Code {
  id: string;
  code: string;
  batchId: string;
  isScanned: boolean;
  scanCount: number;
  firstScannedAt: Date | null;
  lastScannedAt: Date | null;
  createdAt: Date;
}

export interface ScanLog {
  id: string;
  codeId: string;
  scannedAt: Date;
  ipAddress: string | null;
  userAgent: string | null;
}

// Composite type for API response
export interface VerifyResult {
  status: 'valid' | 'used' | 'invalid';
  code: Code | null;
  batch: Batch | null;
  product: Product | null;
  message?: string;
}
