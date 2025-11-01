"use client";
import React, { useRef, useEffect } from "react";
import p5 from "p5";
import { createFlowerSketch } from "./flowerSketch";
import { useApi } from "../../hooks/useApi";
import { WS_URL, API_URL } from "../../config/config";

const P5Sketch = () => {
  const sketchRef = useRef();
  const {
    data: users,
    error: userError,
    loading: userLoading,
    fetchData: fetchUsers,
  } = useApi();

  useEffect(() => {
    fetchUsers(`${API_URL}/users`);
  }, [fetchUsers]);

  useEffect(() => {
    if (!users) return; // 等 users 載入完畢
    const flowernumber = users.length;
    console.log("花朵數量", flowernumber);

    const myp5 = new p5(
      createFlowerSketch(sketchRef, users),
      sketchRef.current
    );

    return () => {
      myp5.remove();
    };
  }, [users]); // users 更新時觸發

  return <div ref={sketchRef}></div>;
};

export default P5Sketch;
