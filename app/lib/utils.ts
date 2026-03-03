import { SeverityLevel } from "../types";

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function getSeverityLabel(severity: SeverityLevel): string {
  const labels: Record<SeverityLevel, string> = {
    high: "위험",
    medium: "주의",
    low: "관심",
  };
  return labels[severity];
}

export function getSeverityColor(severity: SeverityLevel): string {
  const colors: Record<SeverityLevel, string> = {
    high: "text-red-600 bg-red-50 border-red-200",
    medium: "text-orange-600 bg-orange-50 border-orange-200",
    low: "text-green-600 bg-green-50 border-green-200",
  };
  return colors[severity];
}

export const CATEGORIES = [
  "전체",
  "젖병/식기",
  "장난감",
  "의류",
  "화장품/세제",
  "가구/침구",
  "유모차/카시트",
] as const;
