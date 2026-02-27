'use client';

import { useState, useEffect } from 'react';
import { assetApi, Asset } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';
import { exportToExcel, exportToCSV, exportToPDF } from '@/lib/export';

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [filteredAssets, setFilteredAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [formData, setFormData] = useState<Asset>({
    name: '',
    category: '',
    description: '',
    status: 'ACTIVE',
    purchasePrice: 0,
    location: '',
  });
  const [priceDisplay, setPriceDisplay] = useState('');

  useEffect(() => {
    loadAssets();
  }, []);

  useEffect(() => {
    filterAssets();
  }, [assets, searchTerm, statusFilter]);

  const loadAssets = async () => {
    try {
      const data = await assetApi.getAll();
      setAssets(data);
      setFilteredAssets(data);
    } catch (err) {
      console.error('Failed to load assets:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterAssets = () => {
    let filtered = [...assets];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(asset =>
        asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'ALL') {
      filtered = filtered.filter(asset => asset.status === statusFilter);
    }

    setFilteredAssets(filtered);
  };

  const handleExportExcel = () => {
    exportToExcel(filteredAssets, 'Asset_Data');
  };

  const handleExportCSV = () => {
    exportToCSV(filteredAssets, 'Asset_Data');
  };

  const handleExportPDF = () => {
    exportToPDF(filteredAssets, 'Asset Data Report');
  };

  const openCreateModal = () => {
    setEditingAsset(null);
    setFormData({
      name: '',
      category: '',
      description: '',
      status: 'ACTIVE',
      purchasePrice: 0,
      location: '',
    });
    setPriceDisplay('');
    setShowModal(true);
  };

  const openEditModal = (asset: Asset) => {
    setEditingAsset(asset);
    setFormData(asset);
    setPriceDisplay(formatNumber(asset.purchasePrice));
    setShowModal(true);
  };

  const formatNumber = (value: number): string => {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const numValue = value === '' ? 0 : Number(value);
    setFormData({ ...formData, purchasePrice: numValue });
    setPriceDisplay(value === '' ? '' : formatNumber(numValue));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAsset?.id) {
        await assetApi.update(editingAsset.id, formData);
      } else {
        await assetApi.create(formData);
      }
      setShowModal(false);
      loadAssets();
    } catch (err) {
      alert('Gagal menyimpan asset');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Yakin ingin menghapus asset ini?')) return;
    try {
      await assetApi.delete(id);
      loadAssets();
    } catch (err) {
      alert('Gagal menghapus asset');
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading">Loading...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Management Asset</h1>
        <button onClick={openCreateModal} className="btn btn-primary">
          + Tambah Asset
        </button>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="search-filter-group">
            <div className="search-box">
              <input
                type="text"
                placeholder="🔍 Cari asset..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="ALL">Semua Status</option>
              <option value="ACTIVE">Active</option>
              <option value="MAINTENANCE">Maintenance</option>
              <option value="RETIRED">Retired</option>
            </select>
          </div>
          <div className="export-buttons">
            <button onClick={handleExportExcel} className="btn btn-export">
              📊 Excel
            </button>
            <button onClick={handleExportCSV} className="btn btn-export">
              📄 CSV
            </button>
            <button onClick={handleExportPDF} className="btn btn-export">
              📕 PDF
            </button>
          </div>
        </div>

        <div className="results-info">
          Menampilkan {filteredAssets.length} dari {assets.length} asset
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Kategori</th>
              <th>Status</th>
              <th>Harga</th>
              <th>Lokasi</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredAssets.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                  {searchTerm || statusFilter !== 'ALL' 
                    ? 'Tidak ada asset yang sesuai dengan pencarian' 
                    : 'Belum ada data asset'}
                </td>
              </tr>
            ) : (
              filteredAssets.map((asset) => (
              <tr key={asset.id}>
                <td>{asset.id}</td>
                <td>{asset.name}</td>
                <td>{asset.category}</td>
                <td>
                  <span className={`badge badge-${asset.status.toLowerCase()}`}>
                    {asset.status}
                  </span>
                </td>
                <td>{formatCurrency(asset.purchasePrice)}</td>
                <td>{asset.location}</td>
                <td>
                  <button 
                    onClick={() => openEditModal(asset)} 
                    className="btn btn-primary btn-sm"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => asset.id && handleDelete(asset.id)} 
                    className="btn btn-danger btn-sm"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            )))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingAsset ? 'Edit Asset' : 'Tambah Asset Baru'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nama Asset</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Kategori</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Deskripsi</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  required
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as Asset['status'] })}
                  required
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="MAINTENANCE">MAINTENANCE</option>
                  <option value="RETIRED">RETIRED</option>
                </select>
              </div>
              <div className="form-group">
                <label>Harga Pembelian (Rp)</label>
                <input
                  type="text"
                  value={priceDisplay}
                  onChange={handlePriceChange}
                  placeholder="15.000.000"
                  required
                />
                <small style={{ color: '#666', fontSize: '12px' }}>
                  {formData.purchasePrice > 0 && formatCurrency(formData.purchasePrice)}
                </small>
              </div>
              <div className="form-group">
                <label>Lokasi</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
