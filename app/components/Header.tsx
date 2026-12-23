'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const TEAM_TOOLS = [
  { label: '스케쥴러', href: '#tools', color: 'var(--spot-video)' },
  { label: '메신저', href: '#tools', color: 'var(--spot-teal)' },
  { label: '회의록', href: '#tools', color: 'var(--spot-blue)' },
  { label: '데모 체험', href: '#tools', color: 'var(--spot-purple)' },
];

export const TEAM_PARTS = [
  { label: '보컬', slug: 'vocal', color: 'var(--spot-pink)' },
  { label: '화음가이드', slug: 'harmony', color: 'var(--spot-purple)' },
  { label: '믹싱', slug: 'mixing', color: 'var(--spot-teal)' },
  { label: '일러스트', slug: 'illust', color: 'var(--spot-amber)' },
  { label: '영상', slug: 'video', color: 'var(--spot-video)' },
  { label: '디자인', slug: 'design', color: 'var(--spot-lime)' },
  { label: '개사', slug: 'lyrics', color: 'var(--spot-blue)' },
  { label: '작곡·편곡', slug: 'compose', color: 'var(--spot-gold)' },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState<'tools' | 'portfolio' | null>(null);
  const [lang, setLang] = useState<'KO' | 'EN'>('KO');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="nav-header" ref={headerRef}>
      <div className="nav-header-inner">
        <div className="nav-top-row">
          <Link href="/" className="brand-wordmark">
            팀 팔레트
          </Link>
          <button
            type="button"
            className="pill pill-outline"
            onClick={() => setLang(lang === 'KO' ? 'EN' : 'KO')}
            title="View in English"
          >
            {lang === 'KO' ? 'EN' : 'KO'}
          </button>
          <Link href="/admin" className="pill pill-coral">
            관리자
          </Link>
          <Link href="/admin/login" className="pill pill-outline">
            로그인
          </Link>
        </div>

        <nav className="nav-links-row" aria-label="주 메뉴">
          <Link href="/" className="nav-link active">
            홈
          </Link>
          <a href="#about" className="nav-link">
            팀 소개
          </a>
          <a href="#videos" className="nav-link">
            대표 영상
          </a>

          <div className="nav-dropdown-wrap" data-open={openMenu === 'tools'}>
            <button
              type="button"
              className="nav-link"
              onClick={() => setOpenMenu(openMenu === 'tools' ? null : 'tools')}
            >
              팀 도구 <span className="nav-chevron">▾</span>
            </button>
            {openMenu === 'tools' && (
              <div className="nav-dropdown-menu">
                {TEAM_TOOLS.map((tool) => (
                  <a
                    key={tool.label}
                    href={tool.href}
                    className="nav-dropdown-item"
                    onClick={() => setOpenMenu(null)}
                  >
                    <span className="dot" style={{ background: tool.color }} />
                    {tool.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="nav-dropdown-wrap" data-open={openMenu === 'portfolio'}>
            <button
              type="button"
              className="nav-link"
              onClick={() => setOpenMenu(openMenu === 'portfolio' ? null : 'portfolio')}
            >
              팀원 포트폴리오 <span className="nav-chevron">▾</span>
            </button>
            {openMenu === 'portfolio' && (
              <div className="nav-dropdown-menu">
                <a
                  href="#portfolio"
                  className="nav-dropdown-item"
                  onClick={() => setOpenMenu(null)}
                >
                  전체 보기
                </a>
                <div className="nav-dropdown-divider" />
                {TEAM_PARTS.map((part) => (
                  <a
                    key={part.slug}
                    href={`#portfolio-${part.slug}`}
                    className="nav-dropdown-item"
                    onClick={() => setOpenMenu(null)}
                  >
                    <span className="dot" style={{ background: part.color }} />
                    {part.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#apply" className="nav-link">
            지원하기
          </a>
          <a href="#apply" className="nav-link">
            게스트 지원
          </a>
          <a href="#footer" className="nav-link">
            문의하기
          </a>
        </nav>
      </div>
    </header>
  );
}
