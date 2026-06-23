import { useState } from "react";
import { registerUser } from "../API/Register";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import "../style/Register.css";

function Register() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        password2: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = await registerUser(formData);

            console.log(data);

            toast.success("🎉 Registration Successful!");

            setFormData({
                username: "",
                email: "",
                password: "",
                password2: "",
            });

        } catch (err) {
            console.log(err);

            const error = err.response?.data;

            if (error?.username) {
                toast.error(error.username[0]);
            } 
            else if (error?.email) {
                toast.error(error.email[0]);
            } 
            else if (error?.non_field_errors) {
                toast.error(error.non_field_errors[0]);
            } 
            else if (typeof error === "string") {
                toast.error(error);
            } 
            else {
                toast.error("Registration Failed!");
            }
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>

                <h2>Create Account</h2>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password2"
                    placeholder="Confirm Password"
                    value={formData.password2}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Register
                </button>

                <p style={{ marginTop: "15px", textAlign: "center" }}>
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>

            </form>
        </div>
    );
}

export default Register;