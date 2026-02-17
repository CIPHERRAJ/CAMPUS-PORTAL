import { Job, IJob } from '../models/Job';
import { User } from '../models/User';
import { Application } from '../models/Application'; // We'll use this for applications now
import { AppError } from '../middleware/errorHandler';

export class JobService {
    async createJob(jobData: Partial<IJob>, companyId: string) {
        const company = await User.findById(companyId);
        if (!company) throw new AppError('Company not found', 404);

        const job = await Job.create({
            ...jobData,
            companyId: companyId as any,
            companyName: company.name,
            postedAt: new Date(),
        });
        return job;
    }

    async getJobs(userRole: string, userId: string) {
        if (userRole === 'company') {
            return await Job.find({ companyId: userId as any }).sort({ postedAt: -1 });
        }

        if (userRole === 'student') {
            const student = await User.findById(userId);
            if (!student) throw new AppError('Student not found', 404);

            // Find all approved jobs
            const jobs = await Job.find({ isApproved: true }).sort({ postedAt: -1 });

            // Filter logically in JS or simpler query. 
            // Eligibility checking might be complex in Mongo query, doing it in memory for now to match logic
            return jobs.filter(job => {
                const cgpaMet = (student.cgpa || 0) >= job.minCGPA;
                const branchMet = job.eligibleBranches.length === 0 || job.eligibleBranches.includes(student.branch || '');
                return cgpaMet && branchMet;
            });
        }

        // Admin
        return await Job.find().sort({ postedAt: -1 });
    }

    async approveJob(jobId: string) {
        const job = await Job.findByIdAndUpdate(jobId, { isApproved: true }, { new: true });
        if (!job) throw new AppError('Job not found', 404);
        return job;
    }

    async deleteJob(jobId: string) {
        const job = await Job.findByIdAndDelete(jobId);
        if (!job) throw new AppError('Job not found', 404);
        return job;
    }

    async applyJob(jobId: string, studentId: string, resumePath?: string) {
        const job = await Job.findById(jobId);
        if (!job) throw new AppError('Job not found', 404);

        const existingApplication = await Application.findOne({ jobId: jobId as any, studentId: studentId as any });
        if (existingApplication) {
            throw new AppError('Already applied', 400);
        }

        // Save Resume Path to User Profile if provided
        if (resumePath) {
            await User.findByIdAndUpdate(studentId, { resume: resumePath });
        }

        // Create Application
        const application = await Application.create({
            jobId: jobId as any,
            studentId: studentId as any,
            status: 'pending'
        });

        return application;
    }

    async getJobApplicants(jobId: string, userId: string, userRole: string) {
        const job = await Job.findById(jobId);
        if (!job) throw new AppError('Job not found', 404);

        if (userRole === 'company' && job.companyId.toString() !== userId) {
            throw new AppError('Unauthorized', 403);
        }

        // Find applications for this job
        const applications = await Application.find({ jobId: jobId as any }).populate('studentId', '-password');
        return applications.map(app => app.studentId);
    }
}
