import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/shopContext"
import "./css/myAccount.css"

export default function MyAccount() {
    const { currentUser, setCurrentUser, closeMobileMenu } =
        useContext(ShopContext)

    const [name, setName] = useState(currentUser?.name || "")
    const [currentPassword, setCurrentPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    useEffect(() => {
        closeMobileMenu()
    }, [closeMobileMenu])

    const handleUpdateProfile = (event) => {
        event.preventDefault()

        const users = JSON.parse(localStorage.getItem("users")) || []

        const updatedUsers = users.map(user =>
            user.email === currentUser.email
                ? { ...user, name: name.trim() }
                : user
        )

        const updatedUser = {
            ...currentUser,
            name: name.trim()
        }

        localStorage.setItem("users", JSON.stringify(updatedUsers))
        localStorage.setItem("currentUser", JSON.stringify(updatedUser))
        setCurrentUser(updatedUser)

        alert("Profile updated successfully!")
    }

    const handleChangePassword = (event) => {
        event.preventDefault()

        if (newPassword !== confirmPassword) {
            alert("New password and confirm password do not match.")
            return
        }

        const users = JSON.parse(localStorage.getItem("users")) || []

        const userIndex = users.findIndex(
            user => user.email === currentUser.email
        )

        if (userIndex === -1 || users[userIndex].password !== currentPassword) {
            alert("Current password is incorrect.")
            return
        }

        users[userIndex].password = newPassword

        localStorage.setItem("users", JSON.stringify(users))

        setCurrentPassword("")
        setNewPassword("")
        setConfirmPassword("")

        event.target.reset()

        alert("Password changed successfully!")
    }

    return (
        <div className="my-account">
            <h1>My Account</h1>

            <section className="account-section">
                <h2>Profile Information</h2>

                <p>Email Address: {currentUser?.email}</p>

                <form onSubmit={handleUpdateProfile}>
                    <label htmlFor="account-name">Full Name</label>

                    <input
                        id="account-name"
                        type="text"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        required
                    />

                    <button type="submit">UPDATE PROFILE</button>
                </form>
            </section>

            <section className="account-section">
                <h2>Change Password</h2>

                <form onSubmit={handleChangePassword}>
                    <label htmlFor="current-password">Current Password</label>
                    <input
                        id="current-password"
                        type="password"
                        value={currentPassword}
                        onChange={event => setCurrentPassword(event.target.value)}
                        required
                    />

                    <label htmlFor="new-password">New Password</label>
                    <input
                        id="new-password"
                        type="password"
                        value={newPassword}
                        onChange={event => setNewPassword(event.target.value)}
                        minLength="6"
                        required
                    />

                    <label htmlFor="confirm-password">Confirm New Password</label>
                    <input
                        id="confirm-password"
                        type="password"
                        value={confirmPassword}
                        onChange={event => setConfirmPassword(event.target.value)}
                        minLength="6"
                        required
                    />

                    <button type="submit">CHANGE PASSWORD</button>
                </form>
            </section>
        </div>
    )
}

