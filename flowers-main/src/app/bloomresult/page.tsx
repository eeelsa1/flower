// 這個檔案是拿來上版的
"use client";
import dynamic from "next/dynamic";

// 讓 p5 只在 client-side 載入
const P5Sketch = dynamic(() => import("./P5Sketch"), {
  ssr: false,
});

const P5Sketch2 = dynamic(() => import("./P5Sketch2"), {
  ssr: false,
});

export default function Home() {
  return (
    <main>
      
      <div className="fixed inset-0 flex flex-col items-center w-screen h-screen lg:hidden">
        <P5Sketch2 />
      </div>
      <div className="flex flex-col items-center justify-center hidden w-screen h-screen gap-4 lg:flex">
        <P5Sketch />
      </div>
    </main>
  );
}
