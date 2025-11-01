"use client";
import React, { useRef, useEffect } from "react";
import p5 from "p5";
import { createFlowerSketch } from "./flowerSketch2";
import { useApi } from "../../hooks/useApi";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

const P5Sketch = () => {
  const sketchRef = useRef();
  const searchParams = useSearchParams(); // 用來獲取查詢參數
  const [id, setId] = useState<string | null>(null);
  const {
    data: userinfo,
    error: userError,
    loading: userLoading,
    fetchData: fetchUsers,
  } = useApi();

  useEffect(() => {
    const idParam = searchParams.get("id");
    if (idParam) {
      setId(idParam);
    }
    fetchUsers(`http://localhost:3001/api/users/${idParam}`);
  }, [fetchUsers, searchParams]); // 這裡的依賴項是 fetchUsers 和 searchParams

  useEffect(() => {
    if (!userinfo) return; // 等 users 載入完畢

    console.log(userinfo); // 這裡可以看到 users 的資料

    const myp5 = new p5(
      createFlowerSketch(sketchRef, userinfo),
      sketchRef.current
    );

    return () => {
      myp5.remove();
    };
  }, [userinfo]); // users 更新時觸發

  return <div ref={sketchRef}></div>;
};

export default P5Sketch;
