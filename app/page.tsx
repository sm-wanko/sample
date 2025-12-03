"use client";

import { useState } from "react";

type AlertType = "success" | "error" | null;

export default function Page() {
  const [email, setEmail] = useState("");
  const [alert, setAlert] = useState<AlertType>(null);
  const [alertMessage, setAlertMessage] = useState("");

  const showAlert = (type: AlertType, message: string) => {
    setAlert(type);
    setAlertMessage(message);
    setTimeout(() => {
      setAlert(null);
      setAlertMessage("");
    }, 3000);
  };

  const handleLogin = () => {
    if (!email) {
      showAlert("error", "メールアドレスを入力してください");
      return;
    }

    if (!email.includes("@")) {
      showAlert("error", "有効なメールアドレスを入力してください");
      return;
    }

    showAlert("success", "ログイン中...");
    setTimeout(() => {
      window.location.href = "/admin";
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
      <div className="bg-white/80 backdrop-blur-lg shadow-2xl p-8 rounded-2xl max-w-sm w-full animate-fade-in border border-white/20">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            管理ログイン
          </h1>
          <p className="text-gray-500 text-sm">管理者用ダッシュボードへアクセス</p>
        </div>

        {alert && (
          <div
            className={`mb-4 p-4 rounded-lg animate-slide-up ${
              alert === "success"
                ? "bg-green-50 border border-green-200 text-green-800"
                : "bg-red-50 border border-red-200 text-red-800"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">
                {alert === "success" ? "✓" : "✕"}
              </span>
              <span className="text-sm font-medium">{alertMessage}</span>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              メールアドレス
            </label>
            <input
              type="email"
              placeholder="admin@example.com"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-200 bg-white/50"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            ログイン
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <a
            href="/quiz"
            className="block text-center text-indigo-600 hover:text-indigo-700 font-medium text-sm transition-colors duration-200"
          >
            → 受講者はこちら（クイズへ）
          </a>
          <a
            href="/mock"
            className="block text-center text-purple-600 hover:text-purple-700 font-medium text-sm mt-3 transition-colors duration-200"
          >
            → 設計資料・UIモックを見る
          </a>
        </div>
      </div>
    </div>
  );
}
