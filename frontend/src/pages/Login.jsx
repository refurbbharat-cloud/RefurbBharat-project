import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

import { loginUser } from "../services/AuthService";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const loginData = {
        email: formData.email,
        password: formData.password,
      };

      console.log("Login data:", loginData);

      const data = await loginUser(loginData);

      console.log("Login response:", data);

            
      if (data?.success && data?.token && data?.user) 
        {
        login(data.user, data.token);
        navigate("/");
      } 
      else {
        setError(data?.message || "Login failed");
      }
    } 
      catch (error) {
        console.error("Login error:", error);

        setError(
          error?.response?.data?.message ||
            "Invalid email or password"
        );
      } 
      finally {
        setLoading(false);
      }
  };

  return (
    <main className="auth-page">
      <div className="auth-container">

        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">
            <span className="auth-logo-dot"></span>
            RefurbBharat
          </div>

          <h1>Welcome back</h1>

          <p>
            Login to your Refurbai account.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >

          {/* Email */}
          <div className="form-group">
            <label htmlFor="login-email">
              Email address
            </label>

            <div className="input-wrapper">
              <Mail size={18} />

              <input
                id="login-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          {/* Password */}
          <div className="form-group">
            <label htmlFor="login-password">
              Password
            </label>

            <div className="input-wrapper">
              <Lock size={18} />

              <input
                id="login-password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          {/* Forgot Password */}
          <div className="forgot-password">
            <Link to="/forgot-password">
              Forgot password?
            </Link>
          </div>


          {/* Submit */}
          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>


        {/* Footer */}
        <div className="auth-footer">
          <p>
            Don't have an account?{" "}

            <Link to="/register">
              Create account
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
};

export default Login;