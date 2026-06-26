import React,{useState,useEffect} from "react";
import "./style/style.css";
import {Link} from "react-router-dom";
const ViewSkill=()=>{
    const[resume,setResume]=useState([]);
    const[skill,setSkill]=useState([]);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchSkill=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/skill`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message)
                }
                if(Array.isArray(data)){
                    setSkill(data);
                }
                else if(Array.isArray(data.data)){
                    setSkill(data.data);
                }
                else{
                    setSkill([]);
                }
            }
            catch(err){
            console.error(err);
            setError(err.message);
            }
        }
        fetchSkill();
    },[]);
    useEffect(()=>{
            const fetchResume=async()=>{
                try{
                    const token=localStorage.getItem("token");
                   const result=await fetch(`http://localhost:4000/api/resume`,{
                    headers:{Authorization:`Bearer ${token}`}
                })
                    const data=await result.json();
                    if(!result.ok){
                        throw new Error(data.message||"Faild to fetch skill");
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
                finally{
                    setLoading(false);
                }
            }
            fetchResume();
        },[]);


        const deleteSkill=async(id)=>{
            if(!window.confirm("Are you sure you went to delete the skill")) return;
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/skill/${id}`,{
                    method:"DELETE",
                    headers:{Authorization:`Bearer ${token}`},
                });
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.mesage||"skill delete faild");
                }
                setSkill(prev=>prev.filter(s=>String(s.skill_id) !==String(id)));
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
               
               <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Sno#</th>
                        <th>Resume</th>
                        <th>Skill Name</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                      {
                            skill.length==0 ? (
                                <tr>
                                    <td colSpan="7" align="center">Data is not found</td>
                                </tr>
                            ):(
                                skill.map((s,index)=>{
                                    return(
                                        <tr key={s.skill_id}>
                                            <td>{index+1}</td>
                                            <td>
                                                {
                                                    resume.find(r=>String(r.resume_id) ===String(s.resume_id))?.title||"N/A"
                                                }
                                            </td>
                                            <td>{s.skill_name}</td>
                                            <td>
                                                <Link to={`/user/update-skill/${s.skill_id}`} className="btn btn-success">Update</Link> &nbsp;
                                                <button onClick={()=>deleteSkill(s.skill_id)} className="btn btn-danger">Delete</button>
                                            </td>
                                        </tr>
                                    )
                                })
                            )
                        }
                </tbody>
               </table>
            </div>
        </div>
    )
}
export default ViewSkill;