import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Phone } from "lucide-react";

import { registerUser } from "../services/AuthService";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

    // Check password confirmation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // Basic password validation
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      // Only send fields required by backend
      const registerData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      };

      console.log("Register data:", registerData);

      const data = await registerUser(registerData);

      console.log("Register response:", data);

      if (data?.success) {
        alert("User registered successfully");

        // After registration, go to login
        navigate("/login");
      } else {
        setError(data?.message || "Registration failed");
      }
    } catch (error) {
      console.error("Error registering user:", error);

      setError(
        error?.response?.data?.message ||
          "Failed to register user. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-container register-container">

        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">
            <span className="auth-logo-dot"></span>
            RefurbBharat 
          </div>

          <h1>Create your account</h1>

          <p>
            Create an account to shop refurbished devices.
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        {/* Register Form */}
        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >

          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="name">
              Full name
            </label>

            <div className="input-wrapper">
              <User size={18} />

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          {/* Email */}
          <div className="form-group">
            <label htmlFor="register-email">
              Email address
            </label>

            <div className="input-wrapper">
              <Mail size={18} />

              <input
                id="register-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          {/* Phone */}
          <div className="form-group">
            <label htmlFor="register-phone">
              Phone number
            </label>

            <div className="input-wrapper">
              <Phone size={18} />

              <input
                id="register-phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          {/* Password */}
          <div className="form-group">
            <label htmlFor="register-password">
              Password
            </label>

            <div className="input-wrapper">
              <Lock size={18} />

              <input
                id="register-password"
                name="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          {/* Confirm Password */}
          <div className="form-group">
            <label htmlFor="confirm-password">
              Confirm password
            </label>

            <div className="input-wrapper">
              <Lock size={18} />

              <input
                id="confirm-password"
                name="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          {/* Terms */}
          <label className="terms-checkbox">
            <input
              type="checkbox"
              required
            />

            <span>
              I agree to the Terms & Conditions and Privacy Policy.
            </span>
          </label>


          {/* Submit */}
          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}
          </button>

        </form>


        {/* Footer */}
        <div className="auth-footer">
          <p>
            Already have an account?{" "}

            <Link to="/login">
              Login
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
};

export default Register;