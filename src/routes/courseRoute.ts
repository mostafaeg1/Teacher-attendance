import express from 'express';
import { validateJWT } from '../middlewares/validateJWT';
import { createCourse } from '../services/courseService';

const router = express.Router();

router.post('/', validateJWT, async (req, res) => {
  // Course creation logic to be implemented
  const teacherId = req.teacher?._id;
  req.body.teacherId = teacherId;
  const result = await createCourse(req.body);
  res.status(result.statusCode).json(result.data);
  return result;
});

export default router;
