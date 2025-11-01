"use client";

import React, { useState, useEffect } from "react";
import { CardSelector } from "../../../components/ui/card";
import { quizData } from "../../../data/quizData";
import { useRouter, useSearchParams } from "next/navigation";

export default function QuizPage() {
  const router = useRouter();
  const searchParams = useSearchParams(); // 用來獲取查詢參數
  const [name, setName] = useState<string | null>(null);
  const [id, setId] = useState<string | null>(null);
  const [step, setStep] = useState(0); // 0: 第一段文字, 1: 第二段文字

  useEffect(() => {
    const nameParam = searchParams.get("name");
    const idParam = searchParams.get("id");
    if (nameParam) {
      setName(nameParam);
      setId(idParam);
    }
  }, [searchParams]);

  useEffect(() => {
    const stepTimer = setTimeout(() => {
      setStep(1); // 2秒後顯示第二段文字
    }, 5000);
    const timer = setTimeout(() => {
      router.push(
        `/bloom2?name=${encodeURIComponent(name)}&id=${encodeURIComponent(id)}`
      );
    }, 63000); // 3000 毫秒後跳轉，3秒

    return () => clearTimeout(timer); // 組件卸載時清除定時器
  }, [router, name, id]); // 依賴項包括 router、name 和 id

  return (
    <>
      {/* 小螢幕畫面 (< 1000px) */}
      <div
        className="fixed inset-0 flex flex-col items-center w-screen h-screen bg-center bg-no-repeat bg-cover lg:hidden"
        style={{ backgroundImage: "url('/ipad_bg.png')" }}
      >
        <div className="mt-[100px] space-y-6">
          <div className="relative w-[773px] h-[714px] rounded-[20px] shadow-2xl flex items-center justify-center ">
            {/* 背景層（含模糊效果） */}
            <div className="absolute inset-0 rounded-[20px] bg-[linear-gradient(45deg,#E8E8E8_0%,#FFFFFF_54%,#DDDDDD_100%)] opacity-30 backdrop-blur-2xl z-0"></div>

            {/* 邊框層 */}
            <div
              className="absolute inset-0 rounded-[20px] opacity-30 p-[12px] z-10"
              style={{
                border: "12px solid transparent",
                borderImageSource:
                  "linear-gradient(45deg, #EAEAEA, #FFFFFF, #D9D9D9)",
                borderImageSlice: 0,
              }}
            ></div>

            {/* 文字層（保持不透明） */}
            <div
              style={{ lineHeight: "1.2" }}
              className="relative z-20 text-black text-[32px] font-black font-['Noto Serif TC'] text-left px-16 flex flex-col space-y-4 opacity-100"
            >
              {step === 0 ? (
                <p>
                  謝謝你用心完成每一個選擇。
                  <br />
                  <br />
                  【移動指示】
                  <br />
                  • 請攜帶平板往左邊方向前行。
                  <br />
                  • 進入觀展空間時，保持安靜，專注感受。
                  <br />
                  • 每位參與者的光芒約持續 1
                  分鐘，觀賞結束後可移動至下一區域，探索更多內容。
                  <br />
                  準備好了嗎？ <br />
                  你的生命之花，正等待你親自揭開它的面紗
                </p>
              ) : (
                <p>
                  生命之花即將綻放...
                  <br />
                  請保持專注與期待
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 大螢幕畫面 (>= 1000px) */}
      <div
        className="flex flex-col items-center justify-center hidden w-screen h-screen gap-4 text-white bg-center bg-no-repeat bg-cover lg:flex"
        style={{ backgroundImage: "url('/cp_bg.png')" }}
      >
        <div className="relative w-[1328px] h-[460px] rounded-[20px] shadow-2xl flex items-center justify-center ">
          {/* 背景層（含模糊效果） */}
          <div className="absolute inset-0 rounded-[20px] bg-[linear-gradient(45deg,#E8E8E8_0%,#FFFFFF_54%,#DDDDDD_100%)] opacity-30 backdrop-blur-2xl z-0"></div>

          {/* 邊框層 */}
          <div
            className="absolute inset-0 rounded-[20px] opacity-30 p-[12px] z-10"
            style={{
              border: "12px solid transparent",
              borderImageSource:
                "linear-gradient(45deg, #EAEAEA, #FFFFFF, #D9D9D9)",
              borderImageSlice: 0,
            }}
          ></div>

          {/* 文字層（保持不透明） */}
          <div
            style={{ lineHeight: "1.2" }}
            className="relative z-20 text-black text-[48px] font-black font-['Noto Serif TC'] text-center flex flex-col space-y-4 opacity-100"
          >
            <p>恭喜你已回答完問題 </p>
            <p>請依照手上的平板指示完成旅程</p> {/* Display current stage */}
          </div>
        </div>
      </div>
    </>
  );
}
