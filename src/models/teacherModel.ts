import mongoose from 'mongoose';

export interface ITeacher extends mongoose.Document {
  name: string;
  email: string;
  password: string;
  isVerified?: boolean;
  verificationCode?: string;
  verificationCodeExpires?: Date;
}

const TeacherSchema = new mongoose.Schema<ITeacher>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isVerified: { type: Boolean, default: false },
  verificationCode: { type: String },
  verificationCodeExpires: { type: Date },
});

const Teacher = mongoose.model<ITeacher>('Teacher', TeacherSchema);

export default Teacher;
