
    import { useState } from "react";
    import { Link } from "react-router-dom";
    import "../components/style/forgotPassword.css";

    const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!email.trim()) {
        setError("Please enter your registered email address.");
        return;
        }

        try {
        setLoading(true);

        const response = await fetch(
            "http://localhost:5000/api/auth/forgot-password",
            {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: email.trim().toLowerCase(),
            }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to process your request.");
        }

        setMessage(
            data.message ||
            "If an account exists with this email, a reset link will be sent."
        );
        } catch (err) {
        setError(err.message || "Something went wrong. Please try again.");
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="forgot-password-page">
        <div className="forgot-password-card">
            <div className="forgot-password-icon">🔐</div>

            <h2>Forgot Password?</h2>

            <p className="forgot-description">
            Enter your registered email address and we'll send you a link
            to reset your password.
            </p>

            {message && (
            <div className="forgot-message" role="status">
                {message}
            </div>
            )}

            {error && (
            <div className="forgot-error" role="alert">
                {error}
            </div>
            )}

            <form onSubmit={handleSubmit}>
            <label htmlFor="forgot-email">Email Address</label>

            <input
                id="forgot-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                maxLength={254}
                required
            />

            <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send Reset Link"}
            </button>
            </form>

            <Link to="/login" className="forgot-back-link">
            ← Back to Login
            </Link>
        </div>
        </div>
    );
    };

    export default ForgotPassword;
