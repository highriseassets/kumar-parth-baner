"use client"

import React, { useState, useEffect } from 'react';
import { Shield, Ban, CheckCircle, AlertTriangle } from 'lucide-react';

interface BlockedIP {
  blocked_ips: string[];
  total_count: number;
  last_updated: string | null;
}

export default function AdminPage() {
  const [blockedIPs, setBlockedIPs] = useState<BlockedIP>({ blocked_ips: [], total_count: 0, last_updated: null });
  const [newIP, setNewIP] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchBlockedIPs();
  }, []);

  const fetchBlockedIPs = async () => {
    try {
      const response = await fetch('/api/block-ip');
      const data = await response.json();
      setBlockedIPs(data);
    } catch (error) {
      console.error('Failed to fetch blocked IPs:', error);
    }
  };

  const blockIP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIP.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/block-ip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ip: newIP.trim(),
          reason: reason.trim() || 'Manual block'
        }),
      });

      const result = await response.json();
      setMessage(result.message);
      
      if (result.success) {
        setNewIP('');
        setReason('');
        fetchBlockedIPs(); // Refresh the list
      }
    } catch (error) {
      setMessage('Failed to block IP');
      console.error('Error blocking IP:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="h-8 w-8 text-orange-400" />
          <h1 className="text-3xl font-bold">IP Block Management</h1>
        </div>

        {/* Block New IP Form */}
        <div className="bg-gray-800/50 rounded-lg border border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Ban className="h-5 w-5 text-red-400" />
            Block New IP Address
          </h2>
          
          <form onSubmit={blockIP} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                IP Address
              </label>
              <input
                type="text"
                value={newIP}
                onChange={(e) => setNewIP(e.target.value)}
                placeholder="e.g., 192.168.1.1"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Reason (Optional)
              </label>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g., Fake lead, Spam, etc."
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 rounded-md font-medium transition-colors"
            >
              {loading ? 'Blocking...' : 'Block IP'}
            </button>
          </form>

          {message && (
            <div className={`mt-4 p-3 rounded-md flex items-center gap-2 ${
              message.includes('blocked') || message.includes('already') 
                ? 'bg-green-900/50 text-green-300' 
                : 'bg-red-900/50 text-red-300'
            }`}>
              {message.includes('blocked') || message.includes('already') ? (
                <CheckCircle className="h-4 w-4" />
              ) : (
                <AlertTriangle className="h-4 w-4" />
              )}
              {message}
            </div>
          )}
        </div>

        {/* Blocked IPs List */}
        <div className="bg-gray-800/50 rounded-lg border border-gray-700 p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Shield className="h-5 w-5 text-orange-400" />
            Currently Blocked IPs ({blockedIPs.total_count})
          </h2>
          
          {blockedIPs.last_updated && (
            <p className="text-sm text-gray-400 mb-4">
              Last updated: {new Date(blockedIPs.last_updated).toLocaleString()}
            </p>
          )}

          {blockedIPs.blocked_ips.length === 0 ? (
            <p className="text-gray-400">No IPs are currently blocked.</p>
          ) : (
            <div className="space-y-2">
              {blockedIPs.blocked_ips.map((ip, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-700/50 rounded-md border border-gray-600"
                >
                  <span className="font-mono text-red-300">{ip}</span>
                  <span className="text-xs text-gray-400 bg-red-900/30 px-2 py-1 rounded">
                    BLOCKED
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-yellow-900/20 border border-yellow-700/50 rounded-lg p-4">
          <h3 className="font-semibold text-yellow-300 mb-2">Static Export Mode - Manual Management Required:</h3>
          <ul className="text-sm text-yellow-200 space-y-1">
            <li>• This site uses static export mode, so dynamic API routes are disabled</li>
            <li>• To block IPs from fake leads, manually add them to the middleware.ts file</li>
            <li>• Edit the blockedIps array in middleware.ts and redeploy</li>
            <li>• Check your lead capture logs to find IPs from fake submissions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
