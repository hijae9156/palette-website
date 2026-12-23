'use client';

import { useState } from 'react';

interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
}

const FEATURED_VIDEOS: VideoItem[] = [
  {
    id: '1',
    youtubeId: 'dQw4w9WgXcQ',
    title: '[팀 팔레트] 대표 커버 곡 #1 (YouTube ID를 교체해주세요)',
  },
  {
    id: '2',
    youtubeId: '9bZkp7q19f0',
    title: '[팀 팔레트] 우타이테 커버 보컬팀, 전 분야 팀원 모집 중! (상시 모집)',
  },
  {
    id: '3',
    youtubeId: 'kJQP7kiw5Fk',
    title: '[팀 팔레트] 단체 합창 프로젝트',
  },
  {
    id: '4',
    youtubeId: 'JGwWNGJdvx8',
    title: '[팀 팔레트] 듀엣 스페셜 커버',
  },
];

export default function VideoGrid() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="video-grid">
      {FEATURED_VIDEOS.map((video) => {
        const isPlaying = playingId === video.id;
        return (
          <article key={video.id} className={`video-card ${isPlaying ? 'playing' : ''}`}>
            <div className="video-thumb-wrap">
              {isPlaying ? (
                <iframe
                  className="video-iframe"
                  src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <img
                    className="video-thumb-img"
                    src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={video.title}
                  />
                  <button
                    type="button"
                    className="video-play-btn"
                    aria-label={`${video.title} 재생`}
                    onClick={() => setPlayingId(video.id)}
                  >
                    ▶
                  </button>
                </>
              )}
            </div>
            <div className="video-meta">
              <h3 className="video-title">{video.title}</h3>
            </div>
          </article>
        );
      })}
    </div>
  );
}
