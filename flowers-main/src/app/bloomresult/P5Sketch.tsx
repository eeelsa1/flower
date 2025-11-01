"use client";
import React, { useRef, useEffect } from "react";
import p5 from "p5";
import { createFlowerSketch } from "./flowerSketch";

const P5Sketch = () => {
  const sketchRef = useRef();

  // 模擬多個使用者資料（根據這些資料決定畫幾朵花）
  const mockUsers = [
    { name: "Alice", color: "red" },
    { name: "Bob", color: "blue" },
    { name: "Charlie", color: "purple" },
    { name: "Dora", color: "yellow" },
    { name: "Evan", color: "green" },
  ];

  useEffect(() => {
    const myp5 = new p5(createFlowerSketch(sketchRef, mockUsers), sketchRef.current);

    return () => {
      myp5.remove();
    };
  }, [mockUsers]); // 只在第一次執行

  return <div ref={sketchRef}></div>;
};

export default P5Sketch;
