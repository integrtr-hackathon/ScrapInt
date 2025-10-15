import mongoose from 'mongoose';

const permissionRoleSchema = new mongoose.Schema({
  id: { type: Number, unique: true, required: true },
  roleName: { type: String, required: true },
  description: String,
  assignedGroups: [{ type: mongoose.Schema.Types.ObjectId, ref: 'PermissionGroup' }]
}, { timestamps: true });

export default mongoose.model('PermissionRole', permissionRoleSchema);
