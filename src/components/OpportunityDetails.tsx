import React from 'react';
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
  Info
} from "lucide-react";
import { Separator } from "@/components/ui/separator"
import { DocumentationChecklist } from './DocumentationChecklist';

interface OpportunityDetailsProps {
  opportunity: Opportunity;
}

export const OpportunityDetails: React.FC<OpportunityDetailsProps> = ({ opportunity }) => {

  const getSectionIcon = (sectionName: string) => {
    const normalizedSection = sectionName.toLowerCase();
    switch (normalizedSection) {
      case 'general information':
        return FileText;
      case 'investment terms':
        return Target;
      case 'fund structure':
        return Building2;
      case 'asset manager':
        return UserCheck;
      case 'financials':
        return Calculator;
      case 'analysis & scoring':
        return TrendingUp;
      case 'timeline & process':
        return Clock;
      case 'team':
        return Users;
      case 'documentation':
        return FileCheck;
      case 'source & metadata':
        return Database;
      default:
        return Info;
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
