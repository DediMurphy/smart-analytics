"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface QueryResult {
  sqlQuery?: string;
  data?: Array<Record<string, any>>;
  error?: string;
}

const SUGGESTIONS = ["tampilkan semua produk", "total penjualan per cabang", "produk dengan harga tertinggi", "total penjualan bulan mei 2026", "produk kategori electronics"];

export default function Home() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const handleSubmit = async (q?: string) => {
    const query = q || question;
    if (!query.trim()) return;

    setLoading(true);
    setResult(null);
    setHistory((prev) => [query, ...prev.slice(0, 4)]);

    try {
      const response = await fetch("http://localhost:5277/api/Query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ question: query }),
      });

      if (!response.ok) throw new Error(`Status: ${response.status}`);
      const data: QueryResult = await response.json();
      setResult(data);
    } catch (err: any) {
      setResult({ error: err.message || "Gagal terhubung ke backend." });
    } finally {
      setLoading(false);
    }
  };

  const tableHeaders = result?.data && result.data.length > 0 ? Object.keys(result.data[0]) : [];

  // Deteksi apakah data bisa ditampilkan sebagai chart
  const numericKey = tableHeaders.find((h) => result?.data?.some((row) => typeof row[h] === "number"));
  const labelKey = tableHeaders.find((h) => h !== numericKey);
  const isChartable = tableHeaders.length >= 2 && numericKey && labelKey;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-4xl font-extrabold text-slate-900">📊 Smart Data Analytics</h1>
          <p className="text-slate-500 text-sm">Powered by phi3.5 · ASP.NET Core · PostgreSQL</p>
        </div>

        {/* Input */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="Contoh: total penjualan per cabang bulan ini"
              className="block w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-blue-500"
              disabled={loading}
            />
            <button
              onClick={() => handleSubmit()}
              disabled={loading || !question.trim()}
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed min-w-[120px]"
            >
              {loading ? "Processing..." : "Execute"}
            </button>
          </div>

          {/* Quick Suggestions */}
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setQuestion(s);
                  handleSubmit(s);
                }}
                className="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 rounded-full px-3 py-1 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Query History */}
        {history.length > 0 && (
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Riwayat Pertanyaan</p>
            <div className="flex flex-wrap gap-2">
              {history.map((h, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setQuestion(h);
                    handleSubmit(h);
                  }}
                  className="text-xs bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-3 py-1 hover:bg-blue-100"
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {result?.error && (
          <div className="rounded-lg bg-red-50 p-4 border border-red-200">
            <p className="text-sm font-semibold text-red-800">Error</p>
            <p className="text-sm text-red-700 font-mono mt-1">{result.error}</p>
          </div>
        )}

        {/* Output */}
        {result && !result.error && (
          <div className="space-y-6">
            {/* SQL Generated */}
            {result.sqlQuery && (
              <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
                <div className="flex justify-between items-center mb-2 pb-2 border-b border-slate-700">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">🤖 SQL Generated by phi3.5</span>
                  <span className="text-xs text-emerald-400 font-semibold">✓ Success</span>
                </div>
                <pre className="text-emerald-300 font-mono text-xs whitespace-pre-wrap font-semibold">{result.sqlQuery}</pre>
              </div>
            )}

            {/* Chart */}
            {isChartable && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">📈 Visualisasi Data</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={result.data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey={labelKey} tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey={numericKey!} fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
                <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Hasil Eksekusi · {result.data?.length ?? 0} baris</h2>
              </div>
              {result.data && result.data.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-100 text-slate-700 font-semibold">
                      <tr>
                        {tableHeaders.map((h) => (
                          <th key={h} className="px-6 py-3 text-left border-b border-slate-200">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {result.data.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          {tableHeaders.map((h) => (
                            <td key={h} className="px-6 py-4 whitespace-nowrap text-slate-600">
                              {typeof row[h] === "object" && row[h] !== null ? JSON.stringify(row[h]) : String(row[h])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="p-8 text-center text-slate-400 text-sm">Tidak ada data yang cocok.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
