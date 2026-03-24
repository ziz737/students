import { Stack, Button, Input } from '@mui/material';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { addStudent, addActivity } from '../db';
import { getStudents, getActivities } from '../db';
import { useState } from 'react';

export default function ImportExport({ refresh }) {
  const [loading, setLoading] = useState(false);

  const importFile = async e => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    const data = await file.arrayBuffer();
    const wb = XLSX.read(data, {type:'array'});
    const ws = wb.Sheets[wb.SheetNames[0]];
    const json = XLSX.utils.sheet_to_json(ws, {defval:''});

    await Promise.all(json.map(async row => {
      const student = {
        name: row['اسم الطالب'] || row['Name'],
        class: row['الصف']||row['Class'],
        school: row['المدرسة']||row['School']
      };
      const sidObj = await addStudent(student);
      const uid = typeof sidObj === 'number'? sidObj : student.id; // Dexie returns id

      if (row['التاريخ']||row['Date']) {
        const act = {
          studentId: uid,
          date: row['التاريخ']||row['Date'],
          session: row['حصة']||row['Session'],
          lesson: row['درس']||row['Lesson'],
          type: row['نوع']||row['Type'],
          notes: row['ملاحظات']||row['Notes'],
          completed: !!row['انتهى']
        };
        await addActivity(act);
      }
    }));
    setLoading(false);
    refresh();
  };

  const exportToExcel = async () => {
    const students = await getStudents();
    const activities = await getActivities();
    const ws1 = XLSX.utils.json_to_sheet(students);
    const ws2 = XLSX.utils.json_to_sheet(activities);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws1, 'Students');
    XLSX.utils.book_append_sheet(wb, ws2, 'Activities');
    const wbout = XLSX.write(wb, {bookType:'xlsx', type:'array'});
    saveAs(new Blob([wbout], {type:'application/octet-stream'}), 'school-data.xlsx');
  };

  return (
    <Stack direction="row" spacing={2}>
      <Button variant="outlined" component="label">
        استيراد ملف Excel
        <Input type="file" accept=".xlsx,.xls" hidden onChange={importFile} />
      </Button>
      <Button variant="outlined" component="label">
        استيراد نص أو CSV
        <Input type="file" accept=".txt,.csv" hidden onChange={importFile} />
      </Button>
      <Button variant="contained" onClick={exportToExcel}>تصدير إلى Excel</Button>
    </Stack>
  );
}
