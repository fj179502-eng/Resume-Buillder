import React, { useState, useContext } from "react";
import "./style/style.css";
import { AuthContext } from "../../auth/AuthContext";
import { useNavigate } from "react-router-dom";
const UserHeader = () => {
    const { logout, user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout("");
        navigate("/admin/login");
    }
    const displayName = user?.name || "User";
    return (
        <div className="top-bar">
            <div className="welcome-text">
                👋  Welcome {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "User"}: <strong>{displayName}</strong>
            </div>
            <button className="btn btn-danger" onClick={handleLogout}>
                🚪 Logout
            </button>
        </div>
    )
}
export default UserHeader;
