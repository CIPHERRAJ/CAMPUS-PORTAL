import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User';
import { Job } from '../models/Job';
import { AppError } from '../middleware/errorHandler';

const SECRET_KEY = process.env.JWT_SECRET || 'secret';

export class UserService {
    async register(userData: Partial<IUser>) {
        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser) {
            throw new AppError('User already exists', 400);
        }

        const hashedPassword = await bcrypt.hash(userData.password!, 10);
        const user = await User.create({
            ...userData,
            password: hashedPassword,
            isApproved: userData.role === 'admin', // Admin auto-approved for now, or change logic
        });

        return user;
    }

    async login(email: string, password?: string) {
        const user = await User.findOne({ email });
        if (!user || !user.password) {
            throw new AppError('Invalid credentials', 400);
        }

        if (user.role !== 'admin' && !user.isApproved) {
            throw new AppError('Account pending approval', 403);
        }

        const isMatch = await bcrypt.compare(password!, user.password);
        if (!isMatch) {
            throw new AppError('Invalid credentials', 400);
        }

        const token = jwt.sign({ id: user._id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });

        // Return user info without password
        const userObj = user.toObject();
        delete userObj.password;

        return { token, user: { ...userObj, id: user._id } };
    }

    async getPendingUsers() {
        return await User.find({ isApproved: false, role: { $ne: 'admin' } }).select('-password');
    }

    async approveUser(userId: string) {
        const user = await User.findByIdAndUpdate(userId, { isApproved: true }, { new: true });
        if (!user) {
            throw new AppError('User not found', 404);
        }
        return user;
    }

    async rejectUser(userId: string) {
        const user = await User.findByIdAndDelete(userId);
        if (!user) {
            throw new AppError('User not found', 404);
        }
        return user;
    }

    async getSystemStats() {
        const students = await User.countDocuments({ role: 'student' });
        const companies = await User.countDocuments({ role: 'company' });
        const activeJobs = await Job.countDocuments({ isApproved: true }); // Only approved jobs? Or all? Controller said jobs.length

        return { students, companies, activeJobs };
    }
}
