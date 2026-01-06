import db from '../db/index.js';

export const getReliefsByCase = async (req, res) => {
  const { id } = req.params;

  try {
    // Check if reliefs table exists
    const [tableCheck] = await db.query(
      `SELECT COUNT(*) as count 
       FROM information_schema.tables 
       WHERE table_schema = DATABASE() 
       AND table_name = 'reliefs'`
    );

    if (tableCheck[0].count === 0) {
      // Table doesn't exist → return empty array (NOT error)
      return res.json([]);
    }

    // Get columns of reliefs table
    const [columns] = await db.query(
      `SELECT COLUMN_NAME 
       FROM information_schema.COLUMNS 
       WHERE TABLE_SCHEMA = DATABASE() 
       AND TABLE_NAME = 'reliefs'`
    );

    const columnNames = columns.map(col => col.COLUMN_NAME);

    let query = '';
    let params = [id];

    // Detect correct case id column
    if (columnNames.includes('case_id')) {
      query = 'SELECT * FROM reliefs WHERE case_id = ?';
    } else if (columnNames.includes('caseId')) {
      query = 'SELECT * FROM reliefs WHERE caseId = ?';
    } else {
      // No matching column → return empty
      return res.json([]);
    }

    const [rows] = await db.query(query, params);

    // Always return array (even if empty)
    res.json(rows || []);
  } catch (err) {
    console.error('Error fetching reliefs:', err);
    // Do NOT crash frontend – just return empty
    res.json([]);
  }
};
