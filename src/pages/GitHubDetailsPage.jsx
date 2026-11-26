import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, RefreshCw, Star, GitFork, BookOpen, Code2, Users, Flame, GitCommit } from 'lucide-react';
import { api } from '../services/api';

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  Go: '#00ADD8',
  Rust: '#dea584',
  PHP: '#4F5D95',
  Ruby: '#701516',
};

export default function GitHubDetailsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState(null);

  const fetchDetails = async () => {
    try {
      const dash = await api.getDashboard();
      setData(dash.github || {});
    } catch (e) {
      setError(e.message || 'Failed to load GitHub details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  const handleSync = async () => {
    setSyncing(true);
    try {
      await api.syncPlatform('github');
      await fetchDetails();
    } catch (e) {
      setError(e.message || 'Resync failed');
    } finally {
      setSyncing(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <div className="spinner" />
      </div>
    );
  }

  const profile = data?.profile || {};
  const repos = data?.repositories || [];
  const languages = data?.languages || [];

  const totalBytes = languages.reduce((acc, l) => acc + (l.bytes_of_code || 0), 0);

  return (
    <div className="container animate-fade" style={{ padding: '30px 20px 80px 20px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Back Link */}
      <Link to="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '24px' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </Link>

      {/* Profile Banner */}
      <div className="card" style={{ padding: '28px', background: 'rgba(34,197,94,0.05)', borderColor: 'rgba(34,197,94,0.2)', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            {profile.avatar_url ? (
              <img src={profile.avatar_url} alt="Avatar" style={{ width: '72px', height: '72px', borderRadius: '50%', border: '2px solid #22c55e' }} />
            ) : (
              <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', fontWeight: 700, color: '#fff' }}>
                GH
              </div>
            )}
            <div>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
                GitHub Analytics
              </h1>
              {profile.bio && (
                <p style={{ color: 'var(--text-secondary)', margin: '6px 0 0 0', fontSize: '0.92rem', maxWidth: '500px' }}>
                  {profile.bio}
                </p>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className="btn btn-outline"
              onClick={handleSync}
              disabled={syncing}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem' }}
            >
              <RefreshCw size={14} className={syncing ? 'spin' : ''} />
              {syncing ? 'Syncing...' : 'Resync GitHub'}
            </button>
          </div>
        </div>

        {/* Stats Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '16px', marginTop: '28px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Followers</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#22c55e', marginTop: '2px' }}>{profile.followers ?? '—'}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Repositories</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#22c55e', marginTop: '2px' }}>{profile.public_repositories ?? '—'}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Total Commits</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#22c55e', marginTop: '2px' }}>{profile.total_commits ?? '—'}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Stars Earned</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#22c55e', marginTop: '2px' }}>{profile.total_stars ?? '—'}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Commit Streak</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#22c55e', marginTop: '2px' }}>{profile.contribution_streak != null ? `${profile.contribution_streak}d` : '—'}</div>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom: '24px' }}>{error}</div>}

      {/* Languages Distribution */}
      {languages.length > 0 && (
        <section className="card" style={{ padding: '24px', marginBottom: '32px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code2 size={18} style={{ color: '#22c55e' }} /> Language Distribution
          </h3>

          {/* Stacked bar */}
          <div style={{ display: 'flex', height: '12px', borderRadius: '6px', overflow: 'hidden', marginBottom: '20px', background: 'rgba(255,255,255,0.06)' }}>
            {languages.map((l) => {
              const pct = totalBytes > 0 ? ((l.bytes_of_code / totalBytes) * 100).toFixed(1) : 0;
              const color = LANG_COLORS[l.language] || '#a78bfa';
              return (
                <div
                  key={l.language}
                  title={`${l.language}: ${pct}%`}
                  style={{ width: `${pct}%`, background: color }}
                />
              );
            })}
          </div>

          {/* Language Pills Legend */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            {languages.map((l) => {
              const pct = totalBytes > 0 ? ((l.bytes_of_code / totalBytes) * 100).toFixed(1) : 0;
              const color = LANG_COLORS[l.language] || '#a78bfa';
              return (
                <div key={l.language} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: color }} />
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{l.language}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{pct}%</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Top Repositories Grid */}
      <section>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={18} style={{ color: '#22c55e' }} /> Top Repositories ({repos.length})
        </h3>

        {repos.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No repository records found.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '18px' }}>
            {repos.map((r) => (
              <div key={r.repository_name} className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                      {r.repository_name}
                    </h4>
                    {r.repository_url && (
                      <a href={r.repository_url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  {r.description && (
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '0 0 14px 0', lineHeight: 1.4 }}>
                      {r.description}
                    </p>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.78rem', color: 'var(--text-muted)', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  {r.language && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: LANG_COLORS[r.language] || '#a78bfa' }} />
                      {r.language}
                    </span>
                  )}
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={12} /> {r.stars || 0}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <GitFork size={12} /> {r.forks || 0}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#22c55e', fontWeight: 600 }}>
                    <GitCommit size={12} /> {r.commit_count || 0} commits
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
