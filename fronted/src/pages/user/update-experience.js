import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate,useParams } from "react-router-dom";

const UpdateExperience=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const[resume,setReusme]=useState([]);
    const navigate=useNavigate();

    const [formData,setFormData]=useState({resume_id:"",company_name:"",job_title:"",start_date:"",end_date:"",description:""});

    useEffect(()=>{
        const fetchExperience=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/experience/${id}`,{
                    headers: {Authorization: `Bearer ${token}`}
                });
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch experience");
                }
                setFormData({
                    resume_id:data.resume_id||"",
                    company_name:data.company_name||"",
                    job_title:data.job_title||"",
                    start_date:data.start_date?data.start_date.split("T")[0]:"",
                    end_date:data.end_date?data.end_date.split("T")[0]:"",
                    description:data.description||"",
                })
            }
            catch(err){
                console.error(err);
            }
            finally{
                setLoading(false);
            }
        }
        fetchExperience();
    },[id]);

    const hanldeEditChnage=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }
    const handleUpdate=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/experience/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization: `Bearer ${token}`},
                body:JSON.stringify(formData),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"experience update faild");
            }
            alert("✅ Experience update successfully");
            navigate("/user/view-experience");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }

    useEffect(()=>{
        const fetchResult=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/resume`,{
                    headers: {Authorization: `Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fetch reusme");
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
        fetchResult();
    },[])

  return(
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Update Experience</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="resume_id">Resume *</label>
                        <select id="resume_id" name="resume_id" required value={formData.resume_id} onChange={hanldeEditChnage}>
                            <option value="">Select</option>
                            {
                                resume.length>0 ? (
                                    resume.map((r)=>(
                                        <option key={r.resume_id} value={r.resume_id}>{r.title}</option>
                                    ))
                                ):(
                                    <option disabled>No resume is available</option>
                                )
                            }
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="company_name">Company Name *</label>
                        <input type="text" name="company_name" required placeholder="Enter..." value={formData.company_name} onChange={hanldeEditChnage} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="job_title">Job Title *</label>
                        <input type="text" name="job_title" required placeholder="Enter..." value={formData.job_title} onChange={hanldeEditChnage} />
                    </div>

                      <div className="form-group">
                        <label htmlFor="start_date">Start Date *</label>
                        <input type="date" name="start_date" required placeholder="Enter..." value={formData.start_date} onChange={hanldeEditChnage} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="end_date">End Date *</label>
                        <input type="date" name="end_date" required placeholder="Enter..." value={formData.end_date} onChange={hanldeEditChnage} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="description">Description *</label>
                        <input type="text" name="description" id="description" required placeholder="Enter..." value={formData.description} onChange={hanldeEditChnage}/>
                    </div>
                    <br/>
                    <button type="submit" className="btn1">Update Experience</button>
                    <p><br/></p>

                </form>
            </div>
        </div>
    )
}
export default UpdateExperience;