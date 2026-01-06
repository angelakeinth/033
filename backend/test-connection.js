import pool from './config/database.js';
import dotenv from 'dotenv';

dotenv.config();

async function testConnection() {
  try {
    console.log('Testing database connection...');
    console.log('Host:', process.env.DB_HOST || 'localhost');
    console.log('Database:', process.env.DB_NAME || 'barangay_blotter');
    console.log('User:', process.env.DB_USER || 'root');
    
    const [rows] = await pool.execute('SELECT 1 as test');
    console.log('✅ Database connection successful!');
    console.log('Test query result:', rows);
    
    // Check if tables exist
    const [tables] = await pool.execute(
      "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = ?",
      [process.env.DB_NAME || 'barangay_blotter']
    );
    
    console.log('\n📊 Existing tables:');
    if (tables.length === 0) {
      console.log('⚠️  No tables found. Please run the schema.sql file.');
    } else {
      tables.forEach(table => {
        console.log(`  - ${table.TABLE_NAME}`);
      });
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection failed!');
    console.error('Error:', error.message);
    console.error('\n💡 Make sure:');
    console.error('  1. XAMPP MySQL is running');
    console.error('  2. Database "barangay_blotter" exists');
    console.error('  3. .env file has correct credentials');
    console.error('  4. Default XAMPP MySQL credentials: root (no password)');
    process.exit(1);
  }
}

testConnection();

