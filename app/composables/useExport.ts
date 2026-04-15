import type { Session } from '~~/types/index'

export function useExport() {
  async function exportPDF(element: HTMLElement, filename: string) {
    const { jsPDF } = await import('jspdf')
    const { default: html2canvas } = await import('html2canvas')
    const canvas = await html2canvas(element, { scale: 2 })
    const pdf = new jsPDF('l', 'mm', 'a4')
    
    const imgData = canvas.toDataURL('image/png')
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save(filename)
  }
  
  async function exportCSV(sessions: Session[], filename: string) {
    const { utils, writeFile } = await import('xlsx')
    const rows = sessions.map(s => ({
      Day: s.timeslot?.day, 
      Time: s.timeslot?.start_time,
      Course: s.course?.name, 
      Type: s.type,
      Teacher: s.teacher?.full_name, 
      Room: s.room?.code, 
      Group: s.group?.name
    }))
    const ws = utils.json_to_sheet(rows)
    const wb = utils.book_new()
    utils.book_append_sheet(wb, ws, 'Timetable')
    writeFile(wb, filename)
  }
  
  return { exportPDF, exportCSV }
}
