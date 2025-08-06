
import React from 'react';
import { useParams } from 'react-router-dom';
import { Opportunity } from '@/types/opportunity';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  Target,
  Building2,
  UserCheck,
  Calculator,
  TrendingUp,
  Clock,
  Users,
  FileCheck,
  Database,
  Info,
  BarChart3,
  Calendar,
  DollarSign
} from "lucide-react";
import { Separator } from "@/components/ui/separator"
import { DocumentationChecklist } from './DocumentationChecklist';

export const OpportunityDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // Mock opportunity data - in a real app, you'd fetch this based on the ID
  const opportunity: Opportunity = {
    id: id || 'mock-id',
    opportunityName: 'Sample Opportunity',
    opportunityOwner: 'John Doe',
    createdBy: 'System',
    createdOn: new Date(),
    dealStatus: 'Pre-Screening',
    assetClass: 'Private Equity',
    geography: [{ region: 'North America', percentage: 100 }],
    sector: 'Technology',
    investmentType: 'Growth',
    investmentSize: 50000000,
    assetManager: 'Sample Asset Manager',
    receiveDate: new Date(),
    source: 'Manual Entry'
  };

  const getSectionIcon = (sectionName: string) => {
    const normalizedSection = sectionName.toLowerCase();
    switch (normalizedSection) {
      case 'general information':
        return Info;
      case 'investment terms':
        return Target;
      case 'fund structure':
        return Building2;
      case 'asset manager':
        return UserCheck;
      case 'financials':
        return DollarSign;
      case 'analysis & scoring':
        return BarChart3;
      case 'timeline & process':
        return Calendar;
      case 'team':
        return Users;
      case 'documentation':
        return FileCheck;
      case 'source & metadata':
        return Database;
      default:
        return FileText;
    }
  };

  const renderSectionContent = (sectionName: string) => {
    switch (sectionName) {
      case 'Documentation':
        return <DocumentationChecklist opportunityId={opportunity.id} />;
      default:
        return <p>No specific content defined for this section.</p>;
    }
  };

  const sections = [
    "General Information",
    "Investment Terms",
    "Fund Structure",
    "Asset Manager",
    "Financials",
    "Analysis & Scoring",
    "Timeline & Process",
    "Team",
    "Documentation",
    "Source & Metadata"
  ];

  return (
    <ScrollArea className="h-[calc(100vh-100px)] w-full rounded-md border">
      <div className="p-4 space-y-4">
        {sections.map((section, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="flex items-center">
                {getSectionIcon(section) && React.createElement(getSectionIcon(section), { className: "mr-2 h-4 w-4" })}
                {section}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {renderSectionContent(section)}
            </CardContent>
            {index < sections.length - 1 && <Separator />}
          </Card>
        ))}
      </div>
    </ScrollArea>
  );
};
