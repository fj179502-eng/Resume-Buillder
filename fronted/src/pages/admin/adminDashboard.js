import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";
const AdminDashboard = () => {
    const [loading, setLoading] = useState(true);
    const [error, setErorr] = useState(null);
    const [status, setStatus] = useState({ users: 0, resume: 0, job: 0, application: 0 });
    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const token = localStorage.getItem("token");
                const headers = { Authorization: `Bearer ${token}` };

                const [users, resume, job, application] =
                    await Promise.all([
                        fetch("http://localhost:4000/api/users", { headers }).then(r => r.json()).catch(() => []),
                        fetch("http://localhost:4000/api/resume", { headers }).then(r => r.json()).catch(() => []),
                        fetch("http://localhost:4000/api/job", { headers }).then(r => r.json()).catch(() => []),
                        fetch("http://localhost:4000/api/application", { headers }).then(r => r.json()).catch(() => [])]);

                setStatus({
                    users: Array.isArray(users) ? users.length : 0,
                    resume: Array.isArray(resume) ? resume.length : 0,
                    job: Array.isArray(job) ? job.length : 0,
                    application: Array.isArray(application) ? application.length : 0,
                });
            }
            catch (err) {
                console.error(err);
                setErorr(err.message);
            }
            finally {
                setLoading(false);
            }
        }
        fetchStatus();
    }, [])


    return (
        <div className="dashboard-wrap"><br />
            <h3 align="center">Admin Dashboard</h3>
            <hr />
            <br />
            <div className="dashboard-headers" align="center">
                <h1>📊 Resume Builder Dashboard</h1>
                <p>Manger Your Resume,Experinece ,Skill and Education in one  place.</p>
            </div>
            <br />
            {loading ? (
                <div className="loading-container">Loading...</div>
            ) : (
                <>

                    <div className="status-grid">
                        <div className="status-card">
                            <div className="status-info">
                                <div className="card-icon">👥</div>
                                <h3>{status.users}</h3>
                                <p>Total Users</p>
                                <button className="btn btn-primary" disabled>Registered Users</button>
                            </div>
                        </div>

                        <div className="status-card">
                            <div className="status-info">
                                <div className="card-icon">📄</div>
                                <h3>{status.resume}</h3>
                                <p>Total Resumes</p>
                                <Link to="/user/view-resume" className="btn btn-primary">View Resumes</Link>
                            </div>
                        </div>

                        <div className="status-card">
                            <div className="status-info">
                                <div className="card-icon">📨</div>
                                <h3>{status.job}</h3>
                                <p>Total Jobs</p>
                                <Link to="/admin/view-job" className="btn btn-primary">View Jobs</Link>
                            </div>
                        </div>

                        <div className="status-card">
                            <div className="status-info">
                                <div className="card-icon">💼</div>
                                <h3>{status.application}</h3>
                                <p>Total Applications</p>
                                <Link to="/user/view-application" className="btn btn-primary">View Applications</Link>
                            </div>
                        </div>
                    </div>

                </>
            )}

        </div>
    )
}
export default AdminDashboard