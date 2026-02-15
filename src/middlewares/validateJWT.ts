import { NextFunction, Request, Response } from 'express';

import jwt from 'jsonwebtoken';
import teacherModel from '../models/teacherModel';

// interface extendedRequest extends Request {
//   teacher?: any;
// }

// const validateJWT = (
//   req: extendedRequest,
//   res: Response,
//   next: NextFunction
// ) => {
//   const authorizationHeader = req.get('authorization');

//   if (!authorizationHeader) {
//     return res.status(401).json({ message: 'Authorization header missing' });
//   }

//   const token = authorizationHeader.split(' ')[1];

//   if (!token) {
//     return res.status(401).json({ message: 'Token missing' });
//   }

//   jwt.verify(token, 'Wh40h37yf7GpVoDnBcbvw1q9PE5e1NCC', async (err, paload) => {
//     if (err) {
//       return res.status(401).json({ message: 'Invalid token' });
//     }

//     if (!paload) {
//       return res.status(401).json({ message: 'Invalid token payload' });
//     }

//     const teacher = await teacherModel.findOne({
//       email: (paload as any).email,
//     });

//     req.teacher = teacher;
//     next();
//   });
// };

// export { validateJWT };

export const validateJWT = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.get('authorization');
  const token = authHeader?.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  try {
    // Verify the token
    const payload = jwt.verify(token, process.env.JWT_SECRET || '') as any;

    // Await the database lookup
    const teacher = await teacherModel.findOne({ email: payload.email });

    if (!teacher) return res.status(401).json({ message: 'Teacher not found' });

    req.teacher = teacher; // Now this is safe
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
