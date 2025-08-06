import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';

interface ExportData {
  title: string;
  content: string;
  type: 'sniff-test' | 'investment-memo' | 'investor-memo' | 'teaser';
  version: 'draft' | 'final';
  opportunityName: string;
  date: string;
}

export class DocumentExporter {
  static async exportToPDF(data: ExportData): Promise<void> {
    const { title, content, opportunityName, date, version } = data;
    
    // Create PDF document
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    
    // Add header
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.text(title, margin, 30);
    
    // Add opportunity name
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'normal');
    pdf.text(opportunityName, margin, 45);
    
    // Add date and version
    pdf.setFontSize(10);
    pdf.setTextColor(100);
    pdf.text(`${version.toUpperCase()} VERSION - ${date}`, margin, 55);
    
    // Add watermark for draft
    if (version === 'draft') {
      pdf.setTextColor(200, 200, 200);
      pdf.setFontSize(50);
      pdf.text('DRAFT', pageWidth / 2 - 30, pageHeight / 2, { angle: 45 });
    }
    
    // Reset color for content
    pdf.setTextColor(0);
    pdf.setFontSize(12);
    
    // Parse and add content
    const lines = content.replace(/<[^>]+>/g, '').split('\n');
    let yPosition = 70;
    
    lines.forEach((line) => {
      if (line.trim()) {
        if (yPosition > pageHeight - 30) {
          pdf.addPage();
          yPosition = 30;
        }
        
        const splitText = pdf.splitTextToSize(line, pageWidth - 2 * margin);
        pdf.text(splitText, margin, yPosition);
        yPosition += splitText.length * 6;
      }
    });
    
    // Add footer
    const totalPages = pdf.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFontSize(8);
      pdf.setTextColor(100);
      pdf.text(`Page ${i} of ${totalPages}`, pageWidth - 40, pageHeight - 10);
      pdf.text('CONFIDENTIAL', margin, pageHeight - 10);
    }
    
    // Save the PDF
    const filename = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${version}.pdf`;
    pdf.save(filename);
  }

  static async exportToWord(data: ExportData): Promise<void> {
    const { title, content, opportunityName, date, version } = data;
    
    // Create document
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          // Title
          new Paragraph({
            text: title,
            heading: HeadingLevel.TITLE,
            spacing: { after: 200 }
          }),
          
          // Opportunity name
          new Paragraph({
            children: [
              new TextRun({
                text: opportunityName,
                size: 28,
                bold: true
              })
            ],
            spacing: { after: 200 }
          }),
          
          // Date and version
          new Paragraph({
            children: [
              new TextRun({
                text: `${version.toUpperCase()} VERSION - ${date}`,
                size: 20,
                color: "666666"
              })
            ],
            spacing: { after: 400 }
          }),
          
          // Version watermark for draft
          ...(version === 'draft' ? [
            new Paragraph({
              children: [
                new TextRun({
                  text: "DRAFT",
                  size: 72,
                  color: "CCCCCC",
                  bold: true
                })
              ],
              spacing: { after: 200 }
            })
          ] : []),
          
          // Content sections
          ...this.parseContentToParagraphs(content)
        ]
      }]
    });
    
    // Generate and download
    const buffer = await Packer.toBlob(doc);
    const filename = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${version}.docx`;
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(buffer);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  
  private static parseContentToParagraphs(content: string): Paragraph[] {
    const paragraphs: Paragraph[] = [];
    
    // Remove HTML tags and split into sections
    const cleanContent = content.replace(/<[^>]+>/g, '');
    const sections = cleanContent.split('\n\n');
    
    sections.forEach(section => {
      if (section.trim()) {
        const lines = section.split('\n');
        lines.forEach(line => {
          if (line.trim()) {
            // Check if it's a heading (starts with uppercase or contains key terms)
            const isHeading = /^[A-Z][A-Z\s]*:?$/.test(line.trim()) || 
                             line.includes('Summary') || 
                             line.includes('Analysis') ||
                             line.includes('Recommendation');
            
            paragraphs.push(new Paragraph({
              children: [
                new TextRun({
                  text: line.trim(),
                  size: isHeading ? 28 : 24,
                  bold: isHeading,
                  color: isHeading ? "2563eb" : "000000"
                })
              ],
              spacing: { after: isHeading ? 300 : 200 }
            }));
          }
        });
      }
    });
    
    return paragraphs;
  }
  
  static getExportData(deliverable: any, version: 'draft' | 'final'): ExportData {
    const mockData = {
      'sniff-test': {
        title: 'Sniff Test Report - Nordic Digital Health Solutions',
        content: `
EXECUTIVE SUMMARY
Nordic Digital Health Solutions represents a compelling investment opportunity in the rapidly growing digital health sector. The company has developed a comprehensive platform that addresses key pain points in healthcare delivery through innovative technology solutions.

KEY MERITS
• Strong market position in the Nordic healthcare market
• Proven technology platform with scalable architecture
• Experienced management team with track record in healthtech
• Growing customer base including major healthcare providers
• Clear path to profitability with strong unit economics

KEY RISKS
• Regulatory compliance challenges in multiple jurisdictions
• Competition from larger technology companies
• Customer concentration risk
• Technology obsolescence risk

RECOMMENDATION
We recommend proceeding with due diligence based on the strong market opportunity, proven technology platform, and experienced management team. The investment aligns well with our healthcare technology investment thesis.

NEXT STEPS
• Initiate comprehensive due diligence process
• Schedule management presentations
• Begin legal and financial review
• Assess technology platform in detail
        `,
        opportunityName: 'Nordic Digital Health Solutions',
        date: new Date().toLocaleDateString()
      },
      'investment-memo': {
        title: 'IC Investment Memo - Nordic Digital Health Solutions',
        content: `
INVESTMENT SUMMARY
Nordic Digital Health Solutions is a leading digital health platform company targeting the European healthcare market. We propose to invest €25M for a 35% equity stake.

COMPANY OVERVIEW
Founded in 2019, Nordic Digital Health Solutions has developed a comprehensive digital health platform that connects patients, providers, and payers. The platform includes telemedicine capabilities, electronic health records, and AI-powered diagnostic tools.

MARKET OPPORTUNITY
The European digital health market is valued at €15B and growing at 12% CAGR. Key growth drivers include aging population, healthcare digitization trends, and regulatory support for digital health solutions.

INVESTMENT TERMS
• Investment Amount: €25M
• Equity Stake: 35%
• Pre-money Valuation: €71M
• Structure: Series B Preferred Shares
• Board Seats: 2 of 5

FINANCIAL PROJECTIONS
Revenue is projected to grow from €8M in 2024 to €45M in 2027, with EBITDA margins improving from -15% to +25% over the same period.

RISK FACTORS
• Market competition from incumbents
• Regulatory changes impacting digital health
• Customer acquisition challenges
• Technology integration complexities

RECOMMENDATION
We recommend approving this investment opportunity based on strong market fundamentals, proven management team, and attractive financial projections.
        `,
        opportunityName: 'Nordic Digital Health Solutions',
        date: new Date().toLocaleDateString()
      }
    };
    
    const baseData = mockData[deliverable.type as keyof typeof mockData] || mockData['sniff-test'];
    
    return {
      ...baseData,
      type: deliverable.type,
      version
    };
  }
}