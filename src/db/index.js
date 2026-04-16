import pkg from 'pg';
const { Pool } = pkg;

/**
 * 1. CREATE THE POOL
 * Same concept as MySQL pool
 */


const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    password: String(process.env.DB_PASSWORD), // ensure string
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 5432,
    max: 10, // connectionLimit equivalent
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
});

/**
 * 2. CONNECTION TESTER
 * Same as your MySQL connectDB
 */
export const connectDB = async () => {
    try {
        const client = await pool.connect();

        await client.query('SELECT 1'); // test query

        client.release(); // VERY IMPORTANT

        console.log("✅ PostgreSQL Database connected successfully.");
    } catch (error) {
        console.error("❌ PostgreSQL Database connection error:", error.message);
        throw new Error(`Database connection failed: ${error.message}`);
    }
};

/**
 * 3. QUERY HELPERS (like your db.query)
 */
const db = {
    /**
     * Run queries
     */
    query: async (sql, params) => {
        try {
            const result = await pool.query(sql, params);
            return result.rows; // PostgreSQL returns rows differently
        } catch (error) {
            console.error("Database query error:", error.message);
            throw error;
        }
    },

    /**
     * Access pool for transactions
     */
    pool: pool
};

export default db;