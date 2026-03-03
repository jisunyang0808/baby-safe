import React from "react";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="font-serif text-white font-bold">BabySafe</span>
          </div>
          <p className="text-sm text-gray-400">
            육아용품 유해 성분 및 리콜 정보 플랫폼
          </p>
          <p className="text-xs text-gray-500">
            &copy; 2024 BabySafe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
