"use client";

import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

export default function TestDBPage() {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function test() {
      try {
        const supabase = createClient();
        const { error } = await supabase.auth.getSession();

        if (error) {
          setStatus("error");
          setMessage(error.message);
        } else {
          setStatus("ok");
          setMessage("Terhubung ke Supabase!");
        }
      } catch (err) {
        setStatus("error");
        setMessage(err instanceof Error ? err.message : "Unknown error");
      }
    }
    test();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4">Test Koneksi Database</h1>

        {status === "loading" && (
          <p className="text-gray-600">⏳ Menguji koneksi...</p>
        )}

        {status === "ok" && (
          <div className="bg-green-50 border border-green-200 p-4 rounded">
            <p className="text-green-800 font-semibold">✅ {message}</p>
          </div>
        )}

        {status === "error" && (
          <div className="bg-red-50 border border-red-200 p-4 rounded">
            <p className="text-red-800 font-semibold">❌ Gagal: {message}</p>
          </div>
        )}
      </div>
    </div>
  );
}
