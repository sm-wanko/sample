"use client";

import { useMemo, useState } from "react";

const questionSamples = [
  {
    id: 1,
    body: "精米歩合とは何の割合を表す？",
    choices: [
      "米を削った割合",
      "アルコールの割合",
      "酵母の割合",
      "水の割合",
    ],
    correctRate: 82,
  },
  {
    id: 2,
    body: "日本酒の原料米として有名な品種は？",
    choices: ["五百万石", "あきたこまち", "ななつぼし", "ササニシキ"],
    correctRate: 64,
  },
];

const historyMock = [
  { label: "今週の平均点", value: "84 点", trend: "+6" },
  { label: "先週の平均点", value: "78 点", trend: "" },
  { label: "最高スコア", value: "100 点", trend: "" },
];

export default function MockPage() {
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  const currentQuestion = questionSamples[selectedQuestion];

  const summary = useMemo(
    () => ({
      users: 1240,
      attempts: 317,
      completionRate: 86,
      averageScore: 82,
    }),
    []
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-indigo-500 font-semibold mb-2">
              Design Prototype
            </p>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              日本酒クイズ｜DB設計 & HTMLモック
            </h1>
            <p className="text-gray-600 mt-2">
              会員登録/パスワードリセット、受講フロー、管理ダッシュボードの UI モックとデータモデルの要件整理。
            </p>
          </div>
          <a
            href="/"
            className="self-start px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            トップへ戻る
          </a>
        </header>

        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/80 backdrop-blur shadow-lg border border-white/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <p className="text-xs text-gray-500">受講者向け</p>
                <h2 className="text-lg font-semibold">会員登録 & パスワードリセット</h2>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="text-sm text-gray-600">メールアドレス</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">パスワード</label>
                <input
                  type="password"
                  placeholder="8文字以上"
                  className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">パスワード再入力</label>
                <input
                  type="password"
                  placeholder="確認入力"
                  className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <button className="col-span-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow hover:shadow-lg transform hover:scale-[1.01] transition">
                会員登録する
              </button>
              <div className="col-span-2 flex items-center justify-between text-sm text-indigo-700 mt-2">
                <a href="#" className="hover:underline">
                  ログインに戻る
                </a>
                <a href="#" className="hover:underline">
                  パスワードをお忘れの方
                </a>
              </div>
              <div className="col-span-2 bg-indigo-50 border border-indigo-100 rounded-xl p-3 text-sm text-indigo-800">
                パスワードリセット: メールを送信し、token を検証後に新パスワード設定画面を表示。
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur shadow-lg border border-white/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <p className="text-xs text-gray-500">クイズ回答画面</p>
                <h2 className="text-lg font-semibold">20 問 × 4 択の進行</h2>
              </div>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {questionSamples.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setSelectedQuestion(idx)}
                  className={`px-3 py-1 rounded-full text-sm border transition ${
                    idx === selectedQuestion
                      ? "bg-purple-600 text-white border-purple-600"
                      : "bg-white text-gray-700 border-gray-200 hover:border-purple-300"
                  }`}
                >
                  Q{q.id}
                </button>
              ))}
            </div>
            <div className="bg-gradient-to-r from-white to-purple-50 border border-purple-100 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>
                  Q{currentQuestion.id} / 20
                </span>
                <span>回答率 {currentQuestion.correctRate}%</span>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                {currentQuestion.body}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {currentQuestion.choices.map((choice, idx) => (
                  <button
                    key={choice}
                    className="text-left px-4 py-3 rounded-xl border border-gray-200 bg-white hover:border-purple-300 hover:shadow-sm transition"
                  >
                    <span className="mr-2 font-semibold text-purple-600">{String.fromCharCode(65 + idx)}.</span>
                    {choice}
                  </button>
                ))}
              </div>
              <div className="flex justify-end gap-2 text-sm">
                <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700">残り時間 08:12</span>
                <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700">自動保存 ON</span>
              </div>
            </div>
          </div>
        </section>

        <section className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white/80 backdrop-blur shadow-lg border border-white/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">管理者向け</p>
                <h2 className="text-lg font-semibold">進捗・点数サマリー</h2>
              </div>
              <button className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 bg-white hover:border-indigo-300 hover:shadow-sm transition">
                CSV ダウンロード
              </button>
            </div>
            <div className="grid sm:grid-cols-4 gap-3">
              <StatCard title="登録会員" value={`${summary.users} 名`} note="メール認証済み" />
              <StatCard title="受講開始" value={`${summary.attempts} 件`} note="今週の開始数" />
              <StatCard title="完了率" value={`${summary.completionRate}%`} note="全 20 問完了" />
              <StatCard title="平均点" value={`${summary.averageScore} 点`} note="最新バージョン" />
            </div>
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-4 mt-2">
              <p className="text-sm text-gray-700 font-semibold mb-2">過去との比較</p>
              <div className="grid sm:grid-cols-3 gap-3 text-sm text-gray-700">
                {historyMock.map((item) => (
                  <div
                    key={item.label}
                    className="p-3 rounded-xl bg-white/70 border border-white/60 shadow-sm"
                  >
                    <p className="text-gray-500">{item.label}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold text-gray-900">{item.value}</span>
                      {item.trend && (
                        <span className="text-xs text-green-600 bg-green-50 border border-green-100 rounded-full px-2 py-1">
                          前週比 {item.trend}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur shadow-lg border border-white/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">設問別正答率</h2>
              <span className="text-xs text-gray-500">リアルタイム集計</span>
            </div>
            <div className="space-y-3">
              {questionSamples.map((q) => (
                <div key={q.id} className="flex items-center gap-3">
                  <div className="w-10 text-sm font-semibold text-gray-600">Q{q.id}</div>
                  <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      style={{ width: `${q.correctRate}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-800">{q.correctRate}%</span>
                </div>
              ))}
            </div>
            <div className="text-xs text-gray-500 bg-indigo-50 border border-indigo-100 rounded-xl p-3">
              管理者は CSV ダウンロードのほか、会員 CRUD・受講履歴閲覧・パスワードリセット代行を行えます。
            </div>
          </div>
        </section>

        <section className="bg-white/80 backdrop-blur shadow-lg border border-white/40 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">管理者による会員 CRUD モック</h2>
            <div className="flex gap-2">
              <button className="px-3 py-2 rounded-lg border border-gray-200 text-gray-700 bg-white hover:border-indigo-300">
                新規作成
              </button>
              <button className="px-3 py-2 rounded-lg border border-gray-200 text-gray-700 bg-white hover:border-indigo-300">
                CSV インポート
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="text-gray-500">
                  <th className="py-2 pr-4">氏名</th>
                  <th className="py-2 pr-4">メール</th>
                  <th className="py-2 pr-4">ステータス</th>
                  <th className="py-2 pr-4">最終スコア</th>
                  <th className="py-2 pr-4">完了日</th>
                  <th className="py-2 pr-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[1, 2, 3].map((i) => (
                  <tr key={i} className="hover:bg-indigo-50/50">
                    <td className="py-3 pr-4 font-semibold text-gray-900">山田 {i}郎</td>
                    <td className="py-3 pr-4 text-gray-700">yamada{i}@example.com</td>
                    <td className="py-3 pr-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-green-50 text-green-700 border border-green-100">
                        受講済
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-gray-800">88 点</td>
                    <td className="py-3 pr-4 text-gray-600">2024-02-0{i}</td>
                    <td className="py-3 pr-4 text-right space-x-2">
                      <button className="px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 bg-white hover:border-indigo-300">
                        編集
                      </button>
                      <button className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 bg-red-50 hover:border-red-300">
                        削除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  note,
}: {
  title: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="p-4 rounded-2xl bg-white/70 border border-white/60 shadow-sm">
      <p className="text-xs text-gray-500 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {note && <p className="text-xs text-gray-500 mt-1">{note}</p>}
    </div>
  );
}
