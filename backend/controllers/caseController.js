import pool from '../config/database.js';

// Helper function to detect correct respondent column
let respondentColumnCache = null;
const getRespondentColumn = async () => {
  if (respondentColumnCache) return respondentColumnCache;

  try {
    const [respondentCheck] = await pool.execute(
      `SELECT COLUMN_NAME 
       FROM information_schema.COLUMNS 
       WHERE TABLE_SCHEMA = DATABASE() 
       AND TABLE_NAME = 'cases' 
       AND COLUMN_NAME = 'respondent_name'`
    );

    if (respondentCheck.length > 0) {
      respondentColumnCache = 'respondent';
    } else {
      const [accusedCheck] = await pool.execute(
        `SELECT COLUMN_NAME 
         FROM information_schema.COLUMNS 
         WHERE TABLE_SCHEMA = DATABASE() 
         AND TABLE_NAME = 'cases' 
         AND COLUMN_NAME = 'accused_name'`
      );
      respondentColumnCache = accusedCheck.length > 0 ? 'accused' : 'accused';
      if (!accusedCheck.length) console.warn('Warning: No respondent/accused column found');
    }
  } catch (error) {
    console.error('Error checking column names:', error);
    respondentColumnCache = 'accused';
  }

  return respondentColumnCache;
};

// ===============================
// GET ALL CASES
// ===============================
export const getAllCases = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const columnType = await getRespondentColumn();
    const nameCol = columnType === 'respondent' ? 'respondent_name' : 'accused_name';
    const addressCol = columnType === 'respondent' ? 'respondent_address' : 'accused_address';
    const contactCol = columnType === 'respondent' ? 'respondent_contact' : 'accused_contact';

    let query = `
      SELECT 
        id,
        case_number,
        complainant_name,
        complainant_address,
        complainant_contact,
        ${nameCol} AS respondent_name,
        ${addressCol} AS respondent_address,
        ${contactCol} AS respondent_contact,
        incident_date,
        incident_location,
        incident_description,
        evidence,
        status,
        created_at,
        created_by
      FROM cases
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      query += ` AND (
        case_number LIKE ? OR
        complainant_name LIKE ? OR
        ${nameCol} LIKE ?
      )`;
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [cases] = await pool.execute(query, params);

    const countQuery = `
      SELECT COUNT(*) as total
      FROM cases
      WHERE 1=1
      ${search ? ` AND (case_number LIKE ? OR complainant_name LIKE ? OR ${nameCol} LIKE ?)` : ''}
      ${status ? ' AND status = ?' : ''}
    `;
    const countParams = [];
    if (search) {
      const searchTerm = `%${search}%`;
      countParams.push(searchTerm, searchTerm, searchTerm);
    }
    if (status) countParams.push(status);

    const [countResult] = await pool.execute(countQuery, countParams);

    res.json({
      cases,
      total: countResult[0].total,
      page: Number(page),
      limit: Number(limit)
    });
  } catch (error) {
    console.error('Get all cases error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ===============================
// GET CASE BY ID
// ===============================
export const getCaseById = async (req, res) => {
  try {
    const { id } = req.params;

    const columnType = await getRespondentColumn();
    const nameCol = columnType === 'respondent' ? 'respondent_name' : 'accused_name';
    const addressCol = columnType === 'respondent' ? 'respondent_address' : 'accused_address';
    const contactCol = columnType === 'respondent' ? 'respondent_contact' : 'accused_contact';

    const [cases] = await pool.execute(
      `SELECT 
        id,
        case_number,
        complainant_name,
        complainant_address,
        complainant_contact,
        ${nameCol} AS respondent_name,
        ${addressCol} AS respondent_address,
        ${contactCol} AS respondent_contact,
        incident_date,
        incident_location,
        incident_description,
        evidence,
        status,
        created_at,
        created_by
      FROM cases WHERE id = ?`,
      [id]
    );

    if (!cases.length) return res.status(404).json({ message: 'Case not found' });

    res.json(cases[0]);
  } catch (error) {
    console.error('Get case by id error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ===============================
// CREATE CASE
// ===============================
export const createCase = async (req, res) => {
  try {
    const {
      complainantName,
      complainantAddress,
      complainantContact,
      respondentName,
      respondentAddress,
      respondentContact,
      incidentDate,
      incidentLocation,
      incidentDescription,
      evidence
    } = req.body;

    if (!complainantName || !respondentName || !incidentDate) {
      return res.status(400).json({ message: 'Complainant, Respondent, and Incident Date are required.' });
    }

    const [lastCase] = await pool.execute('SELECT case_number FROM cases ORDER BY id DESC LIMIT 1');
    let caseNumber = 'BB-000001';
    if (lastCase.length) {
      const lastNum = parseInt(lastCase[0].case_number.split('-')[1]) || 0;
      caseNumber = `BB-${String(lastNum + 1).padStart(6, '0')}`;
    }

    const columnType = await getRespondentColumn();
    const nameCol = columnType === 'respondent' ? 'respondent_name' : 'accused_name';
    const addressCol = columnType === 'respondent' ? 'respondent_address' : 'accused_address';
    const contactCol = columnType === 'respondent' ? 'respondent_contact' : 'accused_contact';

    const [result] = await pool.execute(
      `INSERT INTO cases (
        case_number,
        complainant_name, complainant_address, complainant_contact,
        ${nameCol}, ${addressCol}, ${contactCol},
        incident_date, incident_location, incident_description,
        evidence, status, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        caseNumber,
        complainantName,
        complainantAddress || null,
        complainantContact || null,
        respondentName,
        respondentAddress || null,
        respondentContact || null,
        incidentDate,
        incidentLocation || null,
        incidentDescription || null,
        evidence || null,
        'Pending',
        req.user.id
      ]
    );

    await pool.execute(
      'INSERT INTO notifications (user_id, type, title, message, related_id) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, 'case_created', 'New Case Created', `Case ${caseNumber} has been created`, result.insertId]
    );

    const [newCase] = await pool.execute(
      `SELECT 
        id,
        case_number,
        complainant_name,
        complainant_address,
        complainant_contact,
        ${nameCol} AS respondent_name,
        ${addressCol} AS respondent_address,
        ${contactCol} AS respondent_contact,
        incident_date,
        incident_location,
        incident_description,
        evidence,
        status,
        created_at,
        created_by
      FROM cases WHERE id = ?`,
      [result.insertId]
    );

    res.status(201).json(newCase[0]);
  } catch (error) {
    console.error('Create case error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ===============================
// UPDATE CASE
// ===============================
export const updateCase = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      complainantName,
      complainantAddress,
      complainantContact,
      respondentName,
      respondentAddress,
      respondentContact,
      incidentDate,
      incidentLocation,
      incidentDescription,
      evidence,
      status
    } = req.body;

    const columnType = await getRespondentColumn();
    const nameCol = columnType === 'respondent' ? 'respondent_name' : 'accused_name';
    const addressCol = columnType === 'respondent' ? 'respondent_address' : 'accused_address';
    const contactCol = columnType === 'respondent' ? 'respondent_contact' : 'accused_contact';

    const updateFields = [];
    const params = [];

    if (complainantName !== undefined) { updateFields.push('complainant_name = ?'); params.push(complainantName || null); }
    if (complainantAddress !== undefined) { updateFields.push('complainant_address = ?'); params.push(complainantAddress || null); }
    if (complainantContact !== undefined) { updateFields.push('complainant_contact = ?'); params.push(complainantContact || null); }
    if (respondentName !== undefined) { updateFields.push(`${nameCol} = ?`); params.push(respondentName || null); }
    if (respondentAddress !== undefined) { updateFields.push(`${addressCol} = ?`); params.push(respondentAddress || null); }
    if (respondentContact !== undefined) { updateFields.push(`${contactCol} = ?`); params.push(respondentContact || null); }
    if (incidentDate !== undefined) { updateFields.push('incident_date = ?'); params.push(incidentDate || null); }
    if (incidentLocation !== undefined) { updateFields.push('incident_location = ?'); params.push(incidentLocation || null); }
    if (incidentDescription !== undefined) { updateFields.push('incident_description = ?'); params.push(incidentDescription || null); }
    if (evidence !== undefined) { updateFields.push('evidence = ?'); params.push(evidence || null); }
    if (status !== undefined) { updateFields.push('status = ?'); params.push(status); }

    if (!updateFields.length) return res.status(400).json({ message: 'No fields to update' });

    params.push(id);
    await pool.execute(`UPDATE cases SET ${updateFields.join(', ')} WHERE id = ?`, params);

    if (status) {
      const [caseData] = await pool.execute('SELECT case_number FROM cases WHERE id = ?', [id]);
      await pool.execute(
        'INSERT INTO notifications (user_id, type, title, message, related_id) VALUES (?, ?, ?, ?, ?)',
        [req.user.id, 'status_updated', 'Case Status Updated', `Case ${caseData[0].case_number} status changed to ${status}`, id]
      );
    }

    const [updatedCase] = await pool.execute(
      `SELECT 
        id,
        case_number,
        complainant_name,
        complainant_address,
        complainant_contact,
        ${nameCol} AS respondent_name,
        ${addressCol} AS respondent_address,
        ${contactCol} AS respondent_contact,
        incident_date,
        incident_location,
        incident_description,
        evidence,
        status,
        created_at,
        created_by
      FROM cases WHERE id = ?`,
      [id]
    );

    res.json(updatedCase[0]);
  } catch (error) {
    console.error('Update case error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ===============================
// DELETE CASE
// ===============================
export const deleteCase = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM cases WHERE id = ?', [id]);
    res.json({ message: 'Case deleted successfully' });
  } catch (error) {
    console.error('Delete case error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ===============================
// DASHBOARD STATS
// ===============================
export const getDashboardStats = async (req, res) => {
  try {
    const [totalCases] = await pool.execute('SELECT COUNT(*) as total FROM cases');
    const [pendingCases] = await pool.execute("SELECT COUNT(*) as total FROM cases WHERE status = 'Pending'");
    const [openCases] = await pool.execute("SELECT COUNT(*) as total FROM cases WHERE status = 'Open'");
    const [closedCases] = await pool.execute("SELECT COUNT(*) as total FROM cases WHERE status = 'Closed'");

    const columnType = await getRespondentColumn();
    const nameCol = columnType === 'respondent' ? 'respondent_name' : 'accused_name';
    const addressCol = columnType === 'respondent' ? 'respondent_address' : 'accused_address';
    const contactCol = columnType === 'respondent' ? 'respondent_contact' : 'accused_contact';

    const [recentCases] = await pool.execute(`
      SELECT 
        id,
        case_number,
        complainant_name,
        complainant_address,
        complainant_contact,
        ${nameCol} AS respondent_name,
        ${addressCol} AS respondent_address,
        ${contactCol} AS respondent_contact,
        incident_date,
        incident_location,
        incident_description,
        evidence,
        status,
        created_at,
        created_by
      FROM cases ORDER BY created_at DESC LIMIT 5
    `);

    res.json({
      total: totalCases[0].total,
      pending: pendingCases[0].total,
      open: openCases[0].total,
      closed: closedCases[0].total,
      recentCases
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ===============================
// ANALYTICS
// ===============================
export const getAnalytics = async (req, res) => {
  try {
    const [statusDist] = await pool.execute('SELECT status, COUNT(*) as count FROM cases GROUP BY status');
    const [monthlyStats] = await pool.execute(`
      SELECT DATE_FORMAT(created_at, '%Y-%m') as month, COUNT(*) as count
      FROM cases
      GROUP BY DATE_FORMAT(created_at, '%Y-%m')
      ORDER BY month DESC
      LIMIT 12
    `);
    res.json({ statusDistribution: statusDist, monthlyStatistics: monthlyStats });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ===============================
// RELIEFS
// ===============================
export const createReliefs = async (req, res) => {
  try {
    const caseId = req.params.id;
    const { relief, relief_text, description, text } = req.body;

    // Determine the relief text
    const reliefValue = relief || relief_text || description || text;
    if (!reliefValue || reliefValue.trim() === '') {
      return res.status(400).json({ message: 'Relief text is required' });
    }

    // Insert into reliefs table
    const [result] = await pool.execute(
      'INSERT INTO reliefs (case_id, description) VALUES (?, ?)',
      [caseId, reliefValue.trim()]
    );

    // Fetch the newly created relief
    const [newRelief] = await pool.execute(
      'SELECT id, case_id, description, created_at FROM reliefs WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json(newRelief[0]);
  } catch (error) {
    console.error('Error creating relief:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
// GET RELIEFS FOR A CASE
// GET /api/cases/:id/reliefs
// ===============================
export const getCaseReliefs = async (req, res) => {
  try {
    const caseId = req.params.id;

    // Fetch all reliefs for the given case
    const [reliefs] = await pool.execute(
      'SELECT id, description, created_at FROM reliefs WHERE case_id = ?',
      [caseId]
    );

    // Return as an array
    res.json(Array.isArray(reliefs) ? reliefs : []);
  } catch (error) {
    console.error('Error fetching reliefs:', error);
    res.status(500).json({ message: 'Server error fetching reliefs' });
  }
};