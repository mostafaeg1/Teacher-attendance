import teacherModel from '../models/teacherModel';
import { ITeacherRepository } from '../interfaces/ITeacherRepository';

export class MongooseTeacherRepository implements ITeacherRepository {
  async findByEmail(email: string) {
    return teacherModel.find({ email });
  }

  async save(teacher: any) {
    const newTeacher = new teacherModel(teacher);
    return newTeacher.save();
  }

  async update(email: string, updateData: Partial<any>) {
    // Find the teacher by email and update the fields
    // { new: true } returns the updated document
    return teacherModel.findOneAndUpdate({ email }, updateData, { new: true });
  }
}
