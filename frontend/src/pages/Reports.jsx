import { useState } from 'react';
import API from '../api';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
export default function Reports(){
  const downloadCsv = async ()=> {
    const res = await API.get('/tasks/export/csv', { responseType: 'blob' });
    saveAs(res.data || res, 'tasks_summary.csv');
  };
  const downloadPdf = async ()=> {
    const res = await API.get('/tasks');
    const doc = new jsPDF();
    doc.text('Tasks Report', 10, 10);
    res.data.forEach((t,i)=> doc.text(`${i+1}. ${t.title} - ${Math.round((t.totalSeconds||0)/60)} mins`, 10, 20 + i*8));
    doc.save('tasks_report.pdf');
  };
  return (
    <div className="container">
      <h2>Reports</h2>
      <button onClick={downloadCsv}>Export CSV</button>
      <button onClick={downloadPdf}>Export PDF</button>
    </div>
  );
}
