import express from 'express';
import PermissionGroup from '../models/PermissionGroup.js';

const router = express.Router();

// Get all groups
router.get('/', async (req, res) => {
  try {
    const groups = await PermissionGroup.find()
      .populate('members', 'name email')
      .populate('relatedPermissionRoles');
    res.json(groups);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get group by ID
router.get('/:id', async (req, res) => {
  try {
    const group = await PermissionGroup.findOne({ id: req.params.id })
      .populate('members', 'name email department jobTitle')
      .populate('relatedPermissionRoles');
    if (!group) return res.status(404).json({ error: 'Group not found' });
    res.json(group);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create group
router.post('/', async (req, res) => {
  try {
    const id = await PermissionGroup.countDocuments() + 1;
    const group = new PermissionGroup({ ...req.body, id });
    await group.save();
    res.status(201).json(group);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update group
router.put('/:id', async (req, res) => {
  try {
    const group = await PermissionGroup.findOneAndUpdate(
      { id: req.params.id },
      { ...req.body, lastModified: new Date() },
      { new: true }
    );
    if (!group) return res.status(404).json({ error: 'Group not found' });
    res.json(group);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete group
router.delete('/:id', async (req, res) => {
  try {
    const group = await PermissionGroup.findOneAndDelete({ id: req.params.id });
    if (!group) return res.status(404).json({ error: 'Group not found' });
    res.json({ message: 'Group deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
