"use client";
import { useState, useEffect } from 'react';
import { FaEye, FaRobot, FaSearch, FaShieldAlt, FaChartLine } from 'react-icons/fa';

interface MonitoringStats {
  botStats: {
    total: number;
    bots: number;
    searchEngines: number;
    scrapers: number;
    last1h: {
      total: number;
      bots: number;
    };
  };
  topBots: [string, number][];
  topIPs: [string, number][];
  recentActivity: Array<{
    timestamp: number;
    ip: string;
    userAgent: string;
    isBot: boolean;
    botType?: string;
    confidence: number;
    endpoint: string;
    method: string;
  }>;
}

export default function MonitoringDashboard() {
  const [stats, setStats] = useState<MonitoringStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/monitor');
      const data = await response.json();
      
      if (data.success) {
        setStats(data.data);
        setError(null);
      } else {
        setError('Failed to fetch monitoring data');
      }
    } catch (err) {
      setError('Error fetching monitoring data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 bg-white rounded-lg shadow">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!stats) return null;

  const botPercentage = stats.botStats.total > 0 
    ? Math.round((stats.botStats.bots / stats.botStats.total) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <FaEye className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Requests (24h)</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.botStats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <FaRobot className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Bot Traffic</p>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.botStats.bots} ({botPercentage}%)
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <FaSearch className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Search Engines</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.botStats.searchEngines}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <FaShieldAlt className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Scrapers Blocked</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.botStats.scrapers}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Bots */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Top Bot Types (24h)</h3>
        <div className="space-y-2">
          {stats.topBots.map(([botType, count], index) => (
            <div key={botType} className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{botType}</span>
              <span className="text-sm font-medium text-gray-900">{count} requests</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top IPs */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Top IP Addresses (24h)</h3>
        <div className="space-y-2">
          {stats.topIPs.map(([ip, count], index) => (
            <div key={ip} className="flex items-center justify-between">
              <span className="text-sm text-gray-600 font-mono">{ip}</span>
              <span className="text-sm font-medium text-gray-900">{count} requests</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  IP
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Endpoint
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Confidence
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {stats.recentActivity.map((activity, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(activity.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">
                    {activity.ip}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      activity.isBot 
                        ? 'bg-orange-100 text-orange-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {activity.isBot ? (activity.botType || 'Bot') : 'Human'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {activity.endpoint}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {Math.round(activity.confidence * 100)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
