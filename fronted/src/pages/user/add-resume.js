import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style/style.css";
const AddResume = () => {
    const [userName, setUserName] = useState("");
    const [userId, setUserId] = useState("");
    const [title, setTitle] = useState("");
    const [summary, setSummary] = useState("");
    const [template, setTemplate] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const body = { title, summary, template };
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/resume`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body),
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch resume");
            }
            alert("✅ Resume added successfully");
            navigate("/user/view-resume");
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
                <h3 className="title">Add Resume</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label >User *</label>
                        <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }} />
                        <input type="hidden" value={userId} />
                    </div>
                    <div className="form-group">
                        <label >Title *</label>
                        <input type="text" placeholder="Resume Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label >Summary *</label>
                        <textarea placeholder="Professional Summary" value={summary} onChange={(e) => setSummary(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label >Template *</label>
                        <select value={template} onChange={(e) => setTemplate(e.target.value)} required>
                            <option value="">Select Template</option>
                            <option value="Modern">Modern</option>
                            <option value="Classic">Classic</option>
                            <option value="Professional">Professional</option>
                        </select>
                    </div><br />
                    <button type="submit" className="btn1">🚀 Add Resume</button>
                    <p><br /></p>
                </form>
            </div>
        </div>
    )
}
export default AddResume;