import mongoose, { Document, Schema } from 'mongoose';

export interface IJob extends Document {
  companyId: mongoose.Schema.Types.ObjectId;
  companyName: string;
  title: string;
  description: string;
  skillsRequired: string[];
  minCGPA: number;
  eligibleBranches: string[];
  salary: string;
  deadline: Date;
  postedAt: Date;
  isApproved: boolean;
}

const JobSchema: Schema = new Schema({
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  companyName: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  skillsRequired: [{ type: String }],
  minCGPA: { type: Number, required: true },
  eligibleBranches: [{ type: String }],
  salary: { type: String, required: true },
  deadline: { type: Date, required: true },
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

export const Job = mongoose.model<IJob>('Job', JobSchema);
