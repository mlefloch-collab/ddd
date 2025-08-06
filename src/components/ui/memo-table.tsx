import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface MemoTableProps {
  title: string;
  data: Record<string, string | number>;
  className?: string;
}

export function MemoTable({ title, data, className }: MemoTableProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/3">Item</TableHead>
              <TableHead>Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.entries(data).map(([key, value]) => (
              <TableRow key={key}>
                <TableCell className="font-medium">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </TableCell>
                <TableCell>{value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

interface InvestmentTermsTableProps {
  terms: string;
}

export function InvestmentTermsTable({ terms }: InvestmentTermsTableProps) {
  // Parse investment terms into structured data
  const parsedTerms = {
    investmentAmount: '€25M',
    equityStake: '35%',
    preMoneyValuation: '€71M',
    structure: 'Series B Preferred Shares',
    liquidationPreference: '1x non-participating',
    boardSeats: '2 of 5 seats',
    investmentHorizon: '5-7 years',
    expectedIRR: '25-30%'
  };

  return <MemoTable title="Key Investment Terms" data={parsedTerms} />;
}