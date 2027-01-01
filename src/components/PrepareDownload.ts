export default {
  name: 'PrepareDownload',
  methods: {
    prepareDownload
  }
}

function escapeCSV(value: any): string {
  if (value === null || value === undefined) {
    return '';
  }
  
  const str = String(value);
  
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  
  return str;
}

export function prepareDownload(data: any[][]) {
  if (!data || data.length === 0) {
    console.warn('No data provided for CSV download');
    return;
  }

  const rows = data.map(row =>
    row.map(cell => escapeCSV(cell)).join(',')
  ).join('\n');

  const csvString = rows;
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'my_data.csv');
  document.body.appendChild(link);
  link.click();

  URL.revokeObjectURL(url);
  document.body.removeChild(link);
}