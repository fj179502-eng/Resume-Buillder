import React,{useState} from "react";
import "./style/style.css";
import {Link} from "react-router-dom"
import {FaBriefcase, FaRegCircle, FaTachometerAlt} from 'react-icons/fa';
const AdminSidebar=({sidebarOpen,setSidebarOpen})=>{
    const closeSidebar=()=>{
        setSidebarOpen && setSidebarOpen(false)
    }

    const [isJobOpen,setisJobOpen]=useState("");

    const toggleJob=()=>{
        setisJobOpen(!isJobOpen);
    }

    return(
        <>
        {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

        <div className={`sidebar ${sidebarOpen ? "open" : "close"}`}>
            <div className="sidebar-menu">
                <div className="menu-item">
                    <Link to="/admin/adminDashboard" onClick={closeSidebar}> <span className="icon"> <FaTachometerAlt/> </span>  Dashboard</Link>
                </div>

                <div className="menu-item dropdown-toggle" onClick={toggleJob}>
                    <Link to="#" onClick={closeSidebar}> <span className="icon"> <FaBriefcase/> </span> Job</Link>
                </div>
                {isJobOpen &&(
                    <div className="dropdown-context open">
                        <div className="dropdown-item">
                            <Link to="/admin/add-job" onClick={closeSidebar}> <span className="icon"> <FaRegCircle/></span> Add Job</Link>
                        </div>

                           <div className="dropdown-item">
                            <Link to="/admin/view-job" onClick={closeSidebar}> <span className="icon"> <FaRegCircle/></span> View Job</Link>
                        </div>

                    </div>
                )}


            </div>
        </div>

        </>
    )
}
export default AdminSidebar;