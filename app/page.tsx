import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StatCard from "./components/StatCard";
import AlertBanner from "./components/AlertBanner";
import RecallCard from "./components/RecallCard";
import { recallData, statData } from "./lib/mock-data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const latestRecalls = recallData.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
        {/* Alert */}
        <div className="mb-6">
          <AlertBanner message="긴급 리콜: 베이비드림 유아용 실리콘 젖병에서 BPA 기준치 초과 검출. 즉시 사용을 중단해주세요." />
        </div>

        {/* Hero */}
        <section className="mb-10">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">
            우리 아이를 위한 안전 정보
          </h1>
          <p className="text-gray-500 text-lg">
            육아용품 리콜 현황과 유해 성분 정보를 한눈에 확인하세요.
          </p>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {statData.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </section>

        {/* Latest recalls */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">최신 리콜 정보</h2>
            <Link
              href="/recalls"
              className="flex items-center gap-1 text-sm text-primary hover:underline no-underline"
            >
              전체보기 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {latestRecalls.map((item) => (
              <RecallCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
