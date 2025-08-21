import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PrescreeningReportEditor } from './PrescreeningReportEditor';
import { OpportunityFormData } from '@/types/opportunity';
import { useToast } from '@/components/ui/use-toast';

const OpportunityPrescreeningEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock data - replace with actual data fetching based on opportunity ID
  const initialData = {
    opportunityName: 'GreenTech Innovations',
    investmentType: 'Equity',
    sector: 'Renewable Energy',
    geography: [{ region: 'North America', percentage: 100 }],
    fundSize: 200000000,
    investmentSize: 15000000,
    targetIRR: { min: 20, max: 30 }
  };

  const handleSave = async (data: any) => {
    try {
      // Save prescreening report data
      console.log('Saving prescreening report for opportunity:', id, data);
      
      toast({
        title: "Success",
        description: "Prescreening report saved successfully"
      });
      
      // Navigate back to opportunity summary
      navigate(`/opportunities/${id}`);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save prescreening report",
        variant: "destructive"
      });
    }
  };

  const handleCancel = () => {
    navigate(`/opportunities/${id}`);
  };

  const handleCreateOpportunity = async (data: OpportunityFormData) => {
    // This shouldn't be called from the opportunity context
    console.log('Create opportunity called from opportunity context', data);
  };

  return (
    <PrescreeningReportEditor
      initialData={initialData}
      onSave={handleSave}
      onCancel={handleCancel}
      onCreateOpportunity={handleCreateOpportunity}
    />
  );
};

export default OpportunityPrescreeningEditor;