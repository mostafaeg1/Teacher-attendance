import mongoose from 'mongoose';

interface ISession extends mongoose.Document {
  courseId: mongoose.Schema.Types.ObjectId;
  qrCode?: string;
  date: Date;
}
const SessionSchema = new mongoose.Schema<ISession>({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  date: { type: Date, required: true },
});


const Session = mongoose.model<ISession>('Session', SessionSchema);
export default Session;
