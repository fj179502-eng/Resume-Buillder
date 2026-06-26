import pool from "../config/db.js";

export const addJob = async (req, res) => {
    try {
        const { company, title, description, skills_required, location } = req.body;
        if (!company || !title || !description || !skills_required || !location) {
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`INSERT INTO jobs(company,title,description,skills_required,location)VALUES($1,$2,$3,$4,$5)RETURNING *`, [company, title, description, skills_required, location]);
        return res.status(200).json({ message: "Job Add successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("database Error");
    }
}

export const getAllJob = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM jobs`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getJob = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM jobs WHERE job_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found")
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const updateJob = async (req, res) => {
    try {
        const { id } = req.params;
        const { company, title, description, skills_required, location } = req.body;
        if (!company || !title || !description || !skills_required || !location) {
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`UPDATE jobs SET company=$1,title=$2,description=$3,skills_required=$4,location=$5 WHERE job_id=$6 RETURNING *`, [company, title, description, skills_required, location, id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json({ message: "Job Update successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("database Error");
    }
}

export const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM jobs WHERE job_id=$1 RETURNING *`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found")
        }
        return res.status(200).json({ message: "Job Delete successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}