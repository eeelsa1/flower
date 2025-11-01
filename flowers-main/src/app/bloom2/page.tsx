// 顯示在平板上的花花
"use client";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import { HomeIcon } from "@heroicons/react/24/solid";

const P5Sketch = dynamic(() => import("./P5Sketch"), { ssr: false });
const P5Sketch2 = dynamic(() => import("./P5Sketch2"), { ssr: false });

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(0); // 0: 顯示說明文字, 1: 顯示 P5 畫面

  // 從 URL 中取值
  const name = searchParams.get("name");
  const id = searchParams.get("id");
  useEffect(() => {
    const timer = setTimeout(() => {
      setStep(1);
    }, 5000); // 2秒後進入下一階段

    return () => clearTimeout(timer);
  }, []);

  const handleButtonClick = () => {
    router.push(`/qrcode?name=${name}&id=${id}`);
  };

  return (
    <main>
      {/* 小螢幕畫面 */}
      <div
        className="fixed inset-0 flex flex-col items-center w-screen h-screen bg-center bg-no-repeat bg-cover lg:hidden"
        style={{ backgroundImage: "url('/ipad_bg.png')" }}
      >
        <div className="absolute z-50 top-4 right-4">
          {" "}
          {/* 返回首頁按鈕 */}
          <button
            onClick={() => router.push("/")}
            className="flex items-center justify-center w-10 h-10 text-white transition bg-black rounded-full shadow bg-opacity-40 hover:bg-opacity-60"
            aria-label="返回首頁"
          >
            <HomeIcon className="w-5 h-5" />
          </button>
        </div>

        {step === 0 ? (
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
                className="relative z-20 text-black text-[32px] font-black font-['Noto Serif TC'] text-center px-16 flex flex-col space-y-4 opacity-100"
              >
                <p>
                  {name} 的生命之花(數位版) 製作中
                  <br />
                  請靜心感受
                  <br />
                  你的選擇正在化作專屬你的生命之花...
                  <br /> <br />
                  歡迎在展間拍照 & 打卡
                  <br /> 觀賞完畢後，請往左邊方向前行
                </p>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="w-full mt-16 mb-6 text-2xl font-bold text-center text-black drop-shadow-lg">
              {name}的生命之花
            </div>

            <div className="w-[80%] h-[400px] relative rounded-[20px] flex flex-col items-center">
              <P5Sketch2 />
              <button
                onClick={handleButtonClick}
                className="px-4 py-2 mt-6 text-white transition-transform bg-purple-600 rounded-lg shadow-md hover:bg-purple-700 hover:scale-105 active:scale-95"
              >
                產生下載 QR code
              </button>
            </div>
          </>
        )}
      </div>

      {/* 大螢幕畫面 */}
      <div className="flex flex-col items-center justify-center hidden w-screen h-screen gap-4 lg:flex">
        <P5Sketch />
      </div>
    </main>
  );
}
