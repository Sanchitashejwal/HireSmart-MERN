import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import { protect, allowRoles } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const router = Router();
const uploadDir = path.resolve('uploads');
fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(file.originalname).toLowerCase()}`)
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === '.pdf' || ext === '.doc' || ext === '.docx') cb(null, true);
    else { const error = new Error('Only PDF, DOC and DOCX resumes are allowed.'); error.status = 400; cb(error); }
  }
});
router.post('/', protect, allowRoles('candidate'), upload.single('resume'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Please attach your resume.' });
  const job = await Job.findById(req.body.jobId);
  if (!job || job.status !== 'open') return res.status(404).json({ message: 'This job is no longer available.' });
  const application = await Application.create({
    job: job._id, candidate: req.user._id, coverLetter: req.body.coverLetter || '',
    resume: `/uploads/${req.file.filename}`
  });
  res.status(201).json(application);
}));
router.get('/mine', protect, allowRoles('candidate'), asyncHandler(async (req, res) => {
  res.json(await Application.find({ candidate: req.user._id }).populate('job', 'title department location').sort({ createdAt: -1 }));
}));
router.get('/recruiter', protect, allowRoles('recruiter'), asyncHandler(async (req, res) => {
  const jobs = await Job.find({ createdBy: req.user._id }).select('_id');
  res.json(await Application.find({ job: { $in: jobs.map(j => j._id) } })
    .populate('job', 'title').populate('candidate', 'name email').sort({ createdAt: -1 }));
}));
router.patch('/:id/status', protect, allowRoles('recruiter'), asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id).populate('job');
  if (!application || String(application.job.createdBy) !== String(req.user._id)) return res.status(404).json({ message: 'Application not found.' });
  const allowed = ['Under Review', 'Shortlisted', 'Rejected', 'Hired'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid application status.' });
  application.status = req.body.status;
  await application.save();
  res.json(application);
}));
export default router;
