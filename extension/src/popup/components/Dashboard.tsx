import React, { useState, useEffect } from 'react';
import { apiClient } from '../../utils/api';

interface Activity {
  id: string;
  type: string;
  url: string;
  title?: string;
  createdAt: string;
}

interface ActivityStats {
  totalEvents: number;
  eventsToday: number;
  eventsThisWeek: number;
  topSites: Array<{ domain: string; count: number }>;
  activityByType: Array<{ type: string; count: number }>;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<ActivityStats | null>(null);
  const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Load stats
      const result = await chrome.storage.local.get(['userId']);
      if (result.userId) {
        const statsData = await fetch(
          `http://localhost:3000/api/activity/stats?userId=${result.userId}`
        ).then((r) => r.json());
        setStats(statsData);

        // Load recent activities
        const activities = await apiClient.getActivity(10);
        setRecentActivities(activities);

        // Load AI summary
        const summaryText = await apiClient.getSummary();
        setSummary(summaryText);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-4">Activity Dashboard</h2>

      {/* Stats Grid */}
      {stats && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-dark-200 rounded-lg p-3 border border-dark-300">
              <p className="text-xs text-gray-400">Total Events</p>
              <p className="text-2xl font-bold text-accent-100">{stats.totalEvents}</p>
            </div>
            <div className="bg-dark-200 rounded-lg p-3 border border-dark-300">
              <p className="text-xs text-gray-400">Today</p>
              <p className="text-2xl font-bold text-accent-100">{stats.eventsToday}</p>
            </div>
            <div className="bg-dark-200 rounded-lg p-3 border border-dark-300">
              <p className="text-xs text-gray-400">This Week</p>
              <p className="text-2xl font-bold text-accent-100">{stats.eventsThisWeek}</p>
            </div>
            <div className="bg-dark-200 rounded-lg p-3 border border-dark-300">
              <p className="text-xs text-gray-400">Top Sites</p>
              <p className="text-2xl font-bold text-accent-100">{stats.topSites.length}</p>
            </div>
          </div>

          {/* Top Sites */}
          <div className="bg-dark-200 rounded-lg p-4 border border-dark-300">
            <h3 className="text-sm font-semibold mb-3">Most Visited Sites</h3>
            <div className="space-y-2">
              {stats.topSites.slice(0, 5).map((site, index) => (
                <div key={site.domain} className="flex items-center justify-between text-sm">
                  <span className="text-gray-300 truncate flex-1">
                    {index + 1}. {site.domain}
                  </span>
                  <span className="text-accent-100 font-medium ml-2">
                    {site.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Types */}
          <div className="bg-dark-200 rounded-lg p-4 border border-dark-300">
            <h3 className="text-sm font-semibold mb-3">Activity Breakdown</h3>
            <div className="space-y-2">
              {stats.activityByType.map((activity) => (
                <div key={activity.type} className="flex items-center justify-between text-sm">
                  <span className="text-gray-300 capitalize">{activity.type}</span>
                  <span className="text-accent-100 font-medium">{activity.count}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* AI Summary */}
      {summary && (
        <div className="bg-dark-200 rounded-lg p-4 border border-dark-300">
          <h3 className="text-sm font-semibold mb-3 flex items-center">
            <span className="mr-2">🤖</span>
            AI Summary
          </h3>
          <p className="text-xs text-gray-300 leading-relaxed whitespace-pre-wrap">
            {summary}
          </p>
        </div>
      )}

      {/* Recent Activities */}
      <div className="bg-dark-200 rounded-lg p-4 border border-dark-300">
        <h3 className="text-sm font-semibold mb-3">Recent Activity</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="text-xs">
              <div className="flex items-center justify-between">
                <span className="text-accent-100 capitalize">{activity.type}</span>
                <span className="text-gray-500">
                  {new Date(activity.createdAt).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-gray-400 truncate">{activity.title || activity.url}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={loadDashboardData}
        className="w-full px-4 py-2 bg-accent-100 hover:bg-accent-200 rounded font-medium transition-colors"
      >
        Refresh Data
      </button>
    </div>
  );
};

export default Dashboard;
