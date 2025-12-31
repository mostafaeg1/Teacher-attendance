import mongoose from 'mongoose';

export interface ITeacher extends mongoose.Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const TeacherSchema = new mongoose.Schema<ITeacher>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const Teacher = mongoose.model<ITeacher>('Teacher', TeacherSchema);

export default Teacher;