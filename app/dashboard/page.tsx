'use client';

import { useState, useEffect } from 'react';
import { assetApi, Asset } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';

export default function DashboardPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    try {
      const data = await assetApi.getAll();
      setAssets(data);
    } catch (err) {
      console.error('Failed to load assets:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusCount = (status: string) => {
    return assets.filter(asset => asset.status === status).length;
  };

  const getTotalValue = (status?: string) => {
    const filtered = status ? assets.filter(asset => asset.status === status) : assets;
    return filtered.reduce((sum, asset) => sum + asset.purchasePrice, 0);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getCategoryStats = () => {
    const categories = assets.reduce((acc, asset) => {
      acc[asset.category] = (acc[asset.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(categories).sort((a, b) => b[1] - a[1]).slice(0, 5);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading">Loading...</div>
      </DashboardLayout>
    );
  }

  const activeCount = getStatusCount('ACTIVE');
  const maintenanceCount = getStatusCount('MAINTENANCE');
  const retiredCount = getStatusCount('RETIRED');
  const totalValue = getTotalValue();
  const categoryStats = getCategoryStats();

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Dashboard Monitoring</h1>
        <p>Overview status dan statistik asset</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-total">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <div className="stat-label">Total Asset</div>
            <div className="stat-value">{assets.length}</div>
            <div className="stat-footer">{formatCurrency(totalValue)}</div>
          </div>
        </div>

        <div className="stat-card stat-active">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-label">Active</div>
            <div className="stat-value">{activeCount}</div>
            <div className="stat-footer">{formatCurrency(getTotalValue('ACTIVE'))}</div>
          </div>
        </div>

        <div className="stat-card stat-maintenance">
          <div className="stat-icon">🔧</div>
          <div className="stat-content">
            <div className="stat-label">Maintenance</div>
            <div className="stat-value">{maintenanceCount}</div>
            <div className="stat-footer">{formatCurrency(getTotalValue('MAINTENANCE'))}</div>
          </div>
        </div>

        <div className="stat-card stat-retired">
          <div className="stat-icon">🗑️</div>
          <div className="stat-content">
            <div className="stat-label">Retired</div>
            <div className="stat-value">{retiredCount}</div>
            <div className="stat-footer">{formatCurrency(getTotalValue('RETIRED'))}</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Distribusi Status Asset</h3>
          <div className="chart-container">
            <div className="bar-chart">
              <div className="bar-item">
                <div className="bar-label">Active</div>
                <div className="bar-wrapper">
                  <div 
                    className="bar-fill bar-active" 
                    style={{ width: `${(activeCount / assets.length) * 100}%` }}
                  ></div>
                  <span className="bar-value">{activeCount}</span>
                </div>
              </div>
              <div className="bar-item">
                <div className="bar-label">Maintenance</div>
                <div className="bar-wrapper">
                  <div 
                    className="bar-fill bar-maintenance" 
                    style={{ width: `${(maintenanceCount / assets.length) * 100}%` }}
                  ></div>
                  <span className="bar-value">{maintenanceCount}</span>
                </div>
              </div>
              <div className="bar-item">
                <div className="bar-label">Retired</div>
                <div className="bar-wrapper">
                  <div 
                    className="bar-fill bar-retired" 
                    style={{ width: `${(retiredCount / assets.length) * 100}%` }}
                  ></div>
                  <span className="bar-value">{retiredCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Top 5 Kategori Asset</h3>
          <div className="category-list">
            {categoryStats.map(([category, count], index) => (
              <div key={category} className="category-item">
                <div className="category-rank">#{index + 1}</div>
                <div className="category-name">{category}</div>
                <div className="category-count">{count} asset</div>
              </div>
            ))}
            {categoryStats.length === 0 && (
              <div style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
                Belum ada data kategori
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Asset Terbaru</h3>
        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>Kategori</th>
              <th>Status</th>
              <th>Harga</th>
              <th>Lokasi</th>
            </tr>
          </thead>
          <tbody>
            {assets.slice(0, 5).map((asset) => (
              <tr key={asset.id}>
                <td>{asset.name}</td>
                <td>{asset.category}</td>
                <td>
                  <span className={`badge badge-${asset.status.toLowerCase()}`}>
                    {asset.status}
                  </span>
                </td>
                <td>{formatCurrency(asset.purchasePrice)}</td>
                <td>{asset.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
