import  Mongoose   from "mongoose";


export interface IAttendance extends Mongoose.Document {
  sessionId: Mongoose.Schema.Types.ObjectId;
  studentId: Mongoose.Schema.Types.ObjectId;
  status: 'present' | 'absent';
}

const AttendanceSchema = new Mongoose.Schema<IAttendance>({
  sessionId: { type: Mongoose.Schema.Types.ObjectId, ref: 'Session', required: true },
  studentId: { type: Mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  status: { type: String, enum: ['present', 'absent'], required: true },
});

const Attendance = Mongoose.model<IAttendance>('Attendance', AttendanceSchema);
export default Attendance;
