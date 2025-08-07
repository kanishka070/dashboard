export const exportToCSV = (data, columns, filename) => {
  const headers = columns.map(col => col.label);
  const csvContent = [
    headers,
    ...data.map(row => columns.map(col => row[col.key]))
  ].map(row => row.join(',')).join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
};

export const printTable = () => {
  window.print();
};