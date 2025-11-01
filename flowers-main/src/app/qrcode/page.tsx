"use client";

import { useSearchParams } from "next/navigation";
import QRCode from "react-qr-code";

export default function Home() {
  const searchParams = useSearchParams();

  // 取得 URL 上的 name 和 id
  const name = searchParams.get("name");
  const id = searchParams.get("id");
  const encodedName = encodeURIComponent(name || "");
  const encodedId = encodeURIComponent(id || "");
  const qrValue = `https://14a9583d-flowersss-static.ric7833.workers.dev/bloom3?name=${encodedName}&id=${encodedId}`;

  return (
    <main>
      <div
        className="fixed inset-0 flex flex-col items-center w-screen h-screen bg-center bg-no-repeat bg-cover lg:hidden"
        style={{ backgroundImage: "url('/ipad_bg.png')" }}
      >
        <div className="w-full mt-24 mb-6 text-2xl font-bold text-center text-black drop-shadow-lg">
          掃描 QR code，下載你的生命之花
        </div>

        <div className="w-[80%] h-full relative rounded-[20px] flex flex-col items-center">
          {/* 顯示取得的資料 */}
          <p className="mb-4 text-black">名字：{name}</p>
          <p className="mb-4 text-black">ID：{id}</p>

          {/* QR code */}
          <QRCode value={qrValue} size={400} className="mb-6" />
        </div>
      </div>
    </main>
  );
}
