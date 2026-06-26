import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate } from 'react-router-dom';
const AddExperience=()=>{
    const[resumeId,setReusmeId]=useState("");
    const[resume,setResume]=useState([]);
    const[companyName,setCompanyName]=useState("");
    const[jobTitle,setJobTitle]=useState("");
    const[startDate,setStartDate]=useState("");
    const[endDate,setEndDate]=useState("");
    const[description,setDescription]=useState("");
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);

    const navigate=useNavigate();
    const onSubmitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const body={resume_id:resumeId,company_name:companyName,job_title:jobTitle,start_date:startDate,end_date:endDate,description:description};
            const result=await fetch(`http://localhost:4000/api/experience`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"Faild to fetch Experience");
            }
            alert("✅ Experience add successfully");
            navigate("/user/view-experience");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    }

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
    },[])

    return(
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Add Experience</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="resumeId">Reusme *</label>
                        <select id="resumeId" name="resumeId" required value={resumeId} onChange={(e)=>setReusmeId(e.target.value)}>
                            <option value="">Select</option>
                            {
                                resume.length>0 ? (
                                    resume.map((r)=>(
                                        <option key={r.resume_id} value={r.resume_id}>{r.title}</option>
                                    ))
                                ):(
                                    <option disabled>No reusme is available</option>
                                )
                            }
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="companyName">Company Name *</label>
                        <input type="text" name="companyName" required placeholder="Enter..." value={companyName} onChange={(e)=>setCompanyName(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="jobTitle">Job Title *</label>
                        <input type="text" name="jobTitle" required placeholder="Enter..." value={jobTitle} onChange={(e)=>setJobTitle(e.target.value)} />
                    </div>

                      <div className="form-group">
                        <label htmlFor="startDate">Start Date *</label>
                        <input type="date" name="startDate" required placeholder="Enter..." value={startDate} onChange={(e)=>setStartDate(e.target.value)} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="endDate">End Date *</label>
                        <input type="date" name="endDate" required placeholder="Enter..." value={endDate} onChange={(e)=>setEndDate(e.target.value)} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="description">Description *</label>
                        <textarea  required placeholder="Enter..." value={description} onChange={(e)=>setDescription(e.target.value)}></textarea>
                    </div>
                    <br/>
                    <button type="submit" className="btn1">Add Experience</button>
                    <p><br/></p>

                    

                </form>
            </div>
        </div>
    )
}
export default AddExperience;