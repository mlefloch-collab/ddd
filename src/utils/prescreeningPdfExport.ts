import { jsPDF } from 'jspdf';

interface PrescreeningReportData {
  reportTitle?: string;
  opportunityName?: string;
  reportStatus?: string;
  createdBy?: string;
  createdDate?: string;
  executiveSummary?: string;
  keyMetrics?: any;
  performanceScenarios?: any;
  riskAssessment?: string;
  investmentThesis?: string;
  competitivePosition?: string;
  marketAnalysis?: string;
  managementTeam?: string;
  financialProjections?: any;
  investmentRecommendation?: string;
  nextSteps?: string;
  [key: string]: any;
}

export const generatePrescreeningPDF = (formData: PrescreeningReportData): void => {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  let currentY = 20;
  const margin = 20;
  const lineHeight = 6;

  // Helper function to add new page if needed
  const checkPageBreak = (additionalSpace = 0) => {
    if (currentY + additionalSpace > pageHeight - 30) {
      pdf.addPage();
      currentY = 20;
    }
  };

  // Helper function to add text with wrapping
  const addWrappedText = (text: string, fontSize = 11, isBold = false) => {
    pdf.setFontSize(fontSize);
    pdf.setFont('helvetica', isBold ? 'bold' : 'normal');
    const lines = pdf.splitTextToSize(text, pageWidth - 2 * margin);
    
    checkPageBreak(lines.length * lineHeight);
    pdf.text(lines, margin, currentY);
    currentY += lines.length * lineHeight + 5;
  };

  // Helper function to add section header
  const addSectionHeader = (title: string) => {
    checkPageBreak(15);
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(33, 37, 41); // Dark color for headers
    pdf.text(title, margin, currentY);
    currentY += 12;
    
    // Add underline
    pdf.setLineWidth(0.5);
    pdf.line(margin, currentY - 2, pageWidth - margin, currentY - 2);
    currentY += 8;
    pdf.setTextColor(0, 0, 0); // Reset to black
  };

  // Add watermark for draft
  if (formData.reportStatus === 'Draft' || formData.reportStatus === 'draft') {
    pdf.setTextColor(220, 220, 220);
    pdf.setFontSize(60);
    pdf.text('DRAFT', pageWidth / 2, pageHeight / 2, { 
      angle: 45, 
      align: 'center' 
    });
    pdf.setTextColor(0, 0, 0);
  }

  // Header section
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(20, 83, 164); // Primary blue color
  const title = formData.reportTitle || 'Prescreening Report';
  pdf.text(title, margin, currentY);
  currentY += 15;

  // Opportunity name
  if (formData.opportunityName) {
    pdf.setFontSize(18);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(100, 100, 100);
    pdf.text(formData.opportunityName, margin, currentY);
    currentY += 12;
  }

  // Document info box
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  
  const infoBoxY = currentY;
  currentY += 5;
  
  pdf.text(`Status: ${formData.reportStatus || 'Draft'}`, margin + 5, currentY);
  currentY += 6;
  pdf.text(`Created: ${formData.createdDate || new Date().toLocaleDateString()}`, margin + 5, currentY);
  currentY += 6;
  pdf.text(`Created by: ${formData.createdBy || 'System'}`, margin + 5, currentY);
  currentY += 10;

  // Draw box around document info
  pdf.setLineWidth(0.5);
  pdf.setDrawColor(200, 200, 200);
  pdf.rect(margin, infoBoxY, pageWidth - 2 * margin, 25);

  currentY += 10;

  // Executive Summary
  if (formData.executiveSummary) {
    addSectionHeader('Executive Summary');
    addWrappedText(formData.executiveSummary);
  }

  // Key Metrics
  if (formData.keyMetrics) {
    addSectionHeader('Key Metrics');
    
    if (typeof formData.keyMetrics === 'object') {
      Object.entries(formData.keyMetrics).forEach(([key, value]) => {
        checkPageBreak(8);
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${key}:`, margin + 5, currentY);
        
        pdf.setFont('helvetica', 'normal');
        const valueText = String(value);
        const valueLines = pdf.splitTextToSize(valueText, pageWidth - 2 * margin - 40);
        pdf.text(valueLines, margin + 40, currentY);
        currentY += Math.max(1, valueLines.length) * lineHeight + 3;
      });
    } else {
      addWrappedText(String(formData.keyMetrics));
    }
    currentY += 5;
  }

  // Performance Scenarios
  if (formData.performanceScenarios) {
    addSectionHeader('Performance Scenarios');
    
    if (formData.performanceScenarios.scenarios && Array.isArray(formData.performanceScenarios.scenarios)) {
      formData.performanceScenarios.scenarios.forEach((scenario: any, index: number) => {
        checkPageBreak(20);
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`Scenario ${index + 1}: ${scenario.name || 'Unnamed'}`, margin + 5, currentY);
        currentY += 8;
        
        if (scenario.description) {
          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'normal');
          const descLines = pdf.splitTextToSize(scenario.description, pageWidth - 2 * margin - 10);
          pdf.text(descLines, margin + 10, currentY);
          currentY += descLines.length * lineHeight + 3;
        }
        
        if (scenario.metrics && typeof scenario.metrics === 'object') {
          Object.entries(scenario.metrics).forEach(([key, value]) => {
            pdf.setFontSize(10);
            pdf.text(`  ${key}: ${value}`, margin + 10, currentY);
            currentY += 5;
          });
        }
        currentY += 5;
      });
    } else if (typeof formData.performanceScenarios === 'string') {
      addWrappedText(formData.performanceScenarios);
    }
  }

  // Investment Thesis
  if (formData.investmentThesis) {
    addSectionHeader('Investment Thesis');
    addWrappedText(formData.investmentThesis);
  }

  // Market Analysis
  if (formData.marketAnalysis) {
    addSectionHeader('Market Analysis');
    addWrappedText(formData.marketAnalysis);
  }

  // Competitive Position
  if (formData.competitivePosition) {
    addSectionHeader('Competitive Position');
    addWrappedText(formData.competitivePosition);
  }

  // Management Team
  if (formData.managementTeam) {
    addSectionHeader('Management Team');
    addWrappedText(formData.managementTeam);
  }

  // Financial Projections
  if (formData.financialProjections) {
    addSectionHeader('Financial Projections');
    
    if (typeof formData.financialProjections === 'object') {
      Object.entries(formData.financialProjections).forEach(([key, value]) => {
        checkPageBreak(8);
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${key}:`, margin + 5, currentY);
        
        pdf.setFont('helvetica', 'normal');
        const valueText = String(value);
        const valueLines = pdf.splitTextToSize(valueText, pageWidth - 2 * margin - 40);
        pdf.text(valueLines, margin + 40, currentY);
        currentY += Math.max(1, valueLines.length) * lineHeight + 3;
      });
    } else {
      addWrappedText(String(formData.financialProjections));
    }
    currentY += 5;
  }

  // Risk Assessment
  if (formData.riskAssessment) {
    addSectionHeader('Risk Assessment');
    addWrappedText(formData.riskAssessment);
  }

  // Investment Recommendation
  if (formData.investmentRecommendation) {
    addSectionHeader('Investment Recommendation');
    addWrappedText(formData.investmentRecommendation, 11, true);
  }

  // Next Steps
  if (formData.nextSteps) {
    addSectionHeader('Next Steps');
    addWrappedText(formData.nextSteps);
  }

  // Footer
  checkPageBreak(20);
  currentY = pageHeight - 15;
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(100, 100, 100);
  pdf.text(`Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`, margin, currentY);
  pdf.text(`Page ${pdf.getNumberOfPages()}`, pageWidth - margin - 20, currentY);

  // Save the PDF
  const filename = `${(formData.reportTitle || 'Prescreening_Report').replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(filename);
};