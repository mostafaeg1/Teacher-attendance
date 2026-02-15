import { Request } from 'express';

declare global {
  namespace Express {
    // This "merges" your change into the existing Express Request interface
    interface Request {
      teacher?: any; 
    }
  }
}

export {};