import React, { memo } from 'react';

const TableRow = memo(({ row, columns, index }) => {
  return (
    <tr className={`table-row ${index % 2 === 0 ? 'even' : 'odd'}`}>
      {columns.map(({ key }) => (
        <td key={key} className={`cell-${key}`}>
          {formatCellValue(row[key], key)}
        </td>
      ))}
    </tr>
  );
});

const formatCellValue = (value, columnKey) => {
  if (columnKey === 'date') {
    return value;
  }
  
  if (typeof value === 'number') {
    return value.toLocaleString();
  }
  
  return value;
};

TableRow.displayName = 'TableRow';
export default TableRow;