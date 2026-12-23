import Header from './components/Header';
import VideoGrid from './components/VideoGrid';
import Footer from './components/Footer';

const TEAM_PARTS = [
  { label: '보컬', slug: 'vocal', color: 'var(--spot-pink)' },
  { label: '화음가이드', slug: 'harmony', color: 'var(--spot-purple)' },
  { label: '믹싱', slug: 'mixing', color: 'var(--spot-teal)' },
  { label: '일러스트', slug: 'illust', color: 'var(--spot-amber)' },
  { label: '영상', slug: 'video', color: 'var(--spot-video)' },
  { label: '디자인', slug: 'design', color: 'var(--spot-lime)' },
  { label: '개사', slug: 'lyrics', color: 'var(--spot-blue)' },
  { label: '작곡·편곡', slug: 'compose', color: 'var(--spot-gold)' },
];

const MARQUEE_IDS_ROW_1 = [
  'dQw4w9WgXcQ',
  '9bZkp7q19f0',
  'kJQP7kiw5Fk',
  'JGwWNGJdvx8',
  'RgKAFK5djSk',
  'OPf0YbXqDm0',
];

const MARQUEE_IDS_ROW_2 = [
  'OPf0YbXqDm0',
  'RgKAFK5djSk',
  'JGwWNGJdvx8',
  'kJQP7kiw5Fk',
  '9bZkp7q19f0',
  'dQw4w9WgXcQ',
];

const TOOLS_CARDS = [
  {
    title: '스케쥴러',
    desc: '일정 확인, 곡 진행 상황, 출석 체크는 여기서',
    color: 'var(--spot-video)',
    href: '#tools',
  },
  {
    title: '메신저',
    desc: '팀원들과의 대화, 채팅방은 여기서',
    color: 'var(--spot-teal)',
    href: '#tools',
  },
  {
    title: '회의록',
    desc: '팀 회의 안건과 내용을 기록하고 공유해요',
    color: 'var(--spot-blue)',
    href: '#tools',
  },
  {
    title: '데모 체험',
    desc: '팀 데이터를 건드리지 않고 스케쥴러를 미리 눌러봐요',
    color: 'var(--spot-purple)',
    href: '#tools',
  },
];

export default function HomePage() {
  return (
    <div className="page-enter">
      <Header />

      <main>
        {/* 1. Hero Section */}
        <section id="about" className="hero-section">
          <div className="hero-marquee-bg" aria-hidden="true">
            <div className="marquee-track normal">
              {[...MARQUEE_IDS_ROW_1, ...MARQUEE_IDS_ROW_1].map((ytId, idx) => (
                <img
                  key={`r1-${idx}`}
                  className="marquee-thumb"
                  src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`}
                  alt=""
                />
              ))}
            </div>
            <div className="marquee-track reverse">
              {[...MARQUEE_IDS_ROW_2, ...MARQUEE_IDS_ROW_2].map((ytId, idx) => (
                <img
                  key={`r2-${idx}`}
                  className="marquee-thumb"
                  src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`}
                  alt=""
                />
              ))}
            </div>
          </div>

          <div className="container">
            <div className="hero-content">
              <span className="eyebrow">MUSIC COVER TEAM</span>
              <h1 className="display hero-title">
                누군가의 목소리가,
                <br />
                누군가의 그림이,
                <br />
                <span className="highlight">하나의 무대</span>가 된다
              </h1>
              <p className="hero-subtitle">
                보컬부터 작곡, 일러스트, 영상까지 — 팀 팔레트는 각자의 파트를 모아 하나의 커버 무대를 만듭니다.
              </p>
              <div className="hero-ctas">
                <a href="#videos" className="pill pill-paper pill-lg">
                  대표 영상 보기
                </a>
                <a href="#portfolio" className="pill pill-outline pill-lg">
                  팀원 포트폴리오
                </a>
                <a href="#about" className="pill pill-outline pill-lg">
                  팀 소개
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Team Tools Section */}
        <section id="tools" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">TOOLS</span>
                <h2 className="display section-title">팀원이라면, 여기서 시작하세요</h2>
              </div>
            </div>

            <div className="tools-grid">
              {TOOLS_CARDS.map((tool) => (
                <a key={tool.title} href={tool.href} className="tool-card">
                  <span className="dot" style={{ background: tool.color }} />
                  <h3 className="tool-card-title">{tool.title}</h3>
                  <p className="tool-card-desc">{tool.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Latest Featured Videos Section */}
        <section id="videos" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">LATEST</span>
                <h2 className="display section-title">최근 대표 영상</h2>
              </div>
              <a href="#videos" className="section-more">
                전체 보기 →
              </a>
            </div>

            <VideoGrid />
          </div>
        </section>

        {/* 4. Team Parts / Portfolio Section */}
        <section id="portfolio" className="section section-soft">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">TEAM</span>
                <h2 className="display section-title">8개의 파트, 하나의 무대</h2>
              </div>
              <a href="#portfolio" className="section-more">
                팀원 포트폴리오 보기 →
              </a>
            </div>

            <div className="category-grid">
              {TEAM_PARTS.map((part) => (
                <a
                  key={part.slug}
                  id={`portfolio-${part.slug}`}
                  href={`#portfolio-${part.slug}`}
                  className="category-card"
                >
                  <span className="dot" style={{ background: part.color }} />
                  <span>{part.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Recruitment CTA Section */}
        <section id="apply" className="recruit-section">
          <div className="container">
            <h2 className="display recruit-title">함께 무대를 만들 사람을 찾고 있어요</h2>
            <p className="recruit-subtitle">
              보컬, 믹싱, 일러스트, 영상 — 어떤 파트든 팀 팔레트에 지원해보세요.
            </p>
            <a href="#apply" className="pill pill-coral pill-lg">
              팀 팔레트에 지원하기
            </a>
          </div>
        </section>
      </main>

      {/* 6. Footer */}
      <Footer />
    </div>
  );
}
