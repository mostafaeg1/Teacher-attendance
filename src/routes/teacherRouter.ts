import express from 'express';
import { login, register } from '../services/teacherService';

const router = express.Router();

router.post('/register', async (req, res) => {
  const result = await register(req.body);
  res.status(result.statusCode).json(result.data);
  return result;
});

router.post('/login', async (req, res) => {
  // Login logic to be implemented
  const result = await login(req.body);
  res.status(result.statusCode).json(result.data);
  return result;
});

router.get('/', (req, res) => {
  res.send('Teacher Route');
});

export default router;
