import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { InvestmentMemoViewer } from './InvestmentMemoViewer';
import { useToast } from '@/components/ui/use-toast';

const InvestmentMemoEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock initial data - in a real app, this would come from your data source
  const initialData = {
    opportunityName: 'Nordic Healthcare Platform',
    sector: 'Healthcare',
    geography: [{ region: 'Nordic Region', percentage: 100 }],
    investmentAmount: '$45,000,000',
    description: 'Leading digital healthcare ecosystem serving over 2M+ patients across Scandinavia',
    // Add any existing prescreening data that should be carried over
  };

  const handleSave = async (data: any) => {
    try {
      // Save investment memo data
      console.log('Saving investment memo for opportunity:', id, data);
      
      toast({
        title: "Investment Memo Saved",
        description: "Investment memo saved successfully"
      });
    } catch (error) {
      console.error('Failed to save investment memo:', error);
      toast({
        title: "Save Failed",
        description: "Failed to save investment memo",
        variant: "destructive"
      });
      throw error;
    }
  };

  const handleCancel = () => {
    navigate(`/opportunities/${id}`);
  };

  return (
    <div className="h-screen">
      <InvestmentMemoViewer
        initialData={initialData}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default InvestmentMemoEditor;