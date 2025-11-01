// /quiz/end/page.tsx
import { Suspense } from "react";
import QuizPage from "./QuizPage"; // 這是 use client 的 component

export default function QuizEndPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <QuizPage />
    </Suspense>
  );
}
