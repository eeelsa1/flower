"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { WS_URL } from "../../config/config"; // Import WebSocket UR

export default function Home() {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [page, setPage] = useState<string>("home");

  useEffect(() => {
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      console.log("WebSocket connected");
      setSocket(ws); // 更新 socket 狀態
    };

    ws.onmessage = (event) => {
      console.log("Message from server:", event.data);
      console.log("Current page:", event);

      // 根據收到的訊息切換頁面
      if (event.data === "next") {
        console.log("Switching to next page");
        setPage("next");
        window.location.href = "/";
      } else if (event.data === "previous") {
        console.log("Switching to previous page");
        setPage("previous");
        window.location.href = "/quiz";
      }
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    return () => {
      ws.close();
    };
  }, []);

  const handleButtonClick = (direction: string) => {
    console.log("Button clicked:", direction);
    if (socket && socket.readyState === WebSocket.OPEN) {
      console.log(`Sending "${direction}" message to server`);
      socket.send(direction); // 發送指令到 WebSocket 伺服器
    } else {
      console.log("WebSocket is not open");
    }
  };

  return (
    <div>
      <h1>Welcome to the Next.js WebSocket Example</h1>
      <button onClick={() => handleButtonClick("next")}>Next Page</button>
      <button onClick={() => handleButtonClick("previous")}>
        Previous Page
      </button>

      {/* 根據 WebSocket 訊息來渲染不同的頁面內容 */}
      {page === "home" && <div>Home Page</div>}
      {page === "next" && <div>Next Page</div>}
      {page === "previous" && <div>Previous Page</div>}
    </div>
  );
}
