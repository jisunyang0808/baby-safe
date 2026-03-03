import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RecallList from "../components/RecallList";
import { recallData } from "../lib/mock-data";

export const metadata = {
  title: "리콜 현황 - 베이비 세이프",
};

export default function RecallsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">리콜 현황</h1>
        <p className="text-gray-500 mb-6">
          최신 육아용품 리콜 정보를 확인하고 검색할 수 있습니다.
        </p>

        <RecallList items={recallData} />
      </main>

      <Footer />
    </div>
  );
}
