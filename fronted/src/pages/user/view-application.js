import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";
const ViewApplication = () => {
    const [user, setUser] = useState([]);
    const [job, setJob] = useState([]);
    const [application, setApplication] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchApplication = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/application`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch application");
                }
                if (Array.isArray(data)) {
                    setApplication(data);
                }
                else if (Array.isArray(data.data)) {
                    setApplication(data.data);
                }
                else {
                    setApplication([]);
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
        fetchApplication();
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
    useEffect(() => {
        const fetchJob = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/job`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch job");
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
    }, []);

    const deleteApplication = async (id) => {
        if (!window.confirm("Are you sure you went to delete the application")) return;
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/application/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Application Delete Successfully");
            }
            setApplication(prev => prev.filter(app => String(app.application_id) !== String(id)));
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
                <h3 className="title" >View Application</h3>
                <table className="table table-bordered table-striped" >
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Job</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            application.length == 0 ? (
                                <tr>
                                    <td colSpan="7" align="center">Data is not found</td>
                                </tr>
                            ) : (
                                application.map((app, index) => {
                                    return (
                                        <tr key={app.application_id}>
                                            <td>{index + 1}</td>
                                            <td>
                                                {
                                                    user.find(u => String(u.user_id) === String(app.user_id))?.name || "N/A"
                                                }
                                            </td>

                                            <td>{
                                                job.find(j => String(j.job_id) === String(app.job_id))?.title || "N/A"
                                            }</td>
                                            <td>{app.status}</td>
                                            <td>
                                                <Link to={`/user/update-application/${app.application_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                                <button onClick={() => deleteApplication(app.application_id)} className="btn btn-danger">Delete</button>
                                            </td>
                                        </tr>
                                    )
                                })
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default ViewApplication;