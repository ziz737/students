import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { deleteStudent } from '../db';

export default function StudentTable({ students, onEdit, onRefresh }) {
  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>الاسم</TableCell>
            <TableCell>الصف/المرحلة</TableCell>
            <TableCell>المدرسة</TableCell>
            <TableCell align="right">الإجراءات</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map(st => (
            <TableRow key={st.id}>
              <TableCell>{st.name}</TableCell>
              <TableCell>{st.class}</TableCell>
              <TableCell>{st.school}</TableCell>
              <TableCell align="right">
                <IconButton onClick={() => onEdit(st)} size="small">
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => { deleteStudent(st.id); onRefresh(); }} size="small">
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
