import React,{useState,useEffect} from "react";
import "./style/style.css";
import {Link} from "react-router-dom";
const ViewJob=()=>{
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const[job,setJob]=useState([]);

    useEffect(()=>{
        const fetchJob=async()=>{
            setLoading(true);
            setError(null);
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/job`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild fo fetch Job");
                }
                if(Array.isArray(data)){
                    setJob(data);
                }
                else if(Array.isArray(data.data)){
                    setJob(data.data);
                }
                else{
                    setJob([]);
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
        fetchJob();
    },[]);

   const deleteJob = async (id) => {
        if (!window.confirm("Are you sure you went to delete te Job")) return;
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/job/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Job delete faild");
            }
            setJob(prev => prev.filter(j => String(j.job_id) !== String(id)));
        }
        catch (err) {
            console.error(err);
            setError(err.message);

        }
    }

    return(
        <div className="container">
            <div className="home2">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View Job</h3>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Company</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Skill Required</th>
                            <th>Location</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {job.length==0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data is not found</td>
                            </tr>
                        ):(
                            job.map((j,index)=>{
                                return(
                                    <tr key={j.job_id}>
                                        <td>{index+1}</td>
                                        <td>{j.company}</td>
                                        <td>{j.title}</td>
                                        <td>{j.description}</td>
                                        <td>{j.skills_required}</td>
                                        <td>{j.location}</td>
                                        <td>
                                            <Link to={`/admin/update-job/${j.job_id}`} className="btn btn-success">Edit</Link> &nbsp;
                                            <button onClick={()=>deleteJob(j.job_id)} className="btn btn-danger">Delete</button>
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
export default ViewJob;