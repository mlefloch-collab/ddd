import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2, Edit3 } from 'lucide-react';

interface TableData {
  headers: string[];
  rows: string[][];
}

interface TableEditorProps {
  value: TableData;
  onChange: (value: TableData) => void;
  className?: string;
}

export const TableEditor: React.FC<TableEditorProps> = ({ value, onChange, className = '' }) => {
  const [editingCell, setEditingCell] = useState<{ row: number; col: number } | null>(null);

  // Ensure value has proper structure with defaults
  const safeValue = {
    headers: value?.headers || ['Column 1', 'Column 2', 'Column 3'],
    rows: value?.rows || [['', '', ''], ['', '', ''], ['', '', '']]
  };

  const updateCell = (rowIndex: number, colIndex: number, newValue: string) => {
    const newRows = safeValue.rows.map((row, rIdx) =>
      rIdx === rowIndex
        ? row.map((cell, cIdx) => (cIdx === colIndex ? newValue : cell))
        : row
    );
    onChange({ ...safeValue, rows: newRows });
  };

  const updateHeader = (index: number, newValue: string) => {
    const newHeaders = safeValue.headers.map((header, idx) =>
      idx === index ? newValue : header
    );
    onChange({ ...safeValue, headers: newHeaders });
  };

  const addRow = () => {
    const newRow = new Array(safeValue.headers.length).fill('');
    onChange({ ...safeValue, rows: [...safeValue.rows, newRow] });
  };

  const removeRow = (index: number) => {
    const newRows = safeValue.rows.filter((_, idx) => idx !== index);
    onChange({ ...safeValue, rows: newRows });
  };

  const addColumn = () => {
    const newHeaders = [...safeValue.headers, `Column ${safeValue.headers.length + 1}`];
    const newRows = safeValue.rows.map(row => [...row, '']);
    onChange({ headers: newHeaders, rows: newRows });
  };

  const removeColumn = (index: number) => {
    const newHeaders = safeValue.headers.filter((_, idx) => idx !== index);
    const newRows = safeValue.rows.map(row => row.filter((_, idx) => idx !== index));
    onChange({ headers: newHeaders, rows: newRows });
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex justify-between items-center">
        <h4 className="font-medium">Table Editor</h4>
        <div className="flex space-x-2">
          <Button size="sm" variant="outline" onClick={addRow}>
            <Plus className="h-3 w-3 mr-1" />
            Add Row
          </Button>
          <Button size="sm" variant="outline" onClick={addColumn}>
            <Plus className="h-3 w-3 mr-1" />
            Add Column
          </Button>
        </div>
      </div>

      <div className="border rounded-lg overflow-auto max-h-80">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              {safeValue.headers.map((header, index) => (
                <TableHead key={index} className="min-w-32">
                  <div className="flex items-center justify-between group">
                    {editingCell?.row === -1 && editingCell?.col === index ? (
                      <Input
                        value={header}
                        onChange={(e) => updateHeader(index, e.target.value)}
                        onBlur={() => setEditingCell(null)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') setEditingCell(null);
                        }}
                        className="h-6 text-xs"
                        autoFocus
                      />
                    ) : (
                      <span
                        className="cursor-pointer flex-1"
                        onClick={() => setEditingCell({ row: -1, col: index })}
                      >
                        {header}
                      </span>
                    )}
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-4 w-4 p-0 opacity-0 group-hover:opacity-100"
                      onClick={() => removeColumn(index)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {safeValue.rows.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                <TableCell className="font-medium text-muted-foreground">
                  <div className="flex items-center justify-between group">
                    {rowIndex + 1}
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-4 w-4 p-0 opacity-0 group-hover:opacity-100"
                      onClick={() => removeRow(rowIndex)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
                {row.map((cell, colIndex) => (
                  <TableCell key={colIndex}>
                    {editingCell?.row === rowIndex && editingCell?.col === colIndex ? (
                      <Input
                        value={cell}
                        onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                        onBlur={() => setEditingCell(null)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') setEditingCell(null);
                        }}
                        className="h-6 text-xs"
                        autoFocus
                      />
                    ) : (
                      <div
                        className="cursor-pointer min-h-6 flex items-center hover:bg-muted/50 rounded px-1"
                        onClick={() => setEditingCell({ row: rowIndex, col: colIndex })}
                      >
                        {cell || <span className="text-muted-foreground text-xs">Click to edit</span>}
                      </div>
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};