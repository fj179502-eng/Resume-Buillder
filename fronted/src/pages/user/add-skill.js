import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate } from 'react-router-dom';
const AddSkill=()=>{
    const[resumeId,setResumeId]=useState("");
    const[resume,setResume]=useState([]);
    const[skillName,setSkillName]=useState("");
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const onSubmitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const body={resume_id:resumeId,skill_name:skillName};
            const reuslt=await fetch(`http://localhost:4000/api/skill`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body),
            })
            const data=await reuslt.json();
            if(!reuslt.ok){
                throw new Error(data.message||"Faild to fetch skill");
            }
            alert("✅ Skill add successfully");
            navigate("/user/view-skill");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }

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
    },[])

    return(
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Add Skill</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="resumeId">Skill *</label>
                        <select id="resumeId" name="resumeId" required  value={resumeId}     onChange={(e)=>setResumeId(e.target.value)}>
                            <option value="">Select</option>
                            {
                                resume.length>0 ?(
                                    resume.map((s)=>(
                                        <option key={s.resume_id} value={s.resume_id}>{s.title}</option>
                                    ))
                                ):(
                                    <option disabled>No reusme Available</option>
                                )
                            }
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="skillName">Skill Name</label>
                        <input type="text" name="skillName" required placeholder="Enter..." value={skillName} onChange={(e)=>setSkillName(e.target.value)}/>
                    </div>
                    <br/>
                    <button type="submit" className="btn1" >Add Skill</button>

                </form>
            </div>
        </div>
    )
}
export default AddSkill;