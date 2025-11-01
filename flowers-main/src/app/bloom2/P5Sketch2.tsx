"use client";
import React, { useRef, useEffect } from "react";
import p5 from "p5";
import { createFlowerSketch } from "./flowerSketch2";
import { useSearchParams } from "next/navigation";

const P5Sketch = () => {
  const sketchRef = useRef();
  const searchParams = useSearchParams();

  const name = searchParams.get("name");
  const id = searchParams.get("id");
  const encodedName = encodeURIComponent(name || "");
  const encodedId = encodeURIComponent(id || "");

  // 假的 user 資料（你可以自己改）
  const mockUserInfo = {
    name: "Test User",
    favoriteColor: "pink",
    petalCount: 12,
    size: 150,
    id: id,
  };

   useEffect(() => {
      const myp5 = new p5(
        createFlowerSketch(sketchRef, mockUserInfo),
        sketchRef.current
      );
  
      return () => {
        myp5.remove();
      };
    }, [mockUserInfo]); // 只在第一次渲染時執行

  return <div ref={sketchRef}></div>;
};

export default P5Sketch;
