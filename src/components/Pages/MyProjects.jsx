import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Clock, CheckCircle, XCircle, RefreshCw, Trash2, ChevronRight } from 'lucide-react';

const mockProjects = [
  {
    id: 1,
    title: 'Space Moderation Bot',
    type: 'bot',
    description: 'A fully functional space-themed moderation bot for large communities.',
    status: 'Approved',
    actionBy: 'Synth (Admin)',
    date: '2026-08-10',
    link: '123456789012345678',
  },
  {
    id: 2,
    title: 'Dev Portfolio Website',
    type: 'web',
    description: 'Personal portfolio website showcasing web development projects.',
    status: 'Denied',
    actionBy: 'Mert (Admin)',
    date: '2026-08-09',
    link: 'https://devportfolio.xyz',
  },
  {
    id: 3,
    title: 'Ticket System Bot',
    type: 'bot',
    description: 'Advanced Discord ticket system bot with category management.',
    status: 'Revision Requested',
    actionBy: 'Lexus (Mod)',
    date: '2026-08-08',
    link: '987654321098765432',
  },
  {
    id: 4,
    title: 'Landing Page Clone',
    type: 'web',
    description: 'A pixel-perfect landing page clone for a SaaS product.',
    status: 'Deleted',
    actionBy: 'Synth (Admin)',
    date: '2026-08-07',
    link: 'https://landingclone.xyz',
  },
  {
    id: 5,
    title: 'Music Bot v2',
    type: 'bot',
    description: 'High quality music bot with playlist and queue management.',
    status: 'Under Review',
    actionBy: null,
    date: '2026-08-10',
    link: '112233445566778899',
  },
];

const statusConfig = {
  Approved:          { icon: <CheckCircle size={16}/>,  color: 'var(--status-approved)', bg: 'rgba(0,255,163,0.08)',  label: 'Approved by'   },
  Denied:            { icon: <XCircle size={16}/>,      color: '#ff4757',                bg: 'rgba(255,71,87,0.08)', label: 'Denied by'     },
  'Revision Requested': { icon: <RefreshCw size={16}/>, color: 'var(--accent-orange)',   bg: 'rgba(255,123,0,0.08)', label: 'Requested by'  },
  Deleted:           { icon: <Trash2 size={16}/>,       color: '#ff6b6b',               bg: 'rgba(128,0,0,0.12)',   label: 'Deleted by'    },
  'Under Review':    { icon: <Clock size={16}/>,        color: 'var(--status-review)',   bg: 'rgba(255,200,0,0.06)', label: null            },
};

const MyProjects = () => {
  const navigate = useNavigate();

  return (
    <div className="main-panel">
      <div className="panel-header">
        <h2>MY PROJECTS</h2>
        <p className="subtitle">VIEW AND MANAGE YOUR SUBMISSIONS</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
        {mockProjects.map((project) => {
          const cfg = statusConfig[project.status];
          return (
            <div
              key={project.id}
              onClick={() => navigate(`/pro-detail/${project.id}`, { state: { project } })}
              style={{
                padding: '1.25rem 1.5rem',
                background: cfg.bg,
                border: `1px solid ${cfg.color}`,
                borderRadius: 'var(--border-radius-md)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'transform 0.15s, box-shadow 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(4px)'; e.currentTarget.style.boxShadow = `0 0 16px ${cfg.color}33`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              {/* Type badge */}
              <div style={{
                padding: '0.3rem 0.6rem',
                borderRadius: '6px',
                background: 'var(--bg-dark)',
                color: project.type === 'bot' ? 'var(--accent-cyan)' : 'var(--accent-purple)',
                fontSize: '0.7rem',
                fontWeight: '700',
                whiteSpace: 'nowrap',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                {project.type === 'bot' ? '🤖 BOT' : '🌐 WEB'}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontWeight: '700', color: 'var(--text-main)', fontSize: '0.95rem' }}>{project.title}</p>
                <p style={{ margin: '0.2rem 0 0', color: 'var(--text-muted)', fontSize: '0.8rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {project.description}
                </p>
              </div>

              {/* Status */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem', whiteSpace: 'nowrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: cfg.color, fontSize: '0.8rem', fontWeight: '700' }}>
                  {cfg.icon} {project.status.toUpperCase()}
                </span>
                {cfg.label && project.actionBy && (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                    {cfg.label}: <strong style={{ color: cfg.color }}>{project.actionBy}</strong>
                  </span>
                )}
                <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{project.date}</span>
              </div>

              <ChevronRight size={18} color="var(--text-muted)" />
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button className="submit-btn glass" onClick={() => navigate('/')} style={{ border: '1px solid var(--border-color)' }}>
          + SUBMIT NEW PROJECT
        </button>
      </div>
    </div>
  );
};

export default MyProjects;
