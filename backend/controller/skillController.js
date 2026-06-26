import pool from "../config/db.js";

export const addSkill = async (req, res) => {
    try {
        const { resume_id, skill_name } = req.body;
        if (!resume_id || !skill_name) {
            return res.status(400).json("All Fileds are required");
        }
        const result = await pool.query(`INSERT INTO skills(resume_id,skill_name) VALUES($1,$2)RETURNING *`, [resume_id, skill_name]);
        return res.status(200).json({ message: "Skill add successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllSkill = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM skills`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getSkill = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM skills WHERE skill_id=$1`, [id]);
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

export const updateSkill = async (req, res) => {
    try {
        const { id } = req.params;
        const { resume_id, skill_name } = req.body;
        if (!resume_id || !skill_name) {
            return res.status(400).json("All Fileds are required");
        }
        const result = await pool.query(`UPDATE skills SET resume_id=$1,skill_name=$2 WHERE skill_id=$3 RETURNING *`, [resume_id, skill_name, id]);
        if (result.rows.length == 0) {
            return res.status(404).json("data is not found")
        }
        return res.status(200).json({ message: "Skill Update successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const deleteSkill = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM skills WHERE skill_id=$1 RETURNING*`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json({ message: "Skill delete successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}