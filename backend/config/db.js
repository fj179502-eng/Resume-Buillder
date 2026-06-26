import pkg from "pg";
import dotenv from "dotenv";
dotenv.config();
const {Pool} =pkg;
const pool=new Pool({
    user:process.env.DB_USER||"postgres",
    host:process.env.DB_HOST||"localhost",
    password:process.env.DB_PASSWORD||"fasal.12",
    database: process.env.DB_NAME||"resume_builder2",
})
export default pool;