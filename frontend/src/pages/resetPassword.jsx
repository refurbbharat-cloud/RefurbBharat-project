import React from 'react'
import { useState } from 'react';
import { Eye, EyeOff, LockKeyhole, CheckCircle } from "lucide-react";
import { Link, useNavigate, useParams } from 'react-router-dom';
// import { Link } from 'lucide-react';
import "../components/style/resetPassword.css"

const resetPassword = () => {

        const { token } = useParams();
        const navigate = useNavigate();

        const [password, setPassword] = useState("");
        const [confirmPassword, setConfirmPassword] = useState("");

        const [showPassword, setShowPassword] = useState(false);
        const [showConfirmPassword, setShowConfirmPassword] = useState(false);

        const [loading, setLoading] = useState(false);
        const [error, setError] = useState("");

        const [success, setSuccess] = useState(false);


        const handleSubmit = async(e) => {
            e.preventDefault();
            setError("");

            if(!token) {
                setError("Reset token is missing. please request a new link");
                return;
            }

            if (password.length < 8 || password.length > 128) {
                setError("Password must be between 8 to 128");
                return;
            }

            if(password !== confirmPassword){
                setError("Password do not match");
                return;
            }
            // console.log("Token exists:", Boolean(token));
            // console.log("Token length:", token.length);
            // console.log("Password length:", password.length);
            try{
                setLoading(true);
                
                const response = await fetch(
                `http://localhost:5000/api/auth/reset-password/${encodeURIComponent(token)}`,
                {
                    method: "POST",
                    headers: {
                    "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ password }),
                }
                );

                const responseText = await response.text();

                let data = {};

                if (responseText) {
                try {
                    data = JSON.parse(responseText);
                } catch {
                    throw new Error(
                    "The server returned an invalid response. Please try again."
                    );
                }
                }

                if (!response.ok) {
                throw new Error(
                    data.message || `Request failed with status ${response.status}.`
                );
                }

                if (!data.success) {
                throw new Error(
                    data.message || "Password reset could not be completed."
                );
                }

                setSuccess(true);
                setPassword("");
                setConfirmPassword("");
            
            }catch (err) {
                console.error("Reset password error:", err);

                setError(
                    typeof err?.message === "string"
                    ? err.message
                    : "Something went wrong. Please try again."
                );
                } finally {
                setLoading(false);
                }
        };
        if(success){
            return(
                <div className="reset-password-page">
                    <div className="reset-password-card reset-success">
                        <CheckCircle size={54} color="#16834a" />

                        <h2>Password Reset Successful!</h2>

                        <p>
                            Your RefurbBharat password has been updated.
                            You can now sign in using your new password.
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/login", { replace: true })}
                        >
                            Go to Login
                        </button>
                    </div>
                </div>
            );
        }
        return (
        <div className="reset-password-page">
        <div className="reset-password-card">
            <div className="reset-password-icon">
            <LockKeyhole size={42} color="#16834a" />
            </div>

            <h2>Reset Password</h2>

            <p className="reset-description">
            Create a new password for your RefurbBharat account.
            </p>

            {error && (
            <div className="reset-error" role="alert">
                {error}
            </div>
            )}

            <form onSubmit={handleSubmit}>
            <label htmlFor="new-password">New Password</label>

            <div className="reset-password-input">
                <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
                />

                <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
            </div>

            <label htmlFor="confirm-password">Confirm Password</label>

            <div className="reset-password-input">
                <input
                id="confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
                />

                <button
                type="button"
                className="password-toggle"
                onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                }
                aria-label={
                    showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                >
                {showConfirmPassword ? (
                    <EyeOff size={19} />
                ) : (
                    <Eye size={19} />
                )}
                </button>
            </div>

            <p className="reset-password-hint">
                Use at least 8 characters. Your reset link expires after 15 minutes.
            </p>

            <button
                type="submit"
                className="reset-submit-btn"
                disabled={loading}
            >
                {loading ? "Updating Password..." : "Reset Password"}
            </button>
            </form>

            <Link to="/login" className="reset-back-link">
            ← Back to Login
            </Link>
        </div>
        </div>
    );
    };

export default resetPassword;
