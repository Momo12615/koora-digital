import type { RefObject } from 'react'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'

const generateBadgePdf = async (cvPreviewRef: RefObject<HTMLElement | null>, name: string) => {
    const element = cvPreviewRef.current
    if (element) {
        try {
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                backgroundColor: null
            })
            const imgData = canvas.toDataURL('image/png', 1.0)

            const pdf = new jsPDF({
                orientation: "portrait",
                unit: 'mm',
                format: "A4",
                compress: true
            })

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();

            // Standard ID-1 Dimensions (Credit Card Size)
            const imgWidth = 53.98; // mm
            const imgHeight = 85.60; // mm

            const x = (pageWidth - imgWidth) / 2;
            const y = (pageHeight - imgHeight) / 2;

            pdf.addImage(imgData, 'JPEG', x, y, imgWidth, imgHeight, undefined, 'FAST');
            pdf.save(`badge_${name.replace(/\s+/g, '_')}.pdf`);

        } catch (error) {
            console.error('Erreur lors de la génération du PDF :', error);
        }
    }
}

export default generateBadgePdf;