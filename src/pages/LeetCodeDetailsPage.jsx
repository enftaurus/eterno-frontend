import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Trophy, Target, Award, CheckCircle2, BookOpen } from 'lucide-react';
import { api } from '../services/api';

export default function LeetCodeDetailsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState(null);

  const fetchDetails = async () => {
    try {
      const dash = await api.getDashboard();
      setData(dash.leetcode || {});
    } catch (e) {
      setError(e.message || 'Failed to load LeetCode details');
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
      await api.syncPlatform('leetcode');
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
  const topics = data?.topics || [];

  const easy = profile.easy_solved || 0;
  const medium = profile.medium_solved || 0;
  const hard = profile.hard_solved || 0;
  const total = profile.total_solved || (easy + medium + hard) || 1;

  return (
    <div className="container animate-fade" style={{ padding: '30px 20px 80px 20px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Back Link */}
      <Link to="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '24px' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </Link>

      {/* Banner */}
      <div className="card" style={{ padding: '28px', background: 'rgba(234,179,8,0.05)', borderColor: 'rgba(234,179,8,0.2)', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
              LeetCode Analytics
            </h1>
            <p style={{ color: 'var(--text-secondary)', margin: '6px 0 0 0', fontSize: '0.92rem' }}>
              Track problem solving progress by difficulty and topic tag.
            </p>
          </div>

          <button
            className="btn btn-outline"
            onClick={handleSync}
            disabled={syncing}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem' }}
          >
            <RefreshCw size={14} className={syncing ? 'spin' : ''} />
            {syncing ? 'Syncing...' : 'Resync LeetCode'}
          </button>
        </div>

        {/* Stats Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', marginTop: '28px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Total Solved</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#eab308', marginTop: '2px' }}>{profile.total_solved ?? '—'}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Contest Rating</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#eab308', marginTop: '2px' }}>{profile.contest_rating ? Math.round(profile.contest_rating) : '—'}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Global Rank</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#eab308', marginTop: '2px' }}>{profile.ranking ? `#${profile.ranking.toLocaleString()}` : '—'}</div>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom: '24px' }}>{error}</div>}

      {/* Difficulty Breakdown */}
      <section className="card" style={{ padding: '24px', marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Target size={18} style={{ color: '#eab308' }} /> Solved by Difficulty
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          {/* Easy */}
          <div style={{ padding: '16px', background: 'rgba(34,197,94,0.06)', borderRadius: '10px', border: '1px solid rgba(34,197,94,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontWeight: 600, color: '#22c55e' }}>Easy</span>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{easy}</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${Math.min(100, (easy / total) * 100)}%`, height: '100%', background: '#22c55e' }} />
            </div>
          </div>

          {/* Medium */}
          <div style={{ padding: '16px', background: 'rgba(234,179,8,0.06)', borderRadius: '10px', border: '1px solid rgba(234,179,8,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontWeight: 600, color: '#eab308' }}>Medium</span>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{medium}</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${Math.min(100, (medium / total) * 100)}%`, height: '100%', background: '#eab308' }} />
            </div>
          </div>

          {/* Hard */}
          <div style={{ padding: '16px', background: 'rgba(239,68,68,0.06)', borderRadius: '10px', border: '1px solid rgba(239,68,68,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontWeight: 600, color: '#ef4444' }}>Hard</span>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{hard}</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${Math.min(100, (hard / total) * 100)}%`, height: '100%', background: '#ef4444' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Topic-wise Solved Grid */}
      <section>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={18} style={{ color: '#eab308' }} /> Topic-wise Solved ({topics.length})
        </h3>

        {topics.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No topic details available.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '14px' }}>
            {topics.map((t, idx) => (
              <div key={t.topic || t.topic_name || idx} className="card" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{t.topic || t.topic_name}</span>
                <span style={{ background: 'rgba(234,179,8,0.15)', color: '#eab308', padding: '4px 10px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 700 }}>
                  {t.solved_count} solved
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
