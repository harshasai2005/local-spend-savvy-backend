import database from './database.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function migrate() {
  try {
    console.log('🔄 Starting database migration...');
    
    // Connect to database
    await database.connect();
    
    // Initialize tables
    await database.initTables();
    
    // Add any additional migration logic here
    console.log('✅ Database migration completed successfully');
    
    // Close connection
    await database.close();
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

// Run migration if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  migrate();
}

export default migrate;
