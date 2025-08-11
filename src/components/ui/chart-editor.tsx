import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ReportChart } from '@/components/ui/report-chart';
import { Plus, Trash2, Upload, Download } from 'lucide-react';

export interface ChartData {
  type: 'bar' | 'line' | 'pie';
  title: string;
  data: Array<{
    name: string;
    [key: string]: string | number;
  }>;
  series: string[];
  labels: {
    show: boolean;
    field: string;
  };
  colorBy?: string;
  aggregateData?: string;
}

interface ChartEditorProps {
  value: ChartData;
  onChange: (value: ChartData) => void;
  className?: string;
}

export const ChartEditor: React.FC<ChartEditorProps> = ({ 
  value, 
  onChange, 
  className = "" 
}) => {
  const [activeTab, setActiveTab] = useState("data");

  const handleTypeChange = (type: 'bar' | 'line' | 'pie') => {
    onChange({ ...value, type });
  };

  const handleTitleChange = (title: string) => {
    onChange({ ...value, title });
  };

  const handleDataChange = (rowIndex: number, field: string, newValue: string | number) => {
    const newData = [...value.data];
    newData[rowIndex] = { ...newData[rowIndex], [field]: newValue };
    const updatedValue = { ...value, data: newData };
    onChange(updatedValue);
  };

  const addRow = () => {
    const newRow: any = { name: `Item ${value.data.length + 1}` };
    value.series.forEach(series => {
      newRow[series] = 0;
    });
    onChange({ ...value, data: [...value.data, newRow] });
  };

  const removeRow = (index: number) => {
    const newData = value.data.filter((_, i) => i !== index);
    onChange({ ...value, data: newData });
  };

  const addSeries = () => {
    const seriesName = `Series ${value.series.length + 1}`;
    const newSeries = [...value.series, seriesName];
    const newData = value.data.map(row => ({ ...row, [seriesName]: 0 }));
    onChange({ ...value, series: newSeries, data: newData });
  };

  const removeSeries = (seriesName: string) => {
    const newSeries = value.series.filter(s => s !== seriesName);
    const newData = value.data.map(row => {
      const { [seriesName]: removed, ...rest } = row;
      return { name: String(rest.name), ...rest };
    });
    onChange({ ...value, series: newSeries, data: newData });
  };

  const handleSeriesNameChange = (oldName: string, newName: string) => {
    const newSeries = value.series.map(s => s === oldName ? newName : s);
    const newData = value.data.map(row => {
      if (row[oldName] !== undefined) {
        const { [oldName]: oldValue, ...rest } = row;
        return { name: String(rest.name), ...rest, [newName]: oldValue };
      }
      return row;
    });
    onChange({ ...value, series: newSeries, data: newData });
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Chart Type Selector */}
      <div className="flex items-center justify-between">
        <Select value={value.type} onValueChange={handleTypeChange}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bar">Bar chart</SelectItem>
            <SelectItem value="line">Line chart</SelectItem>
            <SelectItem value="pie">Pie chart</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Chart Title */}
      <div className="space-y-2">
        <Label>Chart Title</Label>
        <Input
          value={value.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter chart title..."
        />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="data">Data</TabsTrigger>
          <TabsTrigger value="customize">Customize</TabsTrigger>
        </TabsList>

        <TabsContent value="data" className="space-y-4">
          {/* Data Table */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-muted/50 p-2 border-b">
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">Data Table</span>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" onClick={addSeries}>
                    <Plus className="h-3 w-3 mr-1" />
                    Add Series
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Upload className="h-3 w-3 mr-1" />
                    Import data
                  </Button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/20">
                    <th className="text-left p-3 font-medium text-sm">Label</th>
                    {value.series.map((series, index) => (
                      <th key={series} className="text-left p-3 font-medium text-sm min-w-24">
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant="secondary" 
                            className="h-3 w-3 rounded-full p-0"
                            style={{ backgroundColor: `hsl(${200 + index * 60}, 70%, 50%)` }}
                          />
                          <Input
                            value={series}
                            onChange={(e) => {
                              handleSeriesNameChange(series, e.target.value);
                            }}
                            onBlur={() => {
                              // Trigger immediate update when series name changes
                              onChange({ ...value });
                            }}
                            className="h-6 text-xs border-none bg-transparent p-1"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeSeries(series)}
                            className="h-4 w-4 p-0 text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </th>
                    ))}
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {value.data.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-b hover:bg-muted/20">
                      <td className="p-3">
                        <Input
                          value={row.name}
                          onChange={(e) => handleDataChange(rowIndex, 'name', e.target.value)}
                          onBlur={() => {
                            // Force immediate state update
                            onChange({ ...value });
                          }}
                          className="h-8 text-sm"
                        />
                      </td>
                      {value.series.map((series) => (
                        <td key={series} className="p-3">
                          <Input
                            type="number"
                            value={row[series] || 0}
                            onChange={(e) => {
                              const newValue = parseFloat(e.target.value) || 0;
                              handleDataChange(rowIndex, series, newValue);
                            }}
                            onBlur={() => {
                              // Force immediate state update
                              onChange({ ...value });
                            }}
                            className="h-8 text-sm"
                          />
                        </td>
                      ))}
                      <td className="p-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeRow(rowIndex)}
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3 border-t bg-muted/20">
              <Button variant="ghost" size="sm" onClick={addRow} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Row
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="customize" className="space-y-4">
          {/* Chart Setup */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Chart setup</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Labels */}
              <div className="space-y-2">
                <Label className="flex items-center space-x-2">
                  <span className="text-sm">Labels - What to show</span>
                </Label>
                <Select 
                  value={value.labels.field} 
                  onValueChange={(field) => onChange({ ...value, labels: { ...value.labels, field } })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select field" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Label</SelectItem>
                    {value.series.map(series => (
                      <SelectItem key={series} value={series}>{series}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Bars/Values */}
              <div className="space-y-2">
                <Label className="flex items-center space-x-2">
                  <span className="text-sm">{value.type === 'pie' ? 'Values' : 'Bars'} - What values to show</span>
                </Label>
                <Select 
                  value={value.series.join(' + ')} 
                  onValueChange={() => {}} // Multiple series selection would be more complex
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {value.series.map(series => (
                      <SelectItem key={series} value={series}>{series}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Color by */}
              <div className="space-y-2">
                <Label className="text-sm">Color by</Label>
                <Select 
                  value={value.colorBy || ''} 
                  onValueChange={(colorBy) => onChange({ ...value, colorBy })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Default</SelectItem>
                    <SelectItem value="series">Series</SelectItem>
                    <SelectItem value="value">Value</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Aggregate data */}
              <div className="space-y-2">
                <Label className="text-sm">Aggregate data</Label>
                <Select 
                  value={value.aggregateData || 'None'} 
                  onValueChange={(aggregateData) => onChange({ ...value, aggregateData })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="None">None</SelectItem>
                    <SelectItem value="Sum">Sum</SelectItem>
                    <SelectItem value="Average">Average</SelectItem>
                    <SelectItem value="Count">Count</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Chart Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ReportChart
              title={value.title}
              type={value.type}
              data={value.data.map(row => ({
                name: row.name,
                value: value.series.length > 0 ? (row[value.series[0]] as number) || 0 : 0,
                ...Object.fromEntries(value.series.map(series => [series, row[series]]))
              }))}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};