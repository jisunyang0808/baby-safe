"use client";

import React from "react";
import RecallCard from "./RecallCard";
import FilterBar from "./FilterBar";
import { RecallItem } from "../types";

interface RecallListProps {
  items: RecallItem[];
}

export default function RecallList({ items }: RecallListProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("전체");

  const filtered = items.filter((item) => {
    const matchSearch =
      searchQuery === "" ||
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase());

    const matchCategory =
      selectedCategory === "전체" || item.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  return (
    <div className="space-y-6">
      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-lg">검색 결과가 없습니다.</p>
          <p className="text-sm mt-1">다른 키워드로 검색해 보세요.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <RecallCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
