import { useForm } from 'react-hook-form';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import { addStudent, updateStudent } from '../db';

export default function StudentForm({ student, onSubmit }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: student || { name:'', class:'', school:'' }
  });

  const onSave = async data => {
    if (student?.id) await updateStudent(student.id, data);
    else await addStudent(data);
    reset();
    onSubmit();
  };

  return (
    <Dialog open onClose={reset} fullWidth>
      <DialogTitle>{student ? 'تعديل طالب' : 'أضف طالب'}</DialogTitle>
      <DialogContent>
        <TextField margin="dense" fullWidth label="الاسم" {...register('name', { required:true })} error={!!errors.name} helperText={errors.name?.message} />
        <TextField margin="dense" fullWidth label="الصف" {...register('class', { required:true })} error={!!errors.class} helperText={errors.class?.message} />
        <TextField margin="dense" fullWidth label="المدرسة" {...register('school', { required:true })} error={!!errors.school} helperText={errors.school?.message} />
      </DialogContent>
      <DialogActions>
        <Button onClick={reset}>إلغاء</Button>
        <Button variant="contained" onClick={handleSubmit(onSave)}>حفظ</Button>
      </DialogActions>
    </Dialog>
  );
}
