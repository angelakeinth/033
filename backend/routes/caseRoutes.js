import express from 'express';
import db from '../config/database.js';
import {
  getAllCases,
  getCaseById,
  createCase,
  updateCase,
  deleteCase,
  getDashboardStats,
  getAnalytics,
  getCaseReliefs,
  createReliefs
} from '../controllers/caseController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Dashboard & Analytics
router.get('/dashboard/stats', verifyToken, getDashboardStats);
router.get('/analytics', verifyToken, getAnalytics);

// Case CRUD
router.get('/', verifyToken, getAllCases);
router.get('/:id', verifyToken, getCaseById);
router.post('/', verifyToken, createCase);
router.put('/:id', verifyToken, updateCase);
router.delete('/:id', verifyToken, deleteCase);

// =========================
// RELIEFS – FIXED
// =========================
router.get('/:id/reliefs', verifyToken, getCaseReliefs);
router.post('/:id/reliefs', verifyToken, createReliefs);
// =========================

export default router;
