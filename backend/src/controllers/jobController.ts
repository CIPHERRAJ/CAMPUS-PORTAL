import { Request, Response, NextFunction } from 'express';
import { JobService } from '../services/jobService';
import fs from 'fs';
import path from 'path';

const jobService = new JobService();

export const createJob = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // @ts-ignore
    const companyId = req.user.id;
    const job = await jobService.createJob(req.body, companyId);
    res.status(201).json({ message: 'Job posted successfully. Pending admin approval.', job });
  } catch (error) {
    next(error);
  }
};

export const getJobs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // @ts-ignore
    const { role, id } = req.user;
    const jobs = await jobService.getJobs(role, id);
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

export const approveJob = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await jobService.approveJob(id);
    res.json({ message: 'Job approved successfully' });
  } catch (error) {
    next(error);
  }
};

export const deleteJob = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await jobService.deleteJob(id);
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const applyJob = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { jobId, resume, resumeName } = req.body;
    // @ts-ignore
    const studentId = req.user.id;

    let resumePath: string | undefined;

    // Handle Resume Upload
    if (resume && resumeName) {
      const matches = resume.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (matches) {
        const buffer = Buffer.from(matches[2], 'base64');
        const fileName = `${studentId}-${Date.now()}-${resumeName}`;

        // Ensure directory exists
        const uploadDir = path.join(__dirname, '../../uploads/resumes');
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }

        const filePath = path.join(uploadDir, fileName);
        fs.writeFileSync(filePath, buffer);

        resumePath = `/uploads/resumes/${fileName}`;
      }
    }

    await jobService.applyJob(jobId, studentId, resumePath);
    res.json({ message: 'Applied successfully' });
  } catch (error) {
    next(error);
  }
};

export const getJobApplicants = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    // @ts-ignore
    const { id: userId, role } = req.user;

    const applicants = await jobService.getJobApplicants(id, userId, role);
    res.json(applicants);
  } catch (error) {
    next(error);
  }
};