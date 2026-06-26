import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";
const AddEducation = () => {
    const [departmentName, setDepartmentName] = useState("");
    const [instituteName, setInstitute] = useState("");
    const [degree, setDegree] = useState("");
    const [startYear, setStartYear] = useState("");
    const [endYear, setEndYear] = useState("");
    const [resumeId, setResumeId] = useState("");
    const [resume, setResume] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const body = { department_name: departmentName, institute_name: instituteName, degree: degree, start_year: startYear, end_year: endYear, resume_id: resumeId };
            const result = await fetch(`http://localhost:4000/api/education`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body),
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch education");
            }
            alert("✅ Education Add Successfully");
            navigate("/user/view-education");

        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/resume`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch resume");
                }
                if (Array.isArray(data)) {
                    setResume(data);
                }
                else if (Array.isArray(data)) {
                    setResume(data.data);
                }
                else {
                    setResume([]);
                }
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        }
        fetchResume();
    }, [])

    return (
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Add Education</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="departmentName">Department Name *</label>
                        <input type="text" name="departmentName" required placeholder="Enter..." value={departmentName} onChange={(e) => setDepartmentName(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="InstituteName">Institute Name *</label>
                        <input type="text" name="InstituteName" required placeholder="Enter..." value={instituteName} onChange={(e) => setInstitute(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="degree">Degree *</label>
                        <input type="text" name="degree" required placeholder="Enter..." value={degree} onChange={(e) => setDegree(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="startYear">Start Year *</label>
                        <input type="text" name="startYear" required placeholder="Enter..." value={startYear} onChange={(e) => setStartYear(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="endYear">End Year *</label>
                        <input type="text" name="endYear" required placeholder="Enter..." value={endYear} onChange={(e) => setEndYear(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="resumeId">Resume *</label>
                        <select id="resumeId" name="resumeId" required value={resumeId} onChange={(e) => setResumeId(e.target.value)}>
                            <option value="">Select</option>
                            {
                                resume.length > 0 ? (
                                    resume.map((r) => (
                                        <option key={r.resume_id} value={r.resume_id}>{r.title}</option>
                                    ))
                                ) : (
                                    <option disabled>No resume available</option>
                                )
                            }
                        </select>
                    </div>
                    <br />
                    <button type="submit" className="btn1">Add Experience</button>
                    <p><br /></p>

                </form>
            </div>
        </div>
    )
}

export default AddEducation;
