import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { generateToken } from "../utils/generateToken.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { name, email, role, password } = req.body;
        if (!name || !email || !role || !password) {
            return res.status(400).json("All Fields are required");
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(`INSERT INTO users(name,email,role,password)VALUES($1,$2,$3,$4)RETURNING *`, [name, email, role, hashPassword]);
        return res.status(200).json({ message: "your registration successfully", token: generateToken(result.rows[0]) });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getuser = async (req, res) => {
    try {
        const user_id = req.user.user_id;
        const result = await pool.query(`SELECT user_id,name,email,role FROM users WHERE user_id=$1`, [user_id]
        );
        res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json("All fields arre required");
        }
        const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
        if (result.rows.length == 0) {
            return res.status(404).json("User is not found");
        }
        const user = result.rows[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json("Invalid Email or Password");
        }
        const token = jwt.sign(
            { user_id: user.user_id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            message: "Login Successfully", token: token, user: {
                user_id: user.user_id,
                name: user.name,
                email: user.email,
                role: user.role,
            }
        });

    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const { role } = req.user;
        const userRole = role ? role.toLowerCase() : "";
        if (userRole !== "admin") {
            return res.status(403).json("Access Denied");
        }
        const result = await pool.query(`SELECT user_id, name, email, role FROM users`);
        return res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}