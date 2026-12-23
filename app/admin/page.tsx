
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

type AdminRequest = {
  id: string;
  email: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};

export default function AdminPage() {
  const router = useRouter();

  const [requests, setRequests] = useState<AdminRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [processingId, setProcessingId] = useState("");

  async function loadRequests() {
    setLoading(true);
    setMessage("");

    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session) {
      router.replace("/admin/login");
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", session.user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      setMessage("관리자 권한이 없습니다.");
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("admin_requests")
      .select("id, email, status, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("신청 목록을 불러오지 못했습니다: " + error.message);
    } else {
      setRequests(data ?? []);
    }

    setLoading(false);
  }

  async function handleApproval(
    requestId: string,
    action: "approve" | "reject"
  ) {
    const confirmed = window.confirm(
      action === "approve"
        ? "이 신청자를 관리자로 승인할까요?"
        : "이 신청을 거절할까요?"
    );

    if (!confirmed) return;

    setProcessingId(requestId);
    setMessage("");

    const functionName =
      action === "approve"
        ? "approve_admin_request"
        : "reject_admin_request";

    const { error } = await supabase.rpc(functionName, {
      request_id: requestId,
    });

    if (error) {
      setMessage("처리에 실패했습니다: " + error.message);
    } else {
      setMessage(
        action === "approve"
          ? "관리자 승인이 완료되었습니다."
          : "가입 신청을 거절했습니다."
      );

      await loadRequests();
    }

    setProcessingId("");
  }

  useEffect(() => {
    loadRequests();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  const pendingRequests = requests.filter(
    (request) => request.status === "pending"
  );

  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "50px auto",
        padding: "24px",
        fontFamily: "sans-serif",
      }}
    >
      <h1>PALETTE 관리자 대시보드</h1>

      <button onClick={handleLogout}>
        로그아웃
      </button>

      <hr style={{ margin: "30px 0" }} />

      <h2>관리자 가입 신청 관리</h2>

      {message && (
        <p style={{ padding: "12px", background: "#f5f0ff" }}>
          {message}
        </p>
      )}

      {loading ? (
        <p>신청 목록을 불러오는 중...</p>
      ) : (
        <>
          <p>
            승인 대기: {pendingRequests.length}건
          </p>

          {requests.length === 0 ? (
            <p>아직 가입 신청이 없습니다.</p>
          ) : (
            requests.map((request) => (
              <section
                key={request.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  padding: "18px",
                  marginBottom: "15px",
                }}
              >
                <p>
                  <strong>이메일:</strong> {request.email}
                </p>

                <p>
                  <strong>신청일:</strong>{" "}
                  {new Date(request.created_at).toLocaleString("ko-KR")}
                </p>

                <p>
                  <strong>상태:</strong>{" "}
                  {request.status === "pending"
                    ? "승인 대기"
                    : request.status === "approved"
                    ? "승인 완료"
                    : "거절"}
                </p>

                {request.status === "pending" && (
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      marginTop: "15px",
                    }}
                  >
                    <button
                      disabled={processingId === request.id}
                      onClick={() =>
                        handleApproval(request.id, "approve")
                      }
                    >
                      승인
                    </button>

                    <button
                      disabled={processingId === request.id}
                      onClick={() =>
                        handleApproval(request.id, "reject")
                      }
                    >
                      거절
                    </button>
                  </div>
                )}
              </section>
            ))
          )}
        </>
      )}
    </main>
  );
}
