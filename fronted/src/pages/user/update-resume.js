import React,{useState,useEffect, use} from "react";
import "./style/style.css";
import { useNavigate,useParams } from "react-router-dom";
const UpdateResume=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const[userName,setUserName]=useState("");
    const[userId,setUserId]=useState("");
    const navigate=useNavigate();

    const[formData,setFormData]=useState({user_id:"",title:"",summary:"",template:""});

       useEffect(()=>{
           const fetchResume=async()=>{
               try{
                   const token=localStorage.getItem("token");
                   const result=await fetch(`http://localhost:4000/api/resume/${id}`,{
                       headers:{Authorization:`Bearer ${token}`},
                   });
                   const data=await result.json();
                   if(!result.ok){
                       throw new Error(data.message||"Faild to fetch resume");
                   }
                   setFormData({
                       user_id:data.user_id||"",
                       title:data.title||"",
                       summary:data.summary||"",
                       template:data.template||"",
                   });
               }
               catch(err){
                   console.error(err);
                   setError(err.message);
               }
           }
           fetchResume();
       },[id]);

    const handleEditChnage=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }

    const handleUpdate=async(e)=>{
        e.preventDefault(e);
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/resume/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"resume update faild");
            }
            alert("✅ reusme update successfully");
            navigate("/user/view-resume");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }


   useEffect(() => {
           const fetchUser = async () => {
               try {
                   const token = localStorage.getItem("token");
                   const result = await fetch(`http://localhost:4000/api/user/me`, {
                       headers: { Authorization: `Bearer ${token}` },
                   })
                   const data = await result.json();
                   if (!result.ok) {
                       throw new Error(data.message || "Faild to fetch user");
                   }
                   const currentUser = Array.isArray(data) ? data[0] : data;
                   setUserId(currentUser.user_id);
                   setUserName(currentUser.name);
               }
               catch (err) {
                   console.error(err);
                   setError(err.message);
               }
           }
           fetchUser();
       }, [])
   
       return (
           <div className="container">
               <div className="home1">
                   {error && <div className="login-error">⚠️ {error}</div>}
                   <h3 className="title">Update Resume</h3>
                   <form onSubmit={handleUpdate}>
                       <div className="form-group">
                           <label >User *</label>
                           <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }} />
                           <input type="hidden" value={userId} />
                       </div>
                       <div className="form-group">
                           <label >Title *</label>
                           <input type="text" placeholder="Resume Title" value={formData.title} onChange={handleEditChnage} required />
                       </div>
                       <div className="form-group">
                           <label >Summary *</label>
                           <textarea placeholder="Professional Summary" value={formData.summary} onChange={handleEditChnage} required />
                       </div>
                       <div className="form-group">
                           <label >Template *</label>
                           <select value={formData.template} onChange={handleEditChnage} required>
                               <option value="">Select Template</option>
                               <option value="Modern">Modern</option>
                               <option value="Classic">Classic</option>
                               <option value="Professional">Professional</option>
                           </select>
                       </div><br />
                       <button type="submit" className="btn1 btn btn-success">🚀 Update Resume</button>
                       <p><br /></p>
                   </form>
               </div>
           </div>
       )
}
export default UpdateResume;