import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import { getCaseById } from '../controllers/caseController.js';
import db from '../config/database.js'; // fixed import

const router = express.Router();

router.get('/:id/print', verifyToken, async (req, res) => {
  try {
    const caseId = req.params.id;
    const caseData = await getCaseById(caseId);

    if (!caseData) {
      return res.status(404).json({ message: 'Case not found' });
    }

    // Fetch reliefs for this case
    const [reliefs] = await db.query(
      'SELECT id, description FROM reliefs WHERE case_id = ?',
      [caseId]
    );

    res.json({
      ...caseData,
      reliefs: reliefs || []
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
