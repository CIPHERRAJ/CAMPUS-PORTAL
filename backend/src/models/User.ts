import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: 'student' | 'company' | 'admin';
  cgpa?: number;
  branch?: string;
  skills?: string[];
  resume?: string;
  isApproved: boolean;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'company', 'admin'], required: true },
  cgpa: { type: Number },
  branch: { type: String },
  skills: [{ type: String }],
  resume: { type: String },
  isApproved: { type: Boolean, default: false },
}, {
  timestamps: true,
  toJSON: {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret: any) {
      delete ret._id;
    }
  }
});

export const User = mongoose.model<IUser>('User', UserSchema);
