import { Types } from 'mongoose';
import courseModel from '../models/courseModel';

interface CourseDto {
  title: string;
  teacherId: string | Types.ObjectId; // allow string, we will convert
}

const createCourse = async (courseData: CourseDto) => {
  // Ensure teacherId is a Types.ObjectId
  const teacherObjectId =
    typeof courseData.teacherId === 'string'
      ? new Types.ObjectId(courseData.teacherId)
      : courseData.teacherId;

  // Check if course already exists
  const courseFind = await courseModel.findOne({
    title: courseData.title,
    teacherId: teacherObjectId,
  });

  if (courseFind) {
    return { data: 'Course Already Existed', statusCode: 400 };
  }

  // Create new course
  const newCourse = new courseModel({
    title: courseData.title,
    teacherId: teacherObjectId,
  });

  await newCourse.save(); // actually save to DB

  return { data: newCourse, statusCode: 200 };
};

export { createCourse };
