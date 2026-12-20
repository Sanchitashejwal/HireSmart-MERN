import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import { protect, allowRoles } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const router = Router();
router.get('/', asyncHandler(async (req, res) => {
  const { search = '', department = '' } = req.query;
  const filter = { status: 'open' };
  if (search) filter.$or = [{ title: new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') }, { description: new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') }];
  if (department) filter.department = department;
  const jobs = await Job.find(filter).populate('createdBy', 'name').sort({ createdAt: -1 });
  res.json(jobs);
}));
router.get('/mine', protect, allowRoles('recruiter'), asyncHandler(async (req, res) => {
  res.json(await Job.find({ createdBy: req.user._id }).sort({ createdAt: -1 }));
}));
router.post('/', protect, allowRoles('recruiter'), [
  body('title').trim().notEmpty().withMessage('Job title is required.'),
  body('department').trim().notEmpty().withMessage('Department is required.'),
  body('location').trim().notEmpty().withMessage('Location is required.'),
  body('description').isLength({ min: 30 }).withMessage('Description must contain at least 30 characters.')
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  const job = await Job.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(job);
}));
router.patch('/:id/status', protect, allowRoles('recruiter'), asyncHandler(async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, createdBy: req.user._id });
  if (!job) return res.status(404).json({ message: 'Job not found.' });
  if (!['open', 'closed'].includes(req.body.status)) return res.status(400).json({ message: 'Invalid job status.' });
  job.status = req.body.status;
  await job.save();
  res.json(job);
}));
router.get('/:id', asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate('createdBy', 'name');
  if (!job) return res.status(404).json({ message: 'Job not found.' });
  res.json(job);
}));
export default router;
