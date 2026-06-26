import React, { useState } from "react";
import "./style/style.css";
import { Link } from "react-router-dom"
import { FaCopy, FaRegCircle, FaTachometerAlt, FaAppStoreIos, FaSkull, FaAccessibleIcon, FaGraduationCap } from 'react-icons/fa';
const UserSidebar = ({ sidebarOpen, setSidebarOpen }) => {
    const closeSidebar = () => {
        setSidebarOpen && setSidebarOpen(false)
    }

    const [isResumeOpen, setisResumeOpen] = useState("");
    const [isApplicationOpen, setIsApplicationOpen] = useState("");
    const [isSkillOpen, setIsSkillOpen] = useState("");
    const [isExperienceOpen, setIsExperienceOpen] = useState("");
    const [isEducationOpen, setIsEducationOpen] = useState("");


    const toggleResume = () => {
        setisResumeOpen(!isResumeOpen);
        setIsApplicationOpen(false);
        setIsSkillOpen(false);
        setIsExperienceOpen(false);
    }
    const toggleApplication = () => {
        setIsApplicationOpen(!isApplicationOpen);
        setisResumeOpen(false);
        setIsSkillOpen(false);
        setIsExperienceOpen(false);
    }

    const toggleSkill = () => {
        setIsSkillOpen(!isSkillOpen);
        setisResumeOpen(false);
        setIsApplicationOpen(false);
        setIsExperienceOpen(false)
    }

    const toggleExperience = () => {
        setIsExperienceOpen(!isExperienceOpen);
        setisResumeOpen(false);
        setIsApplicationOpen(false);
        setIsSkillOpen(false);
    }
    const toggleEducation = () => {
        setIsEducationOpen(!isEducationOpen);
        setisResumeOpen(false);
        setIsApplicationOpen(false);
        setIsSkillOpen(false);
    }

    return (
        <>
            {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

            <div className={`sidebar ${sidebarOpen ? "open" : "close"}`}>
                <div className="sidebar-menu">
                    <div className="menu-item">
                        <Link to="/user/userDashboard" onClick={closeSidebar}> <span className="icon"> <FaTachometerAlt /> </span>  Dashboard</Link>
                    </div>

                    <div className="menu-item dropdown-toggle" onClick={toggleResume}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"> <FaCopy /> </span> Resume</Link>
                    </div>
                    {isResumeOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="/user/add-resume" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> Add Resume</Link>
                            </div>

                            <div className="dropdown-item">
                                <Link to="/user/view-resume" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> View Resume</Link>
                            </div>

                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggleApplication}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"> <FaAppStoreIos /> </span> Application</Link>
                    </div>
                    {isApplicationOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="/user/add-application" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> Add Application</Link>
                            </div>

                            <div className="dropdown-item">
                                <Link to="/user/view-application" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> View Application</Link>
                            </div>

                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggleSkill}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"> <FaSkull /> </span> Skill</Link>
                    </div>
                    {isSkillOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="/user/add-Skill" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> Add Skill</Link>
                            </div>

                            <div className="dropdown-item">
                                <Link to="/user/view-Skill" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> View Skill</Link>
                            </div>

                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggleExperience}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"> <FaAccessibleIcon /> </span> Experience</Link>
                    </div>
                    {isExperienceOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="/user/add-experience" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> Add Experience</Link>
                            </div>

                            <div className="dropdown-item">
                                <Link to="/user/view-experience" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> View Experience</Link>
                            </div>
                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggleEducation}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"> <FaGraduationCap /> </span> Education</Link>
                    </div>
                    {isEducationOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="/user/add-education" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> Add Education</Link>
                            </div>
                            <div className="dropdown-item">
                                <Link to="/user/view-education" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /></span> View Education</Link>
                            </div>
                        </div>
                    )}


                </div>
            </div>

        </>
    )
}
export default UserSidebar;