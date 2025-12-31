import express from 'express';
import mongoose from 'mongoose';
import teacherRoutes from './routes/teacherRouter';

const app = express();
app.use(express.json());

const port = 3000;

mongoose
  .connect('mongodb://localhost:27017/attendanceApp')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
  });

app.use('/teachers', teacherRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
