import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";
const UserDashboard = () => {
    const [loading, setLoading] = useState(true);
    const [error, setErorr] = useState(null);
    const [status, setStatus] = useState({ resume: 0, job: 0, application: 0, skill: 0, experience: 0, education: 0 });
    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const token = localStorage.getItem("token");
                const headers = { Authorization: `Bearer ${token}` };

                const [resume, job, application, skill, experience, education] =
                    await Promise.all([
                        fetch("http://localhost:4000/api/resume", { headers }).then(r => r.json()).catch(() => []),
                        fetch("http://localhost:4000/api/job", { headers }).then(r => r.json()).catch(() => []),
                        fetch("http://localhost:4000/api/application", { headers }).then(r => r.json()).catch(() => []),
                        fetch("http://localhost:4000/api/skill", { headers }).then(r => r.json()).catch(() => []),
                        fetch("http://localhost:4000/api/experience", { headers }).then(r => r.json()).catch(() => []),
                        fetch("http://localhost:4000/api/education", { headers }).then(r => r.json()).catch(() => [])]);

                setStatus({
                    resume: Array.isArray(resume)
                        ? resume.length
                        : resume?.data?.length || resume?.result?.length || 0,

                    application: Array.isArray(application)
                        ? application.length
                        : application?.data?.length || application?.result?.length || 0,

                    skill: Array.isArray(skill)
                        ? skill.length
                        : skill?.data?.length || skill?.skills?.length || skill?.result?.length || 0,

                    experience: Array.isArray(experience)
                        ? experience.length
                        : experience?.data?.length || experience?.experience?.length || experience?.result?.length || 0,

                    education: Array.isArray(education)
                        ? education.length
                        : education?.data?.length || education?.education?.length || education?.result?.length || 0,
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
            <h3 align="center">User Dashboard</h3>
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
                                <div className="card-icon">📄</div>
                                <h3>{status.resume}</h3>
                                <p>My Resumes</p>
                                <Link to="/user/view-resume" className="btn btn-primary">View Reusme</Link>
                            </div>
                        </div>{/* status card  */}

                        <div className="status-card">
                            <div className="status-info">
                                <div className="card-icon">💼</div>
                                <h3>{status.application}</h3>
                                <p>Applied Jobs</p>
                                <Link to="/user/view-application" className="btn btn-primary">View Application</Link>
                            </div>
                        </div>{/* status card  */}
                    </div>

                    <div className="status-grid">
                        <div className="status-card">
                            <div className="status-info">
                                <div className="card-icon">🧠</div>
                                <h3>{status.skill}</h3>
                                <p>Skill</p>
                                <Link to="/user/view-skill" className="btn btn-primary">View Skill</Link>
                            </div>
                        </div>{/* status card  */}

                        <div className="status-card">
                            <div className="status-info">
                                <div className="card-icon">🏢</div>
                                <h3>{status.experience}</h3>
                                <p>Experience</p>
                                <Link to="/user/view-experience" className="btn btn-primary">View Experience</Link>
                            </div>
                        </div>{/* status card  */}

                        <div className="status-card">
                            <div className="status-info">
                                <div className="card-icon">🎓</div>
                                <h3>{status.education}</h3>
                                <p>Education</p>
                                <Link to="/user/view-education" className="btn btn-primary">View Education</Link>
                            </div>
                        </div>{/* status card  */}

                    </div>

                </>
            )}

        </div>
    )
}
export default UserDashboard