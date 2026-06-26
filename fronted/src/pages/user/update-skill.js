import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate,useParams } from "react-router-dom";
const UpdateSkill=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const[resume,setReusme]=useState([]);
     const navigate=useNavigate();
    const[formData,setFormData]=useState({resume_id:"",skill_name:""});

    useEffect(()=>{
        const fetchSkill=async()=>{
            try{
                const token=localStorage.getItem("token");
               const result = await fetch(`http://localhost:4000/api/skill/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
});
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Failed to fetch Skill");
                }
                setFormData({
                    resume_id:data.resume_id||"",
                    skill_name:data.skill_name||"",
                });
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchSkill();
    },[id]);

    const handleEditChange=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }
    const handleUpdate=async(e)=>{
        e.preventDefault(e);
        setLoading(true);
        setError(null)
        try{
             const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/skill/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData),
            })

            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"skill update faild");
            }
            alert("Skill update sucessfully");
            navigate("/user/view-skill");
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
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch resume");
                }
                if(Array.isArray(data)){
                    setReusme(data);
                }
                else if(Array.isArray(data.data)){
                    setReusme(data.data);
                }
                else{
                    setReusme([]);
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
    })

    return(
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Update Skill</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="resumeId">Skill *</label>
                        <select id="resumeId" name="resumeId" required  value={formData.resume_id}     onChange={handleEditChange}>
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
                        <input type="text" name="formData.skillName" required placeholder="Enter..." value={formData.skill_name} onChange={handleEditChange}/>
                    </div>
                    <br/>
                    <button type="submit" className="btn1" >Update Skill</button>

                </form>
            </div>
        </div>
    )
}
export default UpdateSkill;