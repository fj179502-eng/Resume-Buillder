import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./style/style.css";
const ViewResume = () => {
    const [resume, setResume] = useState([]);
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchResume = async () => {
            setLoading(true);
            setError(null);
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/resume`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch reusme");
                }
                if (Array.isArray(data)) {
                    setResume(data);
                }
                else if (Array.isArray(data.data)) {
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
    }, []);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/user/me`, {
                    headers: { Authorization: `Bearer ${token}` },
                })

                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch a user data");
                }
                if (Array.isArray(data)) {
                    setUser(data);
                }
                else if (data) {
                    setUser([data]);
                }
                else {
                    setUser([]);
                }
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
        }
        fetchUser();
    }, []);

    const deleteResume = async (id) => {
        if (!window.confirm("Are you sure you went to delete the resume")) return;
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/resume/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Resume Delete Successfully");
            }
            setResume(prev => prev.filter(r => String(r.resume_id) !== String(id)));
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }

    }


    return (
        <div className="container">
            <div className="home2">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View resume</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Title</th>
                            <th>Summary</th>
                            <th>Template</th>
                            <th>Action</th>
                        </tr>
                   </thead>
                    <tbody>
                        {resume.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data is not Found</td>
                            </tr>
                        ) : (
                            resume.map((r, index) => {
                                return (
                                    <tr key={r.resume_id}>
                                        <td>{index + 1}</td>
                                        <td>
                                            {
                                                user.find(u => String(u.user_id) === String(r.user_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>{r.title}</td>
                                        <td>{r.summary}</td>
                                        <td>{r.template}</td>
                                        <td>
                                            <Link to={`/user/update-resume/${r.resume_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                            <button onClick={() => deleteResume(r.resume_id)} className="btn btn-danger">Delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default ViewResume;