"use client";

import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ingredientData } from "../lib/mock-data";
import { getSeverityLabel, getSeverityColor } from "../lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function IngredientsPage() {
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">유해 성분 사전</h1>
        <p className="text-gray-500 mb-6">
          육아용품에서 주의해야 할 유해 성분의 위험도와 규정을 확인하세요.
        </p>

        <div className="space-y-3">
          {ingredientData.map((item) => {
            const isExpanded = expandedId === item.id;
            const colorClass = getSeverityColor(item.riskLevel);

            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium border ${colorClass}`}
                    >
                      {getSeverityLabel(item.riskLevel)}
                    </span>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{item.nameKr}</p>
                      <p className="text-xs text-gray-400">{item.name}</p>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-gray-50 pt-4 space-y-3">
                    <p className="text-sm text-gray-700">{item.description}</p>
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-1">규정</p>
                      <p className="text-sm text-gray-700">{item.regulations}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-1">주로 발견되는 제품</p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.commonProducts.map((product) => (
                          <span
                            key={product}
                            className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs"
                          >
                            {product}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
