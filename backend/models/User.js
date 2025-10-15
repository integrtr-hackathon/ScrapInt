import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  id: { type: Number, unique: true, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  department: String,
  jobTitle: String,
  location: String,
  country: String,
  groupIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'PermissionGroup' }]
}, { timestamps: true });

export default mongoose.model('User', userSchema);
