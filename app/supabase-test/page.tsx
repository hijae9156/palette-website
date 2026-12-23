
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function SupabaseTestPage() {
  const [result, setResult] = useState("연결 확인 중...");

  useEffect(() => {
    async function testConnection() {
      const { error } = await supabase
        .from("members")
        .select("id")
        .limit(1);

      if (error) {
        setResult("연결 실패: " + error.message);
      } else {
        setResult("Supabase 연결 성공!");
      }
    }

    testConnection();
  }, []);

  return (
    <main style={{ padding: "40px", textAlign: "center" }}>
      <h1>PALETTE Supabase 연결 테스트</h1>
      <p>{result}</p>
    </main>
  );
}
