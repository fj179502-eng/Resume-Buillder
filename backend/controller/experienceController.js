import pool from "../config/db.js";
export const addExperience = async (req, res) => {
    try {
        const { resume_id, company_name, job_title, start_date, end_date, description } = req.body;
        if (!resume_id || !company_name || !job_title || !start_date || !end_date || !description) {
            return res.status(400).json("All Fields are required");
        }
        const result = await pool.query(`INSERT INTO experiences(resume_id,company_name,job_title,start_date,end_date,description)VALUES($1,$2,$3,$4,$5,$6) RETURNING *`, [resume_id, company_name, job_title, start_date, end_date, description]);
        return res.status(200).json({ message: "Experience add successfully", data: result.rows[0] });

    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllExperience = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM experiences`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getExperience = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM experiences WHERE experience_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Databae Error");
    }
}

export const updateExperience = async (req, res) => {
    try {
        const { id } = req.params;
        const { resume_id, company_name, job_title, start_date, end_date, description } = req.body;
        if (!resume_id || !company_name || !job_title || !start_date || !end_date || !description) {
            return res.status(400).json("All Fields are required");
        }
        const result = await pool.query(`UPDATE experiences SET resume_id=$1, company_name=$2, job_title=$3, start_date=$4, end_date=$5, description=$6 WHERE experience_id=$7 RETURNING *`, [resume_id, company_name, job_title, start_date, end_date, description, id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json({ message: "Experience add successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteExperience = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM experiences WHERE experience_id=$1 RETURNING *`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json({ message: "Experience delete succesfully", data: result.rows });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Databae Error");
    }
}