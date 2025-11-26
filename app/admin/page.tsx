"use client";

import { useState, useMemo } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  status: "受講済" | "未受講";
  score?: number;
  completedAt?: string;
};

type SortField = "name" | "email" | "status" | "score" | null;
type SortDirection = "asc" | "desc";

type AlertType = "success" | "error" | null;

export default function AdminPage() {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [alert, setAlert] = useState<AlertType>(null);
  const [alertMessage, setAlertMessage] = useState("");

  const users: User[] = [
    {
      id: 1,
      name: "佐藤 太郎",
      email: "taro@example.com",
      status: "受講済",
      score: 85,
      completedAt: "2024-01-15",
    },
    {
      id: 2,
      name: "田中 花子",
      email: "hanako@example.com",
      status: "未受講",
    },
    {
      id: 3,
      name: "山本 次郎",
      email: "jiro@example.com",
      status: "受講済",
      score: 92,
      completedAt: "2024-01-16",
    },
    {
      id: 4,
      name: "鈴木 一郎",
      email: "ichiro@example.com",
      status: "受講済",
      score: 78,
      completedAt: "2024-01-14",
    },
    {
      id: 5,
      name: "高橋 美咲",
      email: "misaki@example.com",
      status: "未受講",
    },
  ];

  const showAlert = (type: AlertType, message: string) => {
    setAlert(type);
    setAlertMessage(message);
    setTimeout(() => {
      setAlert(null);
      setAlertMessage("");
    }, 3000);
  };

  const filteredAndSorted = useMemo(() => {
    let result = users.filter(
      (u) =>
        u.name.includes(search) ||
        u.email.includes(search) ||
        u.status.includes(search)
    );

    if (sortField) {
      result = [...result].sort((a, b) => {
        let aVal: any = a[sortField as keyof User];
        let bVal: any = b[sortField as keyof User];

        if (sortField === "score") {
          aVal = aVal ?? 0;
          bVal = bVal ?? 0;
        }

        if (typeof aVal === "string") {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }

        if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
        if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [search, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const exportCSV = () => {
    if (filteredAndSorted.length === 0) {
      showAlert("error", "エクスポートするデータがありません");
      return;
    }

    const csv =
      "id,name,email,status,score,completedAt\n" +
      filteredAndSorted
        .map(
          (u) =>
            `${u.id},${u.name},${u.email},${u.status},${u.score ?? ""},${
              u.completedAt ?? ""
            }`
        )
        .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `users_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    showAlert("success", "CSVファイルをダウンロードしました");
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return (
        <span className="text-gray-400 ml-1">
          <svg
            className="w-4 h-4 inline"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
            />
          </svg>
        </span>
      );
    }
    return (
      <span className="text-indigo-600 ml-1">
        {sortDirection === "asc" ? "↑" : "↓"}
      </span>
    );
  };

  const stats = useMemo(() => {
    const total = users.length;
    const completed = users.filter((u) => u.status === "受講済").length;
    const averageScore =
      users
        .filter((u) => u.score !== undefined)
        .reduce((sum, u) => sum + (u.score ?? 0), 0) /
      users.filter((u) => u.score !== undefined).length;
    return { total, completed, averageScore: Math.round(averageScore) };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                ユーザー管理
              </h1>
              <p className="text-gray-600">受講者の進捗とスコアを管理</p>
            </div>
            <a
              href="/"
              className="mt-4 md:mt-0 px-6 py-2 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 inline-block text-center"
            >
              ログアウト
            </a>
          </div>

          {/* 統計カード */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white/80 backdrop-blur-lg rounded-xl p-6 shadow-lg border border-white/20">
              <div className="text-sm text-gray-600 mb-1">総ユーザー数</div>
              <div className="text-3xl font-bold text-indigo-600">
                {stats.total}
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-lg rounded-xl p-6 shadow-lg border border-white/20">
              <div className="text-sm text-gray-600 mb-1">受講完了</div>
              <div className="text-3xl font-bold text-green-600">
                {stats.completed}
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-lg rounded-xl p-6 shadow-lg border border-white/20">
              <div className="text-sm text-gray-600 mb-1">平均スコア</div>
              <div className="text-3xl font-bold text-purple-600">
                {stats.averageScore || "-"}
              </div>
            </div>
          </div>
        </div>

        {/* アラート */}
        {alert && (
          <div
            className={`mb-6 p-4 rounded-lg animate-slide-up ${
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

        {/* 検索とエクスポート */}
        <div className="bg-white/80 backdrop-blur-lg rounded-xl p-6 shadow-lg mb-6 border border-white/20 animate-fade-in">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="検索（名前、メール、状態）"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-200 bg-white/50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              onClick={exportCSV}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              <span className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                CSV出力
              </span>
            </button>
          </div>
        </div>

        {/* テーブル */}
        <div className="bg-white/80 backdrop-blur-lg rounded-xl shadow-lg overflow-hidden border border-white/20 animate-fade-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <tr>
                  <th
                    className="px-6 py-4 text-left font-semibold cursor-pointer hover:bg-indigo-700 transition-colors duration-200"
                    onClick={() => handleSort("name")}
                  >
                    <span className="flex items-center">
                      名前
                      {getSortIcon("name")}
                    </span>
                  </th>
                  <th
                    className="px-6 py-4 text-left font-semibold cursor-pointer hover:bg-indigo-700 transition-colors duration-200"
                    onClick={() => handleSort("email")}
                  >
                    <span className="flex items-center">
                      メール
                      {getSortIcon("email")}
                    </span>
                  </th>
                  <th
                    className="px-6 py-4 text-left font-semibold cursor-pointer hover:bg-indigo-700 transition-colors duration-200"
                    onClick={() => handleSort("status")}
                  >
                    <span className="flex items-center">
                      状態
                      {getSortIcon("status")}
                    </span>
                  </th>
                  <th
                    className="px-6 py-4 text-left font-semibold cursor-pointer hover:bg-indigo-700 transition-colors duration-200"
                    onClick={() => handleSort("score")}
                  >
                    <span className="flex items-center">
                      スコア
                      {getSortIcon("score")}
                    </span>
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    完了日
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAndSorted.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      該当するユーザーが見つかりませんでした
                    </td>
                  </tr>
                ) : (
                  filteredAndSorted.map((u, idx) => (
                    <tr
                      key={u.id}
                      className="hover:bg-indigo-50/50 transition-colors duration-200 animate-slide-up"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {u.name}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{u.email}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            u.status === "受講済"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {u.score !== undefined ? (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900">
                              {u.score}点
                            </span>
                            <div className="flex-1 max-w-[100px] bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  u.score >= 90
                                    ? "bg-gradient-to-r from-green-500 to-emerald-600"
                                    : u.score >= 70
                                    ? "bg-gradient-to-r from-yellow-500 to-orange-600"
                                    : "bg-gradient-to-r from-red-500 to-pink-600"
                                }`}
                                style={{ width: `${u.score}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {u.completedAt || "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          表示中: {filteredAndSorted.length} / {users.length} ユーザー
        </div>
      </div>
    </div>
  );
}
