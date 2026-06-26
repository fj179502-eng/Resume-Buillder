import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const UpdateEducation = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [resume, setResume] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        department_name: "",
        institute_name: "",
        degree: "",
        start_year: "",
        end_year: "",
        resume_id: ""
    });

    useEffect(() => {
        const fetchEducation = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/education/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch education record");
                }
                setFormData({
                    department_name:data.department_name||"",
                    institute_name: data.institute_name || "",
                    degree: data.degree || "",
                    start_year: data.start_year|| "",
                    end_year: data.end_year || "",
                    resume_id: data.resume_id || "",
                });
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchEducation();
    }, [id]);

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/resume`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (Array.isArray(data)) {
                    setResume(data);
                } else if (Array.isArray(data.data)) {
                    setResume(data.data);
                } else {
                    setResume([]);
                }
            } catch (err) {
                console.error(err);
                setError(err.message);
            }
        }
        fetchResume();
    }, [])

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
           const result = await fetch(`http://localhost:4000/api/education/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Update failed");
            }
            alert("✅ Education updated successfully");
            navigate("/user/view-education");
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    if (loading && !formData.resume_id) {
        return <div className="container"><div className="loading">Loading...</div></div>;
    }

    return (
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Update Education</h3>
                 <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="department_name">Department Name *</label>
                        <input type="text" name="department_name" required placeholder="Enter..." value={formData.department_name} onChange={handleInputChange} />
                    </div>

                     <div className="form-group">
                        <label htmlFor="institute_name">Institute Name *</label>
                        <input type="text" name="institue_name" required placeholder="Enter..." value={formData.institute_name} onChange={handleInputChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="degree">Degree *</label>
                        <input type="text" name="degree" required placeholder="Enter..." value={formData.degree} onChange={handleInputChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="start_year">Start Year *</label>
                        <input type="text" name="start_year" required placeholder="Enter..." value={formData.start_year} onChange={handleInputChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="end_year">End Year *</label>
                        <input type="text" name="end_year" required placeholder="Enter..." value={formData.end_year} onChange={handleInputChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="resume_id">Resume *</label>
                        <select id="resume_id" name="resume_id" required value={formData.resume_id} onChange={handleInputChange}>
                            <option value="">Select</option>
                            {
                                resume.length>0 ? (
                                    resume.map((r)=>(
                                        <option key={r.resume_id} value={r.resume_id}>{r.title}</option>
                                    ))
                                ):(
                                    <option disabled>No resume available</option>
                                )
                            }
                        </select>
                    </div>
                    <br/>
                    <button type="submit" className="btn1">Update Experience</button>
                    <p><br/></p>

                </form>
            </div>
        </div>
    )
}

export default UpdateEducation;
