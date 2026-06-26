import pool from "../config/db.js";

export const addEducation=async(req,res)=>{
    try{
        const{department_name,institute_name,degree,start_year,end_year,resume_id}=req.body;
        if(!department_name || !institute_name || !degree || !start_year || !end_year || !resume_id){
            return res.status(400).json("All fileds are required");
        }
        const result=await pool.query(`INSERT INTO education (department_name,institute_name,degree,start_year,end_year,resume_id)VALUES($1,$2,$3,$4,$5,$6)RETURNING *`,[department_name,institute_name,degree,start_year,end_year,resume_id]);
        return res.status(200).json({message:"Education add succesfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export  const getAllEducation=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM education`);
        return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getEducation=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`SELECT * FROM education WHERE education_id=$1`,[id]);
        if(result.rows.length==0){
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const updateEducation=async(req,res)=>{
    try{
        const{id}=req.params;
        const{department_name,institute_name,degree,start_year,end_year,resume_id}=req.body;
        if(!department_name || !institute_name || !degree || !start_year || !end_year || !resume_id){
            return res.status(400).json("All fileds are required");
        }
        const result=await pool.query(`Update education set department_name=$1,institute_name=$2,degree=$3,start_year=$4,end_year=$5,resume_id=$6 WHERE education_id=$7 RETURNING *`,[department_name,institute_name,degree,start_year,end_year,resume_id,id]);
        if(result.rows.length==0){
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json({message:"Education update succesfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteEducation=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`DELETE FROM education WHERE education_id=$1 RETURNING *`,[id]);
        if(result.rows.length==0){
            return res.status(404).json("Data is not found");
        }
        return res.status(200).json({message:"Education delete successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}