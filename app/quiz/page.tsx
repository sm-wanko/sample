"use client";

import { useState, useEffect } from "react";

const questions = [
  {
    q: "日本酒の原料として正しいものは？",
    options: ["米・水・麹", "小麦・水", "芋・麹", "とうもろこし"],
    answer: 0,
  },
  {
    q: "純米酒とはどんな酒？",
    options: ["米と水だけで作る", "砂糖を加えた酒", "ワインの一種", "アルコール度数1%"],
    answer: 0,
  },
  {
    q: "吟醸酒の特徴は？",
    options: ["低温で発酵させる", "炭酸が入っている", "泡立つ", "必ず辛口"],
    answer: 0,
  },
];

export default function QuizPage() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const current = questions[index];

  useEffect(() => {
    setSelectedOption(null);
    setShowFeedback(false);
    setIsAnimating(false);
  }, [index]);

  const select = (i: number) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setSelectedOption(i);
    const correct = i === current.answer;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      const next = index + 1;
      if (next >= questions.length) {
        setFinished(true);
      } else {
        setIndex(next);
      }
    }, 1500);
  };

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
        <div className="bg-white/80 backdrop-blur-lg shadow-2xl p-10 rounded-2xl max-w-md w-full text-center animate-scale-in border border-white/20">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white text-3xl font-bold animate-bounce-in">
              {score}
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              クイズ完了！
            </h2>
            <p className="text-gray-600 mb-4">
              {score} / {questions.length} 問正解
            </p>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div
                className={`h-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-1000 ${
                  percentage >= 80
                    ? "from-green-500 to-emerald-600"
                    : percentage >= 60
                    ? "from-yellow-500 to-orange-600"
                    : "from-red-500 to-pink-600"
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <p className="text-sm text-gray-500">正答率: {percentage}%</p>
          </div>

          <div className="space-y-3">
            <a
              href="/quiz"
              className="block w-full py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              もう一度挑戦
            </a>
            <a
              href="/"
              className="block w-full py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              ホームに戻る
            </a>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((index + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* プログレスバー */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              問題 {index + 1} / {questions.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 問題カード */}
        <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl p-8 md:p-10 mb-6 animate-slide-up border border-white/20">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 leading-relaxed">
            Q{index + 1}. {current.q}
          </h2>

          <div className="space-y-4">
            {current.options.map((op, i) => {
              const isSelected = selectedOption === i;
              const isAnswer = i === current.answer;
              const showResult = showFeedback && isSelected;

              let buttonClass =
                "w-full text-left p-4 rounded-xl font-medium transition-all duration-300 transform relative overflow-hidden group ";

              if (showResult) {
                if (isCorrect) {
                  buttonClass +=
                    "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg animate-pulse-success scale-105";
                } else {
                  buttonClass +=
                    "bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg animate-pulse-error scale-105";
                }
              } else if (showFeedback && isAnswer) {
                buttonClass +=
                  "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg scale-105";
              } else if (isSelected && !showFeedback) {
                buttonClass +=
                  "bg-indigo-100 border-2 border-indigo-500 text-indigo-700 scale-105";
              } else {
                buttonClass +=
                  "bg-white border-2 border-gray-200 text-gray-700 hover:border-indigo-400 hover:bg-indigo-50 hover:scale-[1.02] active:scale-[0.98]";
              }

              return (
                <button
                  key={i}
                  onClick={() => select(i)}
                  disabled={isAnimating}
                  className={buttonClass}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex-1">{op}</span>
                    {showResult && (
                      <span className="ml-3 text-2xl animate-bounce-in">
                        {isCorrect ? "✓" : "✕"}
                      </span>
                    )}
                    {showFeedback && isAnswer && !isSelected && (
                      <span className="ml-3 text-2xl animate-bounce-in">✓</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* スコア表示 */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-lg rounded-full shadow-lg border border-white/20">
            <span className="text-sm text-gray-600">現在のスコア:</span>
            <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {score} / {index}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
