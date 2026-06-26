import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";
const AddApplication = () => {
    const [userName, setuserName] = useState("");
    const [userId, setUserId] = useState("");
    const [jobId, setJobId] = useState("");
    const [job, setJob] = useState([]);
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigate = useNavigate();
    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const body = { job_id: jobId, status: status };
            const result = await fetch(`http://localhost:4000/api/application`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body),
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Failed to fetch application");
            }
            alert("✅ Application added successfully");
            navigate("/user/view-application")
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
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
                <h3 className="title">Add Application</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label>User *</label>
                        <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }} />
                        <input type="hidden" value={userId} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="jobId">Job *</label>
                        <select required value={jobId} onChange={(e) => setJobId(e.target.value)}>
                            <option value="">Select Job</option>
                            {job.map((j) => (
                                <option key={j.job_id} value={j.job_id}>{j.title || j.company || `Job ${j.job_id}`}</option>
                            ))}
                        </select>
                    </div>
                    <div classNmae="form-group">
                        <label htmlFor="status">Status *</label>
                        <select required value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="">Select</option>
                            <option value="Pending">Pending</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Accepted">Accepted</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                    <br />
                    <button type="submit" className="btn1" >Add Application</button>
                    <p><br /></p>

                </form>
            </div>
        </div>
    )
}
export default AddApplication;