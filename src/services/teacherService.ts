import teacherModel from '../models/teacherModel';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import RegisterTeacherDto from '../interfaces/dtos/RegisterTeacherDto';
import { ITeacherRepository } from '../interfaces/ITeacherRepository';
import { generateVerificationCode } from '../utils/verificationCode';
import nodemailer from 'nodemailer';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

interface LoginTeacherDTO {
  email: string;
  password: string;
}

export class TeacherService {
  constructor(private teacherRepo: ITeacherRepository) {}

  async register({ name, email, password }: RegisterTeacherDto) {
    const existing = await this.teacherRepo.findByEmail(email);
    const code = generateVerificationCode();

    if (existing.length > 0) {
      if(existing[0].isverified){
        return { data: 'Email already exists', statusCode: 400 };
      }
      this.teacherRepo.update(email,{verificationcode:code})
      return { data:'verification code resent', statusCode:200};
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const teacherData = {
      name,
      email,
      password: hashedPassword,
      isverified: false,
      verificationcode: 'code',
      verificationcodeexpires: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes from now
    };

    const newTeacher = await this.teacherRepo.save(teacherData);

    return { data: newTeacher, statusCode: 200 };

  }

  async verifyEmail(email: string, code: string) {
    const teacher = await this.teacherRepo.findByEmail(email);

    if (teacher.length === 0) {
      return { data: 'Invalid email', statusCode: 400 };
    }

    const foundTeacher = teacher[0];

    if (foundTeacher.isverified) {
      return { data: 'Email already verified', statusCode: 400 };
    }

    if (
      foundTeacher.verificationcode !== code ||
      foundTeacher.verificationcodeexpires < new Date()
    ) {
      return { data: 'Invalid or expired verification code', statusCode: 400 };
    }

    await this.teacherRepo.update(email, {
      isverified: true,
      verificationcode: null,
      verificationcodeexpires: null,
    });

    return { data: 'Email verified successfully', statusCode: 200 };
  }


}

// export const register = async ({
//   firstName,
//   lastName,
//   email,
//   password,
// }: RegisterTeacherDTO) => {
//   // Logic to register a new teacher
//   const findTeacher = await teacherModel.find({ email: email });
//   if (findTeacher.length > 0) {
//     return { data: 'Email Already Existed ', statusCode: 400 };
//   }

//   const hashedPassword = await bcrypt.hash(password, 10); // Implement password hashing here

//   const newTeacher = new teacherModel({
//     firstName,
//     lastName,
//     email,
//     password: hashedPassword,
//   });

//   await newTeacher.save();
//   return {
//     data: generateJwtToken({
//       email,
//       name: newTeacher.name,
//     }),
//     statusCode: 200,
//   };
// };

// export const login = async ({ email, password }: LoginTeacherDTO) => {
//   const findTeacher = await teacherModel.findOne({
//     email: email,
//   });

//   if (!findTeacher) {
//     return { data: 'Invalid email', statusCode: 400 };
//   }

//   const passwordMatch = await bcrypt.compare(password, findTeacher.password);

//   if (!passwordMatch) {
//     return { data: 'Invalid email or password', statusCode: 400 };
//   }

//   return {
//     data: generateJwtToken({
//       email,
//       firstName: findTeacher.firstName,
//       lastName: findTeacher.lastName,
//     }),
//     statusCode: 200,
//   };
// };

const sendEmail = async (verificationCode: string, email: string) => {
  // Implement email sending logic here
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false, // true if 465
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"MyApp" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Verify your email',
      text: `Your verification code is: ${verificationCode}`,
    });

    return { message: 'Verification code sent to email' };
  } catch (error) {
    console.error(error);
    return { message: 'Error sending email' };
  }
};

const generateJwtToken = (data: any) => {
  return jwt.sign(data, process.env.JWT_SECRET || '', {
    expiresIn: '7d',
  });
};
