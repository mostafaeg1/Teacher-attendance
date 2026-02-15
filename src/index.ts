import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import courseRoutes from './routes/courseRoute';
import * as cors from 'cors';
import { MongooseTeacherRepository } from './repositories/MongooseTeacherRepository ';
import { TeacherService } from './services/teacherService';
import { TeacherController } from './controllers/teacherController';
import { teacherRoutes  } from './routes/teacherRouter';

const app = express();
app.use(express.json());
app.use(cors.default());

const port = 3000;

mongoose
  .connect(process.env.DATABASE_URL || '')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
  });

  // 1️⃣ Repository (data access)
const teacherRepo = new MongooseTeacherRepository();


// 2️⃣ Service (business logic)
const teacherService = new TeacherService(teacherRepo);

// 3️⃣ Controller (HTTP request handling)
const teacherController = new TeacherController(teacherService);

// 4️⃣ Routes (wire controller to URLs)
app.use('/teachers', teacherRoutes(teacherController));



// app.use('/courses', courseRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
