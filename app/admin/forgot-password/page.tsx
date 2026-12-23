
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (password.length < 10) {
      setMessage("비밀번호는 10자 이상으로 설정해 주세요.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("비밀번호가 서로 일치하지 않습니다.");
      return;
    }

    setLoading(true);

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("먼저 관리자 계정으로 로그인해 주세요.");
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      setMessage("최고 관리자만 비밀번호를 변경할 수 있습니다.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      setMessage("비밀번호 변경 실패: " + error.message);
    } else {
      setMessage("비밀번호가 변경되었습니다.");
      setPassword("");
      setConfirmPassword("");
      setTimeout(() => router.replace("/admin"), 1500);
    }

    setLoading(false);
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#fff8fc",
      padding: 24
    }}>
      <form onSubmit={handleSubmit} style={{
        width: "100%",
        maxWidth: 400,
        padding: 40,
        background: "white",
        borderRadius: 20
      }}>
        <h1 style={{ textAlign: "center" }}>PALETTE</h1>
        <p style={{ textAlign: "center" }}>관리자 비밀번호 변경</p>

        <label>새 비밀번호</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={10}
          required
          style={{ width: "100%", padding: 13, margin: "10px 0 20px" }}
        />

        <label>새 비밀번호 확인</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          minLength={10}
          required
          style={{ width: "100%", padding: 13, margin: "10px 0 20px" }}
        />

        {message && <p>{message}</p>}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: 14,
            background: "#d9b8e8",
            border: 0,
            borderRadius: 8
          }}
        >
          {loading ? "변경 중..." : "비밀번호 변경"}
        </button>
      </form>
    </main>
  );
}
