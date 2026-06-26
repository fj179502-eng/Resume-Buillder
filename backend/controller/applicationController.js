import pool from "../config/db.js";

export const addApplication = async (req, res) => {
    try {
        console.log(req.user);
        const user_id = req.user.user_id;
        const { job_id, status } = req.body;
        if (!user_id || !job_id || !status) {
            return res.status(400).json("All fields are required")
        }
        const result = await pool.query(`INSERT INTO applications(user_id,job_id,status)VALUES($1,$2,$3) RETURNING *`, [user_id, job_id, status]);
        return res.status(200).json({ message: "Application Add Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllApplication = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM applications`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getApplication = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM applications WHERE application_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateApplication = async (req, res) => {
    try {
        console.log(req.user);
        const user_id = req.user.user_id;
        const { id } = req.params;
        const { job_id, status } = req.body;
        if (!user_id || !job_id || !status) {
            return res.status(400).json("All fields are required")
        }
        const result = await pool.query(`UPDATE applications SET user_id=$1,job_id=$2,status=$3 WHERE application_id=$4 RETURNING *`, [user_id, job_id, status, id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found")
        }
        return res.status(200).json({ message: "Application Update Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM applications WHERE application_id=$1 RETURNING *`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json({ message: "Application delete successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}
