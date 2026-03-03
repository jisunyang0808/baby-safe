import React from "react";
import { RecallItem } from "../types";
import { formatDate, getSeverityLabel, getSeverityColor } from "../lib/utils";
import { AlertTriangle, Info, ShieldAlert } from "lucide-react";

interface RecallCardProps {
  item: RecallItem;
}

const severityIcons = {
  high: ShieldAlert,
  medium: AlertTriangle,
  low: Info,
};

export default function RecallCard({ item }: RecallCardProps) {
  const Icon = severityIcons[item.severity];
  const colorClass = getSeverityColor(item.severity);

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 text-base">{item.productName}</h3>
          <p className="text-sm text-gray-500">{item.brand}</p>
        </div>
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${colorClass}`}
        >
          <Icon className="w-3 h-3" />
          {getSeverityLabel(item.severity)}
        </span>
      </div>
      <p className="text-sm text-gray-700 mb-3">{item.reason}</p>
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>{item.category}</span>
        <span>{formatDate(item.date)}</span>
      </div>
      <p className="text-xs text-gray-400 mt-1">출처: {item.source}</p>
    </div>
  );
}
