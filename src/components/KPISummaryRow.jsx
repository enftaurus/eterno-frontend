import React from 'react';
import { BookOpen, Code2, FolderGit2, Star } from 'lucide-react';

/**
 * KPISummaryRow
 * -------------
 * Renders 4 high-level summary cards on the Dashboard:
 * 1. Topics Solved
 * 2. Languages Used
 * 3. Total Repositories
 * 4. Total Stars Earned
 */
export default function KPISummaryRow({ topicsCount = 0, languages = [], reposCount = 0, starsCount = 0 }) {
  const topLangs = languages.slice(0, 3).map((l) => l.language).join(', ');

  return (
    <div className="kpi-summary-row" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      marginBottom: '28px'
    }}>
      {/* Topics Solved */}
      <div className="card kpi-card" style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div className="kpi-icon" style={{ background: 'rgba(234,179,8,0.12)', color: '#eab308', padding: '12px', borderRadius: '10px' }}>
          <BookOpen size={22} />
        </div>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>
            Topics Solved
          </span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '2px 0 0 0', color: 'var(--text-primary)' }}>
            {topicsCount}
          </h3>
        </div>
      </div>

      {/* Languages */}
      <div className="card kpi-card" style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div className="kpi-icon" style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e', padding: '12px', borderRadius: '10px' }}>
          <Code2 size={22} />
        </div>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>
            Languages
          </span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '2px 0 0 0', color: 'var(--text-primary)' }}>
            {languages.length} <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}>{topLangs ? `(${topLangs})` : ''}</span>
          </h3>
        </div>
      </div>

      {/* Repositories */}
      <div className="card kpi-card" style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div className="kpi-icon" style={{ background: 'rgba(59,130,246,0.12)', color: '#3b82f6', padding: '12px', borderRadius: '10px' }}>
          <FolderGit2 size={22} />
        </div>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>
            Repositories
          </span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '2px 0 0 0', color: 'var(--text-primary)' }}>
            {reposCount}
          </h3>
        </div>
      </div>

      {/* Stars Earned */}
      <div className="card kpi-card" style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div className="kpi-icon" style={{ background: 'rgba(167,139,250,0.12)', color: '#a78bfa', padding: '12px', borderRadius: '10px' }}>
          <Star size={22} />
        </div>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>
            Stars Earned
          </span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '2px 0 0 0', color: 'var(--text-primary)' }}>
            {starsCount}
          </h3>
        </div>
      </div>
    </div>
  );
}
