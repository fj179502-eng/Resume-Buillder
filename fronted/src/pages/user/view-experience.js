import React,{useState,useEffect} from "react";
import "./style/style.css";
import {Link} from "react-router-dom"; 
const ViewExperience=()=>{
    const[experience,setExperience]=useState([]);
    const[resume,setResume]=useState([]);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchExperience=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/experience`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.mesage);
                }
                if(Array.isArray(data)){
                    setExperience(data);
                }
                else if(Array.isArray(data.data)){
                    setExperience(data.data);
                }
                else{
                    setExperience([]);
                }
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchExperience();
    },[]);

    useEffect(()=>{
            const fetchResume=async()=>{
                try{
                    const token=localStorage.getItem("token");
                    const result=await fetch(`http://localhost:4000/api/resume`,{
                        headers:{Authorization:`Bearer ${token}`},
                    })
                    const data=await result.json();
                    if(!result.json){
                        throw new Error(data.message||"Faild to fetch resume");
                    }
                    if(Array.isArray(data)){
                        setResume(data);
                    }
                    else if(Array.isArray(data.data)){
                        setResume(data.data);
                    }
                    else{
                        setResume([]);
                    }
                }
                catch(err){
                    console.error(err);
                    setError(err.message);
                }
            }
            fetchResume();
        },[]);

        const deleteExperience=async(id)=>{
            if(!window.confirm("Are you sure you went to delete the experience")) return;
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/experience/${id}`,{
                    method:"DELETE",
                    headers:{Authorization:`Bearer ${token}`},
                });
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch Experience");
                }
                setExperience(prev=>prev.filter(exp=>String(exp.experience_id) !==String(id)));
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
        }
    


    return(
        <div className="container">
            <div className="home2">
                 {error && <div className="login-error">⚠️ {error}</div>}
                 <h3 className="title">View Experience</h3>
                 <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Resume </th>
                            <th>Company Name</th>
                            <th>Job Title</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Description</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {experience.length==0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data is not found</td>
                            </tr>
                        ):(
                            experience.map((exp,index)=>{
                                return(
                                    <tr key={exp.experience_id}>
                                        <td>{index+1}</td>
                                        <td>{
                                            resume.find(r=>String(r.resume_id)===String(exp.resume_id))?.title||"N/A"
                                            }</td>
                                        <td>{exp.company_name}</td>
                                        <td>{exp.job_title}</td>
                                        <td>{exp.start_date}</td>
                                        <td>{exp.end_date}</td>
                                        <td>{exp.description}</td>
                                        <td>
                                            <Link to={`/user/update-experience/${exp.experience_id}`} className="btn btn-success">Edit</Link> &nbsp;
                                            <button onClick={()=>deleteExperience(exp.experience_id)} className="btn btn-danger">Delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                 </table>
            </div>
        </div>
    )
}
export default ViewExperience;