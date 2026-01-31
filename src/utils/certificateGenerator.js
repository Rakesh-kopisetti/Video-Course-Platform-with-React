import jsPDF from 'jspdf';

export const generateCertificate = (courseTitle, studentName) => {
  try {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    // Set background color
    doc.setFillColor(240, 245, 250);
    doc.rect(0, 0, 297, 210, 'F');

    // Add border
    doc.setDrawColor(70, 130, 180);
    doc.setLineWidth(2);
    doc.rect(10, 10, 277, 190);

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(32);
    doc.setTextColor(70, 130, 180);
    doc.text('Certificate of Completion', 148.5, 40, { align: 'center' });

    // Subtitle
    doc.setFontSize(14);
    doc.setTextColor(100, 100, 100);
    doc.text('This certifies that', 148.5, 60, { align: 'center' });

    // Student name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(24);
    doc.setTextColor(0, 0, 0);
    doc.text(studentName, 148.5, 75, { align: 'center' });

    // Course info
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text('Has successfully completed the course:', 148.5, 90, { align: 'center' });

    // Course title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text(courseTitle, 148.5, 105, { align: 'center' });

    // Footer
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    const date = new Date().toLocaleDateString();
    doc.text(`Date: ${date}`, 148.5, 160, { align: 'center' });

    // Download the PDF
    doc.save(`certificate-${studentName.replace(/\s+/g, '-')}.pdf`);

    return true;
  } catch (error) {
    console.error('Error generating certificate:', error);
    return false;
  }
};

export const exposeGenerateCertificate = () => {
  if (typeof window !== 'undefined') {
    window.generateCertificate = generateCertificate;
  }
};
