// controllers/teacher.controller.ts
import { Request, Response } from 'express';
import { TeacherService } from '../services/teacherService';
import RegisterTeacherDTO from '../interfaces/dtos/RegisterTeacherDto';

export class TeacherController {
  constructor(private teacherService: TeacherService) {}

  // POST /teachers/register
  register = async (req: Request, res: Response) => {
    const dto: RegisterTeacherDTO = req.body;

    try {
      const result = await this.teacherService.register(dto);
      console.log(result);
      res.status(result!.statusCode).json({ data: result!.data });
    } catch (err) {
      res.status(500).json({ message: 'Internal server error' });
    }
  };

    // You can add other endpoints here, e.g., email verification
    verifyEmail = async (req: Request, res: Response) => {
      const { email, code } = req.body;
      try {
        const result = await this.teacherService.verifyEmail(email, code);
        res.status(result.statusCode).json({ data: result.data });
      } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
      }
    };
}
