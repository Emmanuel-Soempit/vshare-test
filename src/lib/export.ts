import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

export interface ExportOptions {
  format: 'png' | 'pdf'
  quality?: number
  scale?: number
}

export async function exportMap(
  element: HTMLElement,
  filename: string,
  options: ExportOptions = { format: 'png' }
): Promise<void> {
  const { format, quality = 1 } = options

  try {
    const canvas = await html2canvas(element, {
      useCORS: true,
      allowTaint: true,
      background: '#ffffff',
      logging: false,
    })

    if (format === 'png') {
      // Export as PNG
      const link = document.createElement('a')
      link.download = `${filename}.png`
      link.href = canvas.toDataURL('image/png', quality)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else if (format === 'pdf') {
      // Export as PDF
      const imgData = canvas.toDataURL('image/png', quality)
      const pdf = new jsPDF({
        orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
        unit: 'mm',
        format: 'a4',
      })

      const imgWidth = 210 // A4 width in mm
      const pageHeight = 295 // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight

      let position = 0

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }

      pdf.save(`${filename}.pdf`)
    }
  } catch (error) {
    console.error('Export failed:', error)
    throw new Error('Failed to export map')
  }
}

export async function exportMapAsImage(
  element: HTMLElement,
  filename: string,
  quality: number = 1
): Promise<void> {
  return exportMap(element, filename, { format: 'png', quality })
}

export async function exportMapAsPDF(
  element: HTMLElement,
  filename: string,
  quality: number = 1
): Promise<void> {
  return exportMap(element, filename, { format: 'pdf', quality })
}
