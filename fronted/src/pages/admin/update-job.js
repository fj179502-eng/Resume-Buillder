import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate,useParams } from 'react-router-dom';

const UpdateJob=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const[formData,setFormData]=useState({company:"",title:"",description:"",skills_required:"",location:""});

    useEffect(()=>{
        const fetchJob=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/job/${id}`,{
                    headers:{Authorization:`Bearer ${token}`},
                });
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch job");
                }
                setFormData({
                    company:data.company||"",
                    title:data.title||"",
                    description:data.description||"",
                    skills_required:data.skills_required||"",
                    location:data.location||"",
                });
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
        }
        fetchJob();
    },[id]);

    const hanldeEditChange=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }

    const handleUpdate=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/job/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData),
            });
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"Job Update Faild");
            }
            alert("✅ Job Update Sucessfully");
            navigate("/admin/view-job");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    }


    return(
        <div className="container">
        <div className="home1">
            {error && <div className="login-error">⚠️ {error}</div>}
            <h3 className="title">Update Job</h3>

            <form onSubmit={handleUpdate}>
                <div className="form-group">
                    <label htmlFor="company">Company *</label>
                    <input type="text" name="company" required placeholder="Enter..." value={formData.company} onChange={hanldeEditChange}/>
                </div>

                  <div className="form-group">
                    <label htmlFor="title">Title *</label>
                    <input type="text" name="title" required placeholder="Enter..." value={formData.title} onChange={hanldeEditChange}/>
                </div>

                  <div className="form-group">
                    <label htmlFor="description">Description *</label>
                    <textarea required placeholder="Enter..." value={formData.description} onChange={hanldeEditChange}></textarea>
                </div>

                <div className="form-group">
                    <label htmlFor="description">Skill Required *</label>
                    <textarea required placeholder="Enter..." value={formData.skills_required} onChange={hanldeEditChange}></textarea>
                </div>

                <div className="form-group">
                    <label htmlFor="location">Location *</label>
                    <input type="text" name="location" required placeholder="Enter..." value={formData.location} onChange={hanldeEditChange}/>
                </div>
                <br/>

                <button type="submit" className="btn1 btn btn-success">Update Job</button>
                <p><br/></p>

            </form>

        </div>
        </div>
    )
}
export default UpdateJob;