import { useState, useEffect } from 'react';
import { Container, Typography, Grid } from '@mui/material';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import { getStudents } from './db';
import ImportExport from './components/ImportExport';

export default function App() {
  const [students, setStudents] = useState([]);
  const [editable, setEditable] = useState(null); // student to edit

  const refresh = async () => setStudents(await getStudents());
  useEffect(refresh, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        تسجيل طلاب وفصول
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StudentForm
             key={editable?.id || 'new'}
             student={editable}
             onSubmit={refresh}
          />
          <ImportExport refresh={refresh} />
        </Grid>
        <Grid item xs={12} md={8}>
          <StudentTable
             students={students}
             onEdit={setEditable}
             onRefresh={refresh}
          />
        </Grid>
      </Grid>
    </Container>
  );
}
