import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Activity, Users, Settings } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Active Projects', value: '12', icon: Activity, color: '#3b82f6' },
    { label: 'Team Members', value: '48', icon: Users, color: '#10b981' },
    { label: 'System Health', value: '99%', icon: Settings, color: '#8b5cf6' },
  ];

  return (
    <div className="page-container animate-fade-in">
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <LayoutDashboard size={32} style={{ color: 'var(--primary)' }} />
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back, {user?.name || 'User'}! Here's what's happening today.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ 
              backgroundColor: `${stat.color}20`, 
              color: stat.color, 
              padding: '1rem', 
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <stat.icon size={24} />
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.25rem' }}>
                {stat.label}
              </p>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                {stat.value}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Recent Activity</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[1, 2, 3].map((item) => (
            <div key={item} style={{ 
              padding: '1rem', 
              backgroundColor: 'rgba(255,255,255,0.02)', 
              borderRadius: '8px',
              border: '1px solid var(--border)'
            }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>2 hours ago</p>
              <p style={{ marginTop: '0.25rem' }}>User logged into the system from a new device.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
