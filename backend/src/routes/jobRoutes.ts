import express from 'express';
import { createJob, getJobs, applyJob, deleteJob, approveJob, getJobApplicants } from '../controllers/jobController';
import { authMiddleware } from '../middleware/authMiddleware';
import { validate } from '../middleware/validateRequest';
import { createJobSchema, applyJobSchema } from '../utils/validationSchemas';

const router = express.Router();

router.post('/create', authMiddleware, validate(createJobSchema), createJob);
router.get('/', authMiddleware, getJobs);
router.post('/apply', authMiddleware, validate(applyJobSchema), applyJob);
router.put('/approve/:id', authMiddleware, approveJob);
router.delete('/:id', authMiddleware, deleteJob);
router.get('/:id/applicants', authMiddleware, getJobApplicants);

export default router;
