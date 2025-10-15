import express from 'express';
import PermissionRole from '../models/PermissionRole.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const roles = await PermissionRole.find().populate('assignedGroups');
    res.json(roles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const id = await PermissionRole.countDocuments() + 1;
    const role = new PermissionRole({ ...req.body, id });
    await role.save();
    res.status(201).json(role);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const role = await PermissionRole.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true }
    );
    if (!role) return res.status(404).json({ error: 'Role not found' });
    res.json(role);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const role = await PermissionRole.findOneAndDelete({ id: req.params.id });
    if (!role) return res.status(404).json({ error: 'Role not found' });
    res.json({ message: 'Role deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
