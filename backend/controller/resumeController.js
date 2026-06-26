import pool from "../config/db.js";

export const addResume = async (req, res) => {
    try {
        console.log(req.user);
        const user_id = req.user.user_id;
        const { title, summary, template } = req.body;
        if (!user_id || !title || !summary || !template) {
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`INSERT INTO resumes (user_id,title,summary,template)VALUES($1,$2,$3,$4) RETURNING *`, [user_id, title, summary, template]);
        return res.status(200).json({ message: "Resume add succefully", data: result.rows[0] });

    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllResume = async (req, res) => {
    try {
        const { user_id, role } = req.user;
        const userRole = role ? role.toLowerCase() : "";
        let result;
        if (userRole === "admin") {
            result = await pool.query(`SELECT * FROM resumes`);
        } else {
            result = await pool.query(`SELECT * FROM resumes WHERE user_id=$1`, [user_id]);
        }
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getResume = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM resumes WHERE resume_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(401).json("Data is not found")
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateResume = async (req, res) => {
    try {
        console.log(req.user);
        const user_id = req.user.user_id;
        const { id } = req.params;
        const { title, summary, template } = req.body;
        if (!user_id || !title || !summary || !template) {
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`UPDATE resumes SET user_id=$1,title=$2,summary=$3,template=$4 WHERE resume_id=$5 RETURNING *`, [user_id, title, summary, template, id]);
        if (result.rows.length == 0) {
            return res.status(401).json("Data is not found");
        }
        return res.status(200).json({ message: "Resume update succefully", data: result.rows[0] });

    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteResume = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`delete FROM resumes WHERE resume_id=$1 RETURNING *`, [id]);
        if (result.rows.length == 0) {
            return res.status(401).json("Data is not found")
        }
        return res.status(200).json({ message: "Resume Delete Sucessfully", data: result.rows });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}