import { Asset } from './api';

// Export to Excel (using HTML table method)
export const exportToExcel = (data: Asset[], filename: string) => {
  const headers = ['ID', 'Nama', 'Kategori', 'Deskripsi', 'Status', 'Harga Pembelian', 'Lokasi'];
  
  let html = '<table><thead><tr>';
  headers.forEach(header => {
    html += `<th>${header}</th>`;
  });
  html += '</tr></thead><tbody>';
  
  data.forEach(asset => {
    html += '<tr>';
    html += `<td>${asset.id || ''}</td>`;
    html += `<td>${asset.name}</td>`;
    html += `<td>${asset.category}</td>`;
    html += `<td>${asset.description}</td>`;
    html += `<td>${asset.status}</td>`;
    html += `<td>${asset.purchasePrice}</td>`;
    html += `<td>${asset.location}</td>`;
    html += '</tr>';
  });
  
  html += '</tbody></table>';
  
  const blob = new Blob([html], { type: 'application/vnd.ms-excel' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}_${new Date().toISOString().split('T')[0]}.xls`;
  link.click();
  window.URL.revokeObjectURL(url);
};

// Export to CSV
export const exportToCSV = (data: Asset[], filename: string) => {
  const headers = ['ID', 'Nama', 'Kategori', 'Deskripsi', 'Status', 'Harga Pembelian', 'Lokasi'];
  
  let csv = headers.join(',') + '\n';
  
  data.forEach(asset => {
    const row = [
      asset.id || '',
      `"${asset.name}"`,
      `"${asset.category}"`,
      `"${asset.description}"`,
      asset.status,
      asset.purchasePrice,
      `"${asset.location}"`
    ];
    csv += row.join(',') + '\n';
  });
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  window.URL.revokeObjectURL(url);
};

// Export to PDF (using simple HTML to PDF conversion)
export const exportToPDF = (data: Asset[], title: string) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>${title}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { color: #1e3a8a; text-align: center; margin-bottom: 10px; }
        .date { text-align: center; color: #666; margin-bottom: 20px; font-size: 14px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: left; font-size: 12px; }
        th { background-color: #1e3a8a; color: white; font-weight: bold; }
        tr:nth-child(even) { background-color: #f9fafb; }
        .status { padding: 4px 8px; border-radius: 4px; font-weight: 500; }
        .status-active { background: #d1fae5; color: #065f46; }
        .status-maintenance { background: #fef3c7; color: #92400e; }
        .status-retired { background: #fee2e2; color: #991b1b; }
        .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <h1>${title}</h1>
      <div class="date">Tanggal: ${new Date().toLocaleDateString('id-ID', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}</div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Asset</th>
            <th>Kategori</th>
            <th>Status</th>
            <th>Harga Pembelian</th>
            <th>Lokasi</th>
          </tr>
        </thead>
        <tbody>
  `;
  
  data.forEach(asset => {
    const statusClass = `status-${asset.status.toLowerCase()}`;
    html += `
      <tr>
        <td>${asset.id || ''}</td>
        <td>${asset.name}</td>
        <td>${asset.category}</td>
        <td><span class="status ${statusClass}">${asset.status}</span></td>
        <td>${formatCurrency(asset.purchasePrice)}</td>
        <td>${asset.location}</td>
      </tr>
    `;
  });
  
  html += `
        </tbody>
      </table>
      <div class="footer">
        <p>Total Asset: ${data.length}</p>
        <p>Fix Asset Management System</p>
      </div>
    </body>
    </html>
  `;
  
  const blob = new Blob([html], { type: 'text/html' });
  const url = window.URL.createObjectURL(blob);
  const printWindow = window.open(url, '_blank');
  
  if (printWindow) {
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
      }, 250);
    };
  }
  
  setTimeout(() => {
    window.URL.revokeObjectURL(url);
  }, 1000);
};
