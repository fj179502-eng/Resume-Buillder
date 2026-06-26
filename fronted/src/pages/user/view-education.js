import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";

const ViewEducation = () => {
    const [education, setEducation] = useState([]);
    const [resume, setResume] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchEducation = async () => {
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/education`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Failed to fetch Education");
            }
            if (Array.isArray(data)) {
                setEducation(data);
            } else if (Array.isArray(data.data)) {
                setEducation(data.data);
            } else {
                setEducation([]);
            }
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    const fetchResume = async () => {
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/resume`, {
                headers: { Authorization: `Bearer ${token}` },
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

    useEffect(() => {
        fetchEducation();
        fetchResume();
    }, []);

    const deleteEducation = async (id) => {
        if (!window.confirm("Are you sure you want to delete this education record?")) return;
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/education/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Failed to delete Education");
            }
            setEducation(prev => prev.filter(edu => String(edu.education_id) !== String(id)));
        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    }

    return (
        <div className="container">
            <div className="home2">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View Education</h3>
                <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                        <thead className="table-dark">
                            <tr>
                                <th>Sno#</th>
                                <th>Department Name</th>
                                <th>Institute Name</th>
                                <th>Degree</th>
                                <th>Start Year</th>
                                <th>End Year</th>
                                <th>Resume</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="8" align="center">Loading...</td>
                                </tr>
                            ) : education.length === 0 ? (
                                <tr>
                                    <td colSpan="8" align="center">No education records found</td>
                                </tr>
                            ) : (
                                education.map((edu, index) => (
                                    <tr key={edu.education_id}>
                                        <td>{index + 1}</td>
                                        <td>{edu.department_name}</td>
                                        <td>{edu.institute_name}</td>
                                        <td>{edu.degree}</td>
                                        <td>{edu.start_year}</td>
                                        <td>{edu.end_year}</td>
                                        <td>{resume.find(r => String(r.resume_id) === String(edu.resume_id))?.title || "N/A"}</td>
                                        <td>
                                            <Link to={`/user/update-education/${edu.education_id}`} className="btn btn-success">Edit</Link> &nbsp;
                                            <button onClick={() => deleteEducation(edu.education_id)} className="btn btn-danger">Delete</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default ViewEducation;
