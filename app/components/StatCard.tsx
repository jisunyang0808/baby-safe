import React from "react";
import { StatData } from "../types";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  stat: StatData;
}

export default function StatCard({ stat }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
        {stat.change !== undefined && (
          <span
            className={`flex items-center gap-0.5 text-xs font-medium ${
              stat.change > 0 ? "text-red-500" : "text-green-500"
            }`}
          >
            {stat.change > 0 ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {stat.change > 0 ? `+${stat.change}` : stat.change}
          </span>
        )}
      </div>
    </div>
  );
}
