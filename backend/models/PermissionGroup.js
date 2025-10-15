import mongoose from 'mongoose';

const criteriaSchema = new mongoose.Schema({
  category: { type: String, required: true }, // e.g., 'department', 'location', 'jobTitle'
  value: { type: String, required: true }
}, { _id: false });

const permissionGroupSchema = new mongoose.Schema({
  id: { type: Number, unique: true, required: true },
  groupName: { type: String, required: true },
  userType: { type: String, default: 'Employee' },
  type: { type: String, enum: ['Static', 'Dynamic'], default: 'Static' },
  isRbpOnly: { type: Boolean, default: false },
  activeMembershipCount: { type: Number, default: 0 },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  includeCriteria: [criteriaSchema],
  excludeCriteria: [criteriaSchema],
  relatedPermissionRoles: [{ type: mongoose.Schema.Types.ObjectId, ref: 'PermissionRole' }],
  lastModified: { type: Date, default: Date.now }
}, { timestamps: true });

permissionGroupSchema.pre('save', function(next) {
  this.activeMembershipCount = this.members.length;
  this.lastModified = new Date();
  next();
});

export default mongoose.model('PermissionGroup', permissionGroupSchema);
