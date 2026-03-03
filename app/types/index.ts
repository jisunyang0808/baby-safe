export interface RecallItem {
  id: string;
  productName: string;
  brand: string;
  category: string;
  reason: string;
  date: string;
  severity: "high" | "medium" | "low";
  imageUrl?: string;
  source: string;
  details: string;
}

export interface Ingredient {
  id: string;
  name: string;
  nameKr: string;
  riskLevel: "high" | "medium" | "low";
  description: string;
  regulations: string;
  commonProducts: string[];
}

export interface StatData {
  label: string;
  value: number;
  change?: number;
}

export type SeverityLevel = "high" | "medium" | "low";
