import { z } from 'zod';

export const registerSchema = z.object({
    body: z.object({
        name: z.string().min(2, 'Name must be at least 2 characters'),
        email: z.string().email('Invalid email address'),
        password: z.string().min(6, 'Password must be at least 6 characters'),
        role: z.enum(['student', 'company', 'admin']),
        cgpa: z.number().min(0).max(10).optional(),
        branch: z.string().optional(),
    }),
});

export const loginSchema = z.object({
    body: z.object({
        email: z.string().email('Invalid email address'),
        password: z.string().min(1, 'Password is required'),
    }),
});

export const createJobSchema = z.object({
    body: z.object({
        title: z.string().min(2, 'Title is required'),
        description: z.string().min(10, 'Description must be at least 10 characters'),
        skillsRequired: z.string().or(z.array(z.string())), // Handle comma-separated string or array
        minCGPA: z.number().min(0).max(10).or(z.string().transform(Number)),
        eligibleBranches: z.string().or(z.array(z.string())),
        salary: z.string().min(1, 'Salary is required'),
        deadline: z.string().or(z.date()),
    }),
});

export const applyJobSchema = z.object({
    body: z.object({
        jobId: z.string().min(1, 'Job ID is required'),
        resume: z.string().optional(), // base64 string
        resumeName: z.string().optional(),
    }),
});
