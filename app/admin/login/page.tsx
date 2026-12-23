
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (username !== "admin") {
      setError("아이디 또는 비밀번호를 확인해 주세요.");
      setLoading(false);
      return;
    }

    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

    if (!adminEmail) {
      setError("관리자 계정 설정을 확인해 주세요.");
      setLoading(false);
      return;
    }

    const { data, error: loginError } =
      await supabase.auth.signInWithPassword({
        email: adminEmail.trim(),
        password,
      });

    if (loginError || !data.user) {
      setError("아이디 또는 비밀번호를 확인해 주세요.");
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      await supabase.auth.signOut();
      setError("관리자 권한이 없는 계정입니다.");
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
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
      <form onSubmit={handleLogin} style={{
        width: "100%",
        maxWidth: 400,
        padding: 40,
        background: "white",
        borderRadius: 20,
        boxShadow: "0 8px 30px rgba(180, 140, 190, 0.12)"
      }}>
        <h1 style={{ textAlign: "center" }}>PALETTE</h1>
        <p style={{ textAlign: "center" }}>ADMIN LOGIN</p>

        <label>아이디</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="관리자 아이디"
          required
          style={{ width: "100%", padding: 13, margin: "10px 0 20px" }}
        />

        <label>비밀번호</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호"
          required
          style={{ width: "100%", padding: 13, margin: "10px 0 20px" }}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: 14,
            background: "#d9b8e8",
            border: 0,
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          {loading ? "로그인 중..." : "로그인"}
        </button>

        <a
          href="/admin/forgot-password"
          style={{
            display: "block",
            textAlign: "center",
            marginTop: 20,
            color: "#a77bb8",
            textDecoration: "none",
            fontSize: 14
          }}
        >
          비밀번호를 잊으셨나요?
        </a>
      </form>
    </main>
  );
}
