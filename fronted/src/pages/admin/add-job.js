import React,{useState} from "react";
import "./style/style.css";
import {useNavigate} from "react-router-dom";
const AddJob=()=>{
    const[company,setCompany]=useState("");
    const[title,setTitle]=useState("");
    const[description,setDescription]=useState("");
    const[skillRequired,setSkillRequired]=useState("");
    const[location,setLocation]=useState("");
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const onSubmitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const body={company:company,title:title,description:description,skills_required:skillRequired,location:location};
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/job`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"Faild to fetch job");
            }
            alert("✅ Job Add successfully");
            navigate("/admin/view-job");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }

    return(
        <div className="container">
        <div className="home1">
            {error && <div className="login-error">⚠️ {error}</div>}
            <h3 className="title">Add Job</h3>

            <form onSubmit={onSubmitForm}>
                <div className="form-group">
                    <label htmlFor="company">Company *</label>
                    <input type="text" name="company" required placeholder="Enter..." value={company} onChange={(e)=>setCompany(e.target.value)}/>
                </div>

                  <div className="form-group">
                    <label htmlFor="title">Title *</label>
                    <input type="text" name="title" required placeholder="Enter..." value={title} onChange={(e)=>setTitle(e.target.value)}/>
                </div>

                  <div className="form-group">
                    <label htmlFor="description">Description *</label>
                    <textarea required placeholder="Enter..." value={description} onChange={(e)=>setDescription(e.target.value)}></textarea>
                </div>

                <div className="form-group">
                    <label htmlFor="description">Skill Required *</label>
                    <textarea required placeholder="Enter..." value={skillRequired} onChange={(e)=>setSkillRequired(e.target.value)}></textarea>
                </div>

                <div className="form-group">
                    <label htmlFor="location">Location *</label>
                    <input type="text" name="location" required placeholder="Enter..." value={location} onChange={(e)=>setLocation(e.target.value)}/>
                </div>
                <br/>

                <button type="submit" className="btn1">Add Job</button>
                <p><br/></p>

            </form>

        </div>
        </div>
    )
}
export default AddJob;