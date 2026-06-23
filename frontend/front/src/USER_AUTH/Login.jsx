import { useState } from "react";
import { toast } from "react-toastify";
import { loginUser } from "../API/Register";
import "../style/Login.css";
import { Link } from "react-router-dom";
function Login() {

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.username.trim()) {
            toast.warning("Please enter username");
            return;
        }

        if (!formData.password.trim()) {
            toast.warning("Please enter password");
            return;
        }

        try {

            const data = await loginUser(formData);

            localStorage.setItem("access", data.access_token);
            localStorage.setItem("refresh", data.refresh_token);

            toast.success("Login Successful 🎉");

        } catch (error) {

            console.log(error.response?.data);

            if (error.response?.status === 401) {
                toast.error("Invalid Username or Password");
            } else if (error.response?.status === 404) {
                toast.warning("User not registered");
            } else {
                toast.error("Login Failed");
            }
        }
    };

    return (
       <div className="login-container">
    <form className="login-form" onSubmit={handleSubmit}>

        <h2>Login</h2>

        <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
        />

        <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
        />

        <button type="submit">Login</button>

        <p>
            Don't have an account?{" "}
            <Link to="/">Register</Link>
        </p>

    </form>
</div>
    );
}

export default Login;