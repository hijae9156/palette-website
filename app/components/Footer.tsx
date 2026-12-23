'use client';

import { useState } from 'react';

export default function Footer() {
  const [showCredits, setShowCredits] = useState(false);

  return (
    <>
      <footer id="footer" className="site-footer">
        <div className="container">
          <div className="footer-socials">
            <a href="#x" className="footer-social-link" aria-label="X (Twitter)">
              X
            </a>
            <a href="#instagram" className="footer-social-link" aria-label="Instagram">
              Instagram
            </a>
            <a href="#youtube" className="footer-social-link" aria-label="YouTube">
              YouTube
            </a>
          </div>

          <p className="footer-copy">© 2026 TEAM PALETTE. All Rights Reserved.</p>

          <div className="footer-links">
            <a href="#contact">문의하기</a>
            <span>·</span>
            <a href="#updates">업데이트 내역</a>
            <span>·</span>
            <a href="#privacy">개인정보처리방침</a>
            <span>·</span>
            <a href="#terms">이용약관</a>
            <span>·</span>
            <a href="#overview">서비스 한눈에 보기</a>
            <span>·</span>
            <button
              type="button"
              onClick={() => setShowCredits(true)}
              aria-label="만든 사람들 보기"
              title="만든 사람들 보기"
            >
              ⓘ
            </button>
          </div>
        </div>
      </footer>

      {showCredits && (
        <div className="modal-backdrop" onClick={() => setShowCredits(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">만든 사람들</h3>
            <ul className="modal-list">
              <li>
                기획·제작 <strong>팀 팔레트</strong>
              </li>
              <li>
                디자인 <strong>PALETTE Design</strong>
              </li>
              <li>
                웹 개발 <strong>PALETTE Dev</strong>
              </li>
            </ul>
            <button
              type="button"
              className="pill pill-coral"
              onClick={() => setShowCredits(false)}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </>
  );
}
