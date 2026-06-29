import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';
import path from 'path';
const runMigration = async () => {
    console.log('Starting migration...');
    try {
        const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/aion';
        const migrationClient = postgres(connectionString, { max: 1 });
        const db = drizzle(migrationClient);
        await migrate(db, {
            migrationsFolder: path.resolve(process.cwd(), './drizzle'),
        });
        console.log('Migration completed successfully!');
        process.exit(0);
    }
    catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
};
runMigration();
