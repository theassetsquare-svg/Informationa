'use client';

import { useState, useMemo } from 'react';
import { getAllVenues, CAT_SLUG_TO_LABEL } from '../lib/venues';
import type { Venue } from '../lib/venues';
import VsBattle from './VsBattle';

interface MatchUp {
  title: string;
  a: Venue;
  b: Venue;
}

function getDayHash(): number {
  const now = new Date();
  return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
}

function generateMatchups(venues: Venue[]): MatchUp[] {
  const day = getDayHash();
  const matchups: MatchUp[] = [];

  const pairings = [
    { catA: 'club', catB: 'lounge', label: '클럽 대 라운지' },
    { catA: 'night', catB: 'hoppa', label: '나이트 대 호빠' },
    { catA: 'room', catB: 'yojeong', label: '룸 대 요정' },
  ];

  pairings.forEach((pair, idx) => {
    const venuesA = venues.filter(v => v.cat_slug === pair.catA);
    const venuesB = venues.filter(v => v.cat_slug === pair.catB);
    if (venuesA.length > 0 && venuesB.length > 0) {
      const a = venuesA[(day + idx * 7) % venuesA.length];
      const b = venuesB[(day + idx * 13) % venuesB.length];
      matchups.push({ title: pair.label, a, b });
    }
  });

  return matchups;
}

export default function VsPageClient() {
  const allVenues = useMemo(() => getAllVenues(), []);
  const matchups = useMemo(() => generateMatchups(allVenues), [allVenues]);
  const [votedMap, setVotedMap] = useState<Record<number, number>>({});
  const vote = (matchIdx: number, side: number) => {
    if (votedMap[matchIdx] !== undefined) return;
    setVotedMap(prev => ({ ...prev, [matchIdx]: side }));
  };

  return (
    <>
      {/* 메인 VS (VsBattle 컴포넌트) */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: '20px', padding: '2rem 1.5rem', marginBottom: '2rem',
      }}>
        <VsBattle venues={allVenues} />
      </div>

      {/* 추가 매치업 */}
      {matchups.map((m, idx) => {
        const voted = votedMap[idx];
        return (
          <div key={idx} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '16px', padding: '1.5rem', marginBottom: '1.25rem',
          }}>
            <h3 style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--purple)', marginBottom: '1rem' }}>
              {m.title}
            </h3>
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr auto 1fr',
              gap: '0.75rem', alignItems: 'center',
            }}>
              <button
                onClick={() => vote(idx, 0)}
                style={{
                  padding: '1.25rem 0.75rem',
                  background: voted === 0 ? 'var(--purple)' : 'var(--bg-alt)',
                  color: voted === 0 ? '#FFF' : 'var(--text)',
                  border: voted === 0 ? '2px solid var(--purple)' : '2px solid var(--border)',
                  borderRadius: '12px',
                  cursor: voted !== undefined ? 'default' : 'pointer',
                  fontFamily: 'var(--font-sans)', transition: 'all 0.2s',
                }}
              >
                <span style={{ display: 'block', fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>{m.a.name}</span>
                <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{m.a.region} · {CAT_SLUG_TO_LABEL[m.a.cat_slug]}</span>
              </button>

              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--purple)' }}>VS</span>

              <button
                onClick={() => vote(idx, 1)}
                style={{
                  padding: '1.25rem 0.75rem',
                  background: voted === 1 ? 'var(--purple)' : 'var(--bg-alt)',
                  color: voted === 1 ? '#FFF' : 'var(--text)',
                  border: voted === 1 ? '2px solid var(--purple)' : '2px solid var(--border)',
                  borderRadius: '12px',
                  cursor: voted !== undefined ? 'default' : 'pointer',
                  fontFamily: 'var(--font-sans)', transition: 'all 0.2s',
                }}
              >
                <span style={{ display: 'block', fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>{m.b.name}</span>
                <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{m.b.region} · {CAT_SLUG_TO_LABEL[m.b.cat_slug]}</span>
              </button>
            </div>
            {voted !== undefined && (
              <p style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                고른 곳이 표시됐다.
              </p>
            )}
          </div>
        );
      })}
    </>
  );
}
