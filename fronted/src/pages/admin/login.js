import React, { useState, useContext } from "react";
import { AuthContext } from "../../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "./style/style.css"
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const body = { email, password };
            const result = await fetch(`http://localhost:4000/api/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })
            const data = await result.json();
            if (result.ok) {
                localStorage.setItem("token", data.token);
                const userData = {
                    user_id: data.user?.user_id || "",
                    name: data.user?.name || "",
                    email: data.user?.email || "",
                    role: data.user?.role || "",
                    password: data.user?.password || "",
                }
                login(userData);
                if (data.user?.role === "admin") {
                    navigate("/admin/adminDashboard");
                }
                else if (data.user?.role === "user") {
                    navigate("/user/userDashboard");
                }
                else {
                    navigate("/");
                }
            }
            else {
                setError(typeof data === "string" ? data : data.message || "Logn Faild please try again");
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

    return (
        <setion className="hero">
            <div className="container">
                <div className="home">
                    <h3 className="title">Welcome to Login your Account</h3>
                    <form onSubmit={onSubmitForm}>
                        <div className="form-group">
                            <label htmlFor="email" >Email *</label>
                            <input type="email" name="email" required placeholder="Eg.abc@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password" >Password *</label>
                            <input type="password" name="password" required placeholder="Enter..." value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>

                        <p className="title1">Do not have account ? <Link to="/admin/registration" >Create Account</Link> </p>
                        <button type="submit" className="btn1">🚀 Login</button>
                        <p><br /></p>
                        {error && <div className="alert alert-danger">⚠️ {error}</div>}

                    </form>
                </div>
            </div>
        </setion>
    )
}
export default Login