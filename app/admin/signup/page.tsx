
"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

export default function AdminSignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("비밀번호는 8자 이상 입력해 주세요.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("비밀번호가 서로 일치하지 않습니다.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    if (!data.user) {
      setMessage("가입 정보를 확인할 수 없습니다.");
      setLoading(false);
      return;
    }

    if (!data.session) {
      setMessage(
        "가입 신청이 접수되었습니다. 이메일 인증 후 로그인해 주세요."
      );
      setLoading(false);
      return;
    }

    const { error: requestError } = await supabase
      .from("admin_requests")
      .insert({
        user_id: data.user.id,
        email: data.user.email ?? email,
      });

    if (requestError) {
      setMessage(
        "계정은 생성되었지만 신청 저장에 실패했습니다. 로그인 후 다시 신청해 주세요."
      );
    } else {
      setMessage("관리자 가입 신청이 완료되었습니다. 최고 관리자 승인 후 이용할 수 있습니다.");
    }

    setLoading(false);
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#fff8fc",
      padding: 24
    }}>
      <form onSubmit={handleSignup} style={{
        width: "100%",
        maxWidth: 420,
        background: "white",
        padding: 36,
        borderRadius: 20,
        boxShadow: "0 8px 30px #eadce8"
      }}>
        <h1 style={{ textAlign: "center" }}>PALETTE</h1>
        <p style={{ textAlign: "center", color: "#888" }}>
          ADMIN SIGN UP
        </p>

        <p style={{ fontSize: 14, color: "#777" }}>
          가입 신청 후 최고 관리자의 승인이 필요합니다.
        </p>

        <label>이메일</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", padding: 12, margin: "10px 0 20px" }}
        />

        <label>비밀번호 (8자 이상)</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
          style={{ width: "100%", padding: 12, margin: "10px 0 20px" }}
        />

        <label>비밀번호 확인</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          style={{ width: "100%", padding: 12, margin: "10px 0 20px" }}
        />

        {message && (
          <p style={{ color: "#8b579b", fontSize: 14 }}>
            {message}
          </p>
        )}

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
          {loading ? "신청 중..." : "관리자 가입 신청"}
        </button>

        <p style={{ textAlign: "center", marginTop: 20 }}>
          이미 계정이 있나요?{" "}
          <Link href="/admin/login">로그인</Link>
        </p>
      </form>
    </main>
  );
}
