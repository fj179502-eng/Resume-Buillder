import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate,useParams } from "react-router-dom";
const UpdateApplication = () => {
    const{id}=useParams();
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const[userId,setUserId]=useState("");
    const[userName, setuserName]=useState("");
    const[job,setJob]=useState([]);
    const navigate=useNavigate();

    const [formData,setFormData]=useState({user_id:"",job_id:"",status:""});

    useEffect(()=>{
        const fetchApplication=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/application/${id}`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fetch application");
                }
                setFormData({
                    user_id:data.user_id||"",
                    job_id:data.job_id||"",
                    status:data.status||"",
                })

            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
        }
        fetchApplication();
    },[id]);

    const hanleEditChange=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }
    const handleUpdate=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(false);
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/application/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message|"application update delete");
            }
            alert("✅ application succcessfully");
            navigate("/user/view-application");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }
  useEffect(() => {
          const fetchJob = async () => {
              try {
                  const token = localStorage.getItem("token");
                  const result = await fetch(`http://localhost:4000/api/job`, {
                      method: "GET",
                      headers: { Authorization: `Bearer ${token}` },
                  })
                  const data = await result.json();
                  if (!result.ok) {
                      throw new Error(data.message || "Failed to fetch Job");
                  }
                  if (Array.isArray(data)) {
                      setJob(data);
                  }
                  else if (Array.isArray(data.data)) {
                      setJob(data.data);
                  }
                  else {
                      setJob([]);
                  }
              }
              catch (err) {
                  console.error(err);
                  setError(err.message);
              }
          }
          fetchJob();
      }, [])
  
      useEffect(() => {
          const fetchUser = async () => {
              try {
                  const token = localStorage.getItem("token");
                  const result = await fetch(`http://localhost:4000/api/user/me`, {
                      headers: { Authorization: `Bearer ${token}` },
                  })
                  const data = await result.json();
                  if (!result.ok) {
                      throw new Error(data.message || "faild to fetch user");
                  }
                  const currentuser = Array.isArray(data) ? data[0] : data;
                  setUserId(currentuser.user_id);
                  setuserName(currentuser.name);
              }
              catch (err) {
                  console.error(err);
                  setError(err.message);
              }
          }
          fetchUser();
      }, []);
  
  
      return (
          <div className="container">
              <div className="home1">
                  {error && <div className="login-error">⚠️ {error}</div>}
                  <h3 className="title">Update Application</h3>
                  <form onSubmit={handleUpdate}>
                      <div className="form-group">
                          <label>User *</label>
                          <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }} />
                          <input type="hidden" value={userId} />
                      </div>
  
                      <div className="form-group">
                          <label htmlFor="jobId">Job *</label>
                          <select required value={formData.job_id} onChange={hanleEditChange}>
                              <option value="">Select Job</option>
                              {job.map((j) => (
                                  <option key={j.job_id} value={j.job_id}>{j.title || j.company || `Job ${j.job_id}`}</option>
                              ))}
                          </select>
                      </div>
                      <div classNmae="form-group">
                          <label htmlFor="status">Status *</label>
                          <select required value={formData.status} onChange={hanleEditChange}>
                              <option value="">Select</option>
                              <option value="Pending">Pending</option>
                              <option value="Reviewed">Reviewed</option>
                              <option value="Accepted">Accepted</option>
                              <option value="Rejected">Rejected</option>
                          </select>
                      </div>
                      <br />
                      <button type="submit" className="btn1 btn btn-success" >Update Application</button>
                      <p><br /></p>
  
                  </form>
              </div>
          </div>
      )
}
export default UpdateApplication;