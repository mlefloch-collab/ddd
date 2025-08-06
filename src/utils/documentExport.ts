import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle } from 'docx';

interface DeliverableData {
  title: string;
  type: 'sniff-test' | 'investment-memo';
  status: 'draft' | 'final';
  opportunityName: string;
  createdBy: string;
  createdDate: Date;
  version: string;
  content: any;
}

export const exportToPDF = async (deliverable: DeliverableData): Promise<void> => {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  let currentY = 20;

  // Add watermark for draft versions
  if (deliverable.status === 'draft') {
    pdf.setTextColor(200, 200, 200);
    pdf.setFontSize(60);
    pdf.text('DRAFT', pageWidth / 2, pageHeight / 2, { 
      angle: 45, 
      align: 'center' 
    });
  }

  // Reset color for content
  pdf.setTextColor(0, 0, 0);

  // Header
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.text(deliverable.title, 20, currentY);
  currentY += 15;

  // Document info
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Opportunity: ${deliverable.opportunityName}`, 20, currentY);
  currentY += 8;
  pdf.text(`Created by: ${deliverable.createdBy}`, 20, currentY);
  currentY += 8;
  pdf.text(`Date: ${deliverable.createdDate.toLocaleDateString()}`, 20, currentY);
  currentY += 8;
  pdf.text(`Version: ${deliverable.version} (${deliverable.status.toUpperCase()})`, 20, currentY);
  currentY += 20;

  // Content based on type
  if (deliverable.type === 'sniff-test') {
    addSniffTestContent(pdf, deliverable.content, currentY);
  } else if (deliverable.type === 'investment-memo') {
    addInvestmentMemoContent(pdf, deliverable.content, currentY);
  }

  // Save the PDF
  const filename = `${deliverable.title.replace(/\s+/g, '_')}_${deliverable.status}_${new Date().getTime()}.pdf`;
  pdf.save(filename);
};

export const exportToWord = async (deliverable: DeliverableData): Promise<void> => {
  const children: any[] = [];

  // Add watermark for draft versions
  const watermark = deliverable.status === 'draft' ? {
    text: 'DRAFT',
    color: 'CCCCCC',
  } : undefined;

  // Header
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: deliverable.title,
          bold: true,
          size: 32,
        }),
      ],
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
    })
  );

  // Document info table
  const infoTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: 'Opportunity:', bold: true })] })],
            width: { size: 30, type: WidthType.PERCENTAGE },
          }),
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: deliverable.opportunityName })] })],
            width: { size: 70, type: WidthType.PERCENTAGE },
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: 'Created by:', bold: true })] })],
          }),
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: deliverable.createdBy })] })],
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: 'Date:', bold: true })] })],
          }),
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: deliverable.createdDate.toLocaleDateString() })] })],
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: 'Version:', bold: true })] })],
          }),
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: `${deliverable.version} (${deliverable.status.toUpperCase()})` })] })],
          }),
        ],
      }),
    ],
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1 },
      bottom: { style: BorderStyle.SINGLE, size: 1 },
      left: { style: BorderStyle.SINGLE, size: 1 },
      right: { style: BorderStyle.SINGLE, size: 1 },
    },
  });

  children.push(infoTable);

  // Content based on type
  if (deliverable.type === 'sniff-test') {
    children.push(...getSniffTestWordContent(deliverable.content));
  } else if (deliverable.type === 'investment-memo') {
    children.push(...getInvestmentMemoWordContent(deliverable.content));
  }

  const doc = new Document({
    sections: [{
      properties: {},
      children,
      ...(watermark && { watermark }),
    }],
  });

  const buffer = await Packer.toBuffer(doc);
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${deliverable.title.replace(/\s+/g, '_')}_${deliverable.status}_${new Date().getTime()}.docx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Helper functions for PDF content
function addSniffTestContent(pdf: jsPDF, content: any, startY: number) {
  let currentY = startY;
  
  // Executive Summary
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Executive Summary', 20, currentY);
  currentY += 10;
  
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  const summaryText = content.executiveSummary || 'Executive summary content...';
  const summaryLines = pdf.splitTextToSize(summaryText, 170);
  pdf.text(summaryLines, 20, currentY);
  currentY += summaryLines.length * 5 + 10;

  // Key Merits
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Key Investment Merits', 20, currentY);
  currentY += 10;
  
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  const meritsText = content.keyMerits || 'Key investment merits...';
  const meritsLines = pdf.splitTextToSize(meritsText, 170);
  pdf.text(meritsLines, 20, currentY);
  currentY += meritsLines.length * 5 + 10;

  // Key Risks
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Key Risks', 20, currentY);
  currentY += 10;
  
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  const risksText = content.keyRisks || 'Key risks...';
  const risksLines = pdf.splitTextToSize(risksText, 170);
  pdf.text(risksLines, 20, currentY);
  currentY += risksLines.length * 5 + 10;

  // Recommendation
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Recommendation', 20, currentY);
  currentY += 10;
  
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  const recommendationText = content.recommendation || 'Recommendation...';
  const recommendationLines = pdf.splitTextToSize(recommendationText, 170);
  pdf.text(recommendationLines, 20, currentY);
}

function addInvestmentMemoContent(pdf: jsPDF, content: any, startY: number) {
  let currentY = startY;
  
  // Investment Overview
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Investment Overview', 20, currentY);
  currentY += 10;
  
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  const overviewText = content.investmentOverview || 'Investment overview content...';
  const overviewLines = pdf.splitTextToSize(overviewText, 170);
  pdf.text(overviewLines, 20, currentY);
  currentY += overviewLines.length * 5 + 15;

  // Investment Terms
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Key Investment Terms', 20, currentY);
  currentY += 10;
  
  if (content.keyInvestmentTerms) {
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'normal');
    Object.entries(content.keyInvestmentTerms).forEach(([key, value]) => {
      pdf.text(`${key}: ${value}`, 25, currentY);
      currentY += 6;
    });
  }
}

// Helper functions for Word content
function getSniffTestWordContent(content: any): any[] {
  const children: any[] = [];

  // Executive Summary
  children.push(
    new Paragraph({
      children: [new TextRun({ text: 'Executive Summary', bold: true, size: 24 })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 },
    })
  );
  
  children.push(
    new Paragraph({
      children: [new TextRun({ text: content.executiveSummary || 'Executive summary content...' })],
      spacing: { after: 300 },
    })
  );

  // Key Investment Merits
  children.push(
    new Paragraph({
      children: [new TextRun({ text: 'Key Investment Merits', bold: true, size: 24 })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 },
    })
  );
  
  children.push(
    new Paragraph({
      children: [new TextRun({ text: content.keyMerits || 'Key investment merits...' })],
      spacing: { after: 300 },
    })
  );

  // Key Risks
  children.push(
    new Paragraph({
      children: [new TextRun({ text: 'Key Risks', bold: true, size: 24 })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 },
    })
  );
  
  children.push(
    new Paragraph({
      children: [new TextRun({ text: content.keyRisks || 'Key risks...' })],
      spacing: { after: 300 },
    })
  );

  // Recommendation
  children.push(
    new Paragraph({
      children: [new TextRun({ text: 'Recommendation', bold: true, size: 24 })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 },
    })
  );
  
  children.push(
    new Paragraph({
      children: [new TextRun({ text: content.recommendation || 'Recommendation...' })],
      spacing: { after: 300 },
    })
  );

  return children;
}

function getInvestmentMemoWordContent(content: any): any[] {
  const children: any[] = [];

  // Investment Overview
  children.push(
    new Paragraph({
      children: [new TextRun({ text: 'Investment Overview', bold: true, size: 24 })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 },
    })
  );
  
  children.push(
    new Paragraph({
      children: [new TextRun({ text: content.investmentOverview || 'Investment overview content...' })],
      spacing: { after: 300 },
    })
  );

  // Key Investment Terms
  children.push(
    new Paragraph({
      children: [new TextRun({ text: 'Key Investment Terms', bold: true, size: 24 })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 },
    })
  );

  if (content.keyInvestmentTerms) {
    Object.entries(content.keyInvestmentTerms).forEach(([key, value]) => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${key}: `, bold: true }),
            new TextRun({ text: String(value) })
          ],
          spacing: { after: 100 },
        })
      );
    });
  }

  return children;
}