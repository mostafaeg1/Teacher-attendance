import teacherModel from '../models/teacherModel';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

interface RegisterTeacherDTO {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface LoginTeacherDTO {
  email: string;
  password: string;
}

export const register = async ({
  firstName,
  lastName,
  email,
  password,
}: RegisterTeacherDTO) => {
  // Logic to register a new teacher
  const findTeacher = await teacherModel.find({ email: email });
  if (findTeacher.length > 0) {
    return { data: 'Email Already Existed ', statusCode: 400 };
  }

  const hashedPassword = await bcrypt.hash(password, 10); // Implement password hashing here

  const newTeacher = new teacherModel({
    firstName,
    lastName,
    email,
    password: hashedPassword,
  });

  await newTeacher.save();
  return { data: newTeacher, statusCode: 200 };
};

export const login = async ({ email, password }: LoginTeacherDTO) => {
  const findTeacher = await teacherModel.findOne({
    email: email,
  });

  if (!findTeacher) {
    return { data: 'Invalid email', statusCode: 400 };
  }

  const passwordMatch = await bcrypt.compare(password, findTeacher.password);

  if (!passwordMatch) {
    return { data: 'Invalid email or password', statusCode: 400 };
  }

  return { data: generateJwtToken({email,firstName:findTeacher.firstName,lastName:findTeacher.lastName }), statusCode: 200 };
};

const generateJwtToken = (data: any) => {
  return jwt.sign(data, 'Wh40h37yf7GpVoDnBcbvw1q9PE5e1NCC', {
    expiresIn: '7d',
  });
};
