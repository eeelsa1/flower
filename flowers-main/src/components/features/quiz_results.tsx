interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  onRetry: () => void;
}

export function QuizResults({ score, totalQuestions, onRetry }: QuizResultsProps) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>
      <p className="text-xl mb-6">
        Your score: {score} out of {totalQuestions}
      </p>
      <button
        onClick={onRetry}
        className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
      >
        Try Again
      </button>
    </div>
  );
}