
import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/shopContext"

import "./css/loginsignup.css"

export default function LoginSignup() {
    const { closeMobileMenu } = useContext(ShopContext)
    const [isLogin, setIsLogin] = useState(true)

    useEffect(() => {
        closeMobileMenu()
    }, [closeMobileMenu])

    return (
        <div className="loginsignup">
            <div className="loginsignup-container">
                <h1>{isLogin ? "Login" : "Signup"}</h1>

                <div className="loginsignup-fields">
                    {!isLogin && (
                        <input
                            type="text"
                            placeholder="Your Name"
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email Address"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                    />
                </div>

                <button>Continue</button>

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

                {!isLogin && (
                    <div className="loginsignup-agree">
                        <input type="checkbox" />
                        <p>
                            By continuing, I agree to the terms of use
                            & privacy policy.
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}
