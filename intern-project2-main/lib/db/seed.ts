import {drizzle} from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as bcrypt from 'bcryptjs';
import * as schema from './schema';
import {users} from './schema';
import * as dotenv from 'dotenv';

dotenv.config();
const connectionString = process.env.DATABASE_URL!;
const sql = postgres(connectionString, {max: 1});
const db = drizzle(sql, {schema});

async function seed() {
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin', salt);

        await db.insert(users).values({
            email: 'admin@admin.com',
            passwordHash: hashedPassword,
        }).onConflictDoNothing({
            target: users.email,
        });

        console.log('Seed completed successfully');
    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        await sql.end();
    }
}

seed();