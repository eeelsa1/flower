// 顯示在平板上的花花
"use client";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import { HomeIcon } from "@heroicons/react/24/solid";

const P5Sketch = dynamic(() => import("./P5Sketch"), { ssr: false });

export default function Home() {
  return (
    <main>
      {/* 大螢幕畫面 */}
      <div className="flex flex-col items-center justify-center hidden w-screen h-screen gap-4 lg:flex">
        <P5Sketch />
      </div>
    </main>
  );
}
