import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Trophy, Award, BarChart2, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

export default function CodeforcesDetailsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState(null);

  const fetchDetails = async () => {
    try {
      const dash = await api.getDashboard();
      setData(dash.codeforces || {});
    } catch (e) {
      setError(e.message || 'Failed to load Codeforces details');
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
      await api.syncPlatform('codeforces');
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

  return (
    <div className="container animate-fade" style={{ padding: '30px 20px 80px 20px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Back Link */}
      <Link to="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '24px' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </Link>

      {/* Banner */}
      <div className="card" style={{ padding: '28px', background: 'rgba(59,130,246,0.05)', borderColor: 'rgba(59,130,246,0.2)', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
              Codeforces Analytics
            </h1>
            <p style={{ color: 'var(--text-secondary)', margin: '6px 0 0 0', fontSize: '0.92rem' }}>
              Competitive programming rating, rank progression, and contest history.
            </p>
          </div>

          <button
            className="btn btn-outline"
            onClick={handleSync}
            disabled={syncing}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem' }}
          >
            <RefreshCw size={14} className={syncing ? 'spin' : ''} />
            {syncing ? 'Syncing...' : 'Resync Codeforces'}
          </button>
        </div>

        {/* Stats Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', marginTop: '28px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Current Rating</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#3b82f6', marginTop: '2px' }}>{profile.current_rating ?? '—'}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Max Rating</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#3b82f6', marginTop: '2px' }}>{profile.max_rating ?? '—'}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Current Rank</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#3b82f6', marginTop: '2px', textTransform: 'capitalize' }}>{profile.current_rank ?? '—'}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Contests Attended</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#3b82f6', marginTop: '2px' }}>{profile.contests_attended ?? '—'}</div>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom: '24px' }}>{error}</div>}

      {/* Summary Card */}
      <section className="card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Trophy size={18} style={{ color: '#3b82f6' }} /> Competitive Standing
        </h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
          Your highest achieved rating on Codeforces is <strong style={{ color: '#3b82f6' }}>{profile.max_rating || '—'}</strong> ({profile.max_rank || profile.current_rank || 'Unranked'}). You have participated in <strong style={{ color: '#3b82f6' }}>{profile.contests_attended || 0}</strong> official rated contests.
        </p>
      </section>
    </div>
  );
}
