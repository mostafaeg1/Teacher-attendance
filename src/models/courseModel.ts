import express from 'express';
import mongoose from 'mongoose';

export interface ICourse extends mongoose.Document {
  title: string;
  qrCode?: string;
  teacherId: mongoose.Types.ObjectId; // use Types.ObjectId, not Schema.Types.ObjectId
}

const CourseSchema = new mongoose.Schema<ICourse>({
  title: { type: String, required: true },
  qrCode: { type: String },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher',
    required: true,
  },
});

const Course = mongoose.model<ICourse>('Course', CourseSchema);
export default Course;
