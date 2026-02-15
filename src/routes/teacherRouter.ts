import express from 'express';
// import { login, register } from '../services/teacherService';
import { validateJWT } from '../middlewares/validateJWT';

const router = express.Router();

import { Router } from 'express';
import { TeacherController } from '../controllers/teacherController';

export function teacherRoutes(controller: TeacherController) {
  const router = Router();

  router.post('/register', controller.register);
  router.post('/verify-email', controller.verifyEmail);
  // router.post('/login', controller.login);

  return router;
}

// router.post('/login', async (req, res) => {
//   // Login logic to be implemented

//   try {
//     const result = await login(req.body);
//     res.status(result.statusCode).json(result.data);
//     return result;
//   } catch (error) {
//     res.status(500).json({ message: 'Internal Server Error' });
//   }
// });

// router.get('/', validateJWT, (req, res) => {
//   res.send('Teacher Route');
// });

// router.post('/register', async (req, res) => {
//   try {
//     const result = await register(req.body);
//     res.status(result.statusCode).json(result.data);
//     return result;
//   } catch (error) {
//     res.status(500).json({ message: 'Internal Server Error' });
//   }
// });

export default router;
