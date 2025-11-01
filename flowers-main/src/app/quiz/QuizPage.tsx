"use client";

import React, { useState, useEffect } from "react";
import { CardSelector } from "../../components/ui/card";
import { quizData } from "../../data/quizData";
import { useRouter, useSearchParams } from "next/navigation";
import HeartbeatPlayer from "./HeartbeatPlayer";

import { WS_URL, API_URL } from "../../config/config"; // Import WebSocket UR

export default function QuizPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const name = searchParams.get("name"); // 取得網址上的 name 參數
  const id = searchParams.get("id"); // 取得網址上的 id 參數
  const [currentStage, setCurrentStage] = useState<string>("Stage 1"); // Track stage

  const [topic, setTopic] = useState(1);
  const [question, setQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const [socket, setSocket] = useState<WebSocket | null>(null);

  const [scoreMap, setScoreMap] = useState({
    Work: 0,
    Love: 0,
    Health: 0,
    Games: 0,
  });

  const [bpm, setBpm] = useState(0);

  const getBackgroundColor = (bpm: number) => {
    if (bpm < 70) return "#a8dadc"; // 藍綠色
    if (bpm < 90) return "#f4a261"; // 橘色
    return "#e63946"; // 紅色
  };

  useEffect(() => {
    // 監聽來自 WebSocket 的訊息
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      console.log("WebSocket connected");
      setSocket(ws); // 更新 socket 狀態
    };
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "NEXT_QUESTION") {
        // 根據收到的訊息切換到下一題
        setTopic(data.quizId); // 更新當前題目
        setQuestion(data.questionIndex); // 更新題目的索引
        setCurrentStage(`Stage ${data.quizId}`); // 更新階段
      }
      if (data.type === "BPM_UPDATE") {
        // 監聽到新的心跳數值
        console.log("BPM:", data.bpm);
        setBpm(data.bpm); // 這裡你可以設個 state 去存 bpm
      }
      if (data.type === "PAGE_CHANGE") {
        router.push(`/quiz/end?name=${encodeURIComponent(name)}&id=${id}`);
      }
    };
    // ws.onerror = (error) => {
    //   console.error("WebSocket error:", error);
    // };
    return () => {
      ws.close(); // 在組件卸載時關閉 WebSocket 連接
    };
  }, [router, name, id]); // 依賴項包括 router、name 和 id

  const quiz = quizData.find((q) => q.id === topic);

  const currentQuestion = quiz.questions[question];
  if (!currentQuestion) return <div>Loading question...</div>; // Ensure current question exists

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswer(value);
  };

  const handleConfirm = async () => {
    if (selectedAnswer === null) return;
    console.log("選擇的答案：", selectedAnswer);

    const selectedIndex = ["0", "1", "2"].indexOf(selectedAnswer);
    const points = selectedIndex + 1;

    const quiz = quizData.find((q) => q.id === topic);
    const category = quiz?.category;

    if (category) {
      console.log(
        `✅ 當前選擇：${selectedAnswer}，對應加分：${points} 分，分類：${category}`
      );

      setScoreMap((prev) => {
        const updated = {
          ...prev,
          [category]: (prev[category] || 0) + points,
        };
        console.log(`🎯 當前分數狀態：`, updated);
        return updated;
      });
    }

    if (topic === quizData.length && question === quiz.questions.length - 1) {
      console.log("準備送出分數：", { id, scores: scoreMap });

      try {
        await fetch(`${API_URL}/submit-score`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: Number(id), // 注意！用 userId，且轉數字
            scores: scoreMap,
          }),
        });
      } catch (error) {
        console.error("送分數時發生錯誤", error);
      }
    }

    goToNextStep(); // 移動到下一題
  };

  const goToNextStep = () => {
    const quiz = quizData.find((q) => q.id === topic);
    if (!quiz) return;

    if (question < quiz.questions.length - 1) {
      // 還有下一題
      setQuestion((prev) => prev + 1);
      setSelectedAnswer(null);

      socket?.send(
        JSON.stringify({
          type: "NEXT_QUESTION",
          quizId: topic,
          questionIndex: question + 1,
        })
      );
    } else {
      // 已完成當前 quiz，檢查是否還有下一個 quiz
      if (topic < quizData.length) {
        setQuestion(0);
        setTopic((prev) => prev + 1);

        socket?.send(
          JSON.stringify({
            type: "NEXT_QUESTION",
            quizId: topic + 1,
            questionIndex: 0,
          })
        );
      } else {
        // 所有 quiz 完成
        alert("問答結束！");
        router.push(`/quiz/end?name=${encodeURIComponent(name)}&id=${id}`);

        socket?.send(
          JSON.stringify({
            type: "PAGE_CHANGE",
            page: `/quiz/end`,
          })
        );
      }
    }
  };

  return (
    <>
      {/* 小螢幕畫面 (< 1000px) */}
      <div
        className="fixed inset-0 flex flex-col items-center w-screen h-screen bg-center bg-no-repeat bg-cover lg:hidden"
        style={{ backgroundImage: "url('/ipad_bg.png')" }}
      >
        <HeartbeatPlayer />

        <div className="mt-[100px] space-y-6">
          <CardSelector
            options={currentQuestion.options
              .slice(0, 3)
              .map((option, index) => ({
                id: index.toString(),
                title: option,
              }))}
            value={selectedAnswer || ""}
            onChange={handleAnswerSelect}
          />
        </div>

        <button
          onClick={handleConfirm}
          className={`absolute bottom-[400px] w-[200px] py-[52px] text-white text-[32px] font-black font-['Noto Serif TC'] 
          rounded-[46px] shadow-[0px_0px_26px_15px_rgba(111,47,164,0.15)] border border-[#8345a7] backdrop-blur-[25.26px] 
          justify-center items-center inline-flex overflow-hidden transition-transform transform 
          ${
            selectedAnswer
              ? "bg-[#d387ff] hover:scale-105 active:scale-95"
              : "bg-gray-400 cursor-not-allowed"
          }`}
          disabled={!selectedAnswer}
        >
          確認
        </button>
      </div>

      {/* 大螢幕畫面 (>= 1000px) */}
      <div
        className="flex flex-col items-center justify-center hidden w-screen h-screen gap-4 text-white bg-center bg-no-repeat bg-cover lg:flex"
        style={{ backgroundImage: "url('/cp_bg.png')" }}
      >
        <div className="relative w-[1328px] h-[117px] rounded-[20px] shadow-2xl flex items-center justify-center ">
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
            <p>{currentStage}</p> {/* Display current stage */}
          </div>
        </div>
        <div className="relative w-[1328px] h-[460px] rounded-[20px] shadow-2xl flex items-center justify-center">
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
            className="relative z-20 text-black text-[64px] font-black font-['Noto Serif TC'] text-center flex flex-col space-y-4 opacity-100"
          >
            <p>{currentQuestion.question}</p>
          </div>
        </div>
      </div>
    </>
  );
}
