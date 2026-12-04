
import { useContext, useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { ShopContext } from "../context/shopContext"
import "./css/loginsignup.css"

export default function LoginSignup() {
    const navigate = useNavigate()
    const location = useLocation()
    const redirectPath = location.state?.from || "/"
    const { closeMobileMenu, loginUser } = useContext(ShopContext)

    const [isLogin, setIsLogin] = useState(true)
    const [isForgotPassword, setIsForgotPassword] = useState(false)

    useEffect(() => {
        closeMobileMenu()
    }, [closeMobileMenu])

    const handleSubmit = (event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const name = formData.get("name")?.trim()
        const email = formData.get("email")?.trim().toLowerCase()
        const password = formData.get("password")

        if (!isLogin) {
            const users = JSON.parse(localStorage.getItem("users")) || []

            const existingUser = users.find(
                user => user.email === email
            )

            if (existingUser) {
                alert("This email is already registered.")
                return
            }

            users.push({ name, email, password })
            localStorage.setItem("users", JSON.stringify(users))

            alert("Account created successfully!")
            setIsLogin(true)
        } else {
            const users = JSON.parse(localStorage.getItem("users")) || []

            const existingUser = users.find(
                user => user.email === email
            )

            if (!existingUser) {
                alert("No account found with this email.")
                return
            }

            if (existingUser.password !== password) {
                alert("Incorrect password.")
                return
            }

            const loggedInUser = {
                name: existingUser.name,
                email: existingUser.email
            }

            localStorage.setItem("currentUser", JSON.stringify(loggedInUser))
            loginUser(loggedInUser)

            alert("Login successful!")
            navigate(redirectPath, { replace: true })
        }
    }

    const handleForgotPassword = (event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const email = formData.get("email")?.trim().toLowerCase()
        const newPassword = formData.get("newPassword")
        const confirmPassword = formData.get("confirmPassword")

        if (newPassword !== confirmPassword) {
            alert("New password and confirm password do not match.")
            return
        }

        const users = JSON.parse(localStorage.getItem("users")) || []

        const userIndex = users.findIndex(
            user => user.email === email
        )

        if (userIndex === -1) {
            alert("No account found with this email.")
            return
        }

        users[userIndex].password = newPassword
        localStorage.setItem("users", JSON.stringify(users))

        alert("Password reset successfully! Please login with your new password.")

        setIsForgotPassword(false)
        setIsLogin(true)
    }

    return (
        <div className="loginsignup">
            <div className="loginsignup-container">

                {isForgotPassword ? (
                    <>
                        <h1>Forgot Password</h1>

                        <p>
                            Enter your registered email and choose a new password.
                        </p>

                        <form onSubmit={handleForgotPassword}>
                            <div className="loginsignup-fields">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    required
                                />

                                <input
                                    type="password"
                                    name="newPassword"
                                    placeholder="New Password"
                                    minLength="6"
                                    required
                                />

                                <input
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm New Password"
                                    minLength="6"
                                    required
                                />
                            </div>

                            <button type="submit">RESET PASSWORD</button>
                        </form>

                        <p className="logingsignup-login">
                            Remember your password?{" "}
                            <button
                                type="button"
                                className="auth-toggle-btn"
                                onClick={() => setIsForgotPassword(false)}
                            >
                                Back to Login
                            </button>
                        </p>

                        <p className="forgot-password-note">
                            Demo feature: No email verification is performed.
                        </p>
                    </>
                ) : (
                    <>
                        <h1>{isLogin ? "Login" : "Signup"}</h1>

                        <form onSubmit={handleSubmit}>
                            <div className="loginsignup-fields">
                                {!isLogin && (
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        autoComplete="name"
                                        required
                                    />
                                )}

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    autoComplete="email"
                                    required
                                />

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    autoComplete={isLogin ? "current-password" : "new-password"}
                                    required
                                />
                            </div>

                            {!isLogin && (
                                <div className="loginsignup-agree">
                                    <input
                                        type="checkbox"
                                        id="agree"
                                        required
                                    />
                                    <label htmlFor="agree">
                                        By continuing, I agree to the terms of use
                                        & privacy policy.
                                    </label>
                                </div>
                            )}

                            <button type="submit">Continue</button>
                        </form>

                        {isLogin && (
                            <p className="forgot-password-link">
                                <button
                                    type="button"
                                    className="auth-toggle-btn"
                                    onClick={() => setIsForgotPassword(true)}
                                >
                                    Forgot Password?
                                </button>
                            </p>
                        )}

                        <p className="logingsignup-login">
                            {isLogin
                                ? "Don't have an account? "
                                : "Already have an account? "}

                            <button
                                type="button"
                                onClick={() => setIsLogin(!isLogin)}
                                className="auth-toggle-btn"
                            >
                                {isLogin ? "Sign up here" : "Login here"}
                            </button>
                        </p>
                    </>
                )}
            </div>
        </div>
    )
}
