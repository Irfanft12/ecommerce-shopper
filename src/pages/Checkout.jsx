
import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ShopContext } from "../context/shopContext"
import "./css/checkout.css"

export default function Checkout() {
    const {
        allProducts,
        cartItems,
        getTotalCartAmount,
        getDiscountedCartAmount,
        appliedPromoCode,
        clearCart,        
        closeMobileMenu,
        saveOrder,
        currentUser
    } = useContext(ShopContext)

    const navigate = useNavigate()
    const [orderDetails, setOrderDetails] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [saveAddress, setSaveAddress] = useState(true)
    const [isEditingAddress, setIsEditingAddress] = useState(false)
    
    const [savedAddress, setSavedAddress] = useState(() => {
        try {
            const saved = localStorage.getItem(
                `deliveryInfo_${currentUser?.email}`
            )
    
            return saved ? JSON.parse(saved) : {}
        } catch {
            return {}
        }
    })

    useEffect(() => {
        closeMobileMenu()
    
        if (!currentUser) {
            navigate("/login", {
                state: { from: "/checkout" }
            })
        }
    }, [closeMobileMenu, currentUser, navigate])

    const cartProducts = Object.entries(cartItems)
        .filter(([, quantity]) => quantity > 0)
        .map(([cartKey, quantity]) => {
            const [itemId, size] = cartKey.split("_")
            const product = allProducts.find(
                item => item.id === Number(itemId)
            )

            return product ? { ...product, size, quantity } : null
        })
        .filter(Boolean)

    
const handlePlaceOrder = (event) => {
    event.preventDefault()
    const subtotal = getTotalCartAmount()
    const discount = subtotal - getDiscountedCartAmount()
    const finalTotal = getDiscountedCartAmount()

    if (isSubmitting) return
    

    if (cartProducts.length === 0) {
        alert("Your cart is empty.")
        return
    }

    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)

    const deliveryInfo = {
        phone: formData.get("phone"),
        address: formData.get("address"),
        city: formData.get("city"),
        state: formData.get("state"),
        pinCode: formData.get("pinCode")
    }
    
    if (saveAddress) {
        localStorage.setItem(
            `deliveryInfo_${currentUser.email}`,
            JSON.stringify(deliveryInfo)
        )
    }

    const order = {
        orderNumber: `SHOP-${Date.now().toString().slice(-8)}`,
        date: new Date().toISOString(),
        name: formData.get("fullName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        city: formData.get("city"),
        state: formData.get("state"),
        pinCode: formData.get("pinCode"),
        items: cartProducts.map(item => ({
            id: item.id,
            name: item.name,
            image: item.image,
            price: item.new_price,
            size: item.size,
            quantity: item.quantity
        })),
        subtotal,
        discount,
        promoCode: appliedPromoCode,
        total: finalTotal
    }

    saveOrder(order)
    setOrderDetails(order)
    clearCart()
}

    const handleClearAddress = () => {
        const confirmClear = window.confirm(
            "Are you sure you want to remove your saved delivery address?"
        )
    
        if (!confirmClear) return
    
        localStorage.removeItem(`deliveryInfo_${currentUser.email}`)
        setSavedAddress({})
        setSaveAddress(false)
    }

    const handleSaveAddress = (event) => {
        event.preventDefault()
    
        const formData = new FormData(event.currentTarget)
    
        const updatedAddress = {
            phone: formData.get("phone"),
            address: formData.get("address"),
            city: formData.get("city"),
            state: formData.get("state"),
            pinCode: formData.get("pinCode")
        }
    
        localStorage.setItem(
            `deliveryInfo_${currentUser.email}`,
            JSON.stringify(updatedAddress)
        )
    
        setSavedAddress(updatedAddress)
        setSaveAddress(true)
        setIsEditingAddress(false)
    
        alert("Saved address updated successfully!")
    }

    if (orderDetails) {
        return (
            <div className="checkout">
            <div className="order-success">
                <div className="order-success-icon">
                    ✓
                </div>

                <h1>Order Placed Successfully!</h1>

                <p className="order-success-thanks">
                    Thank you, {orderDetails.name}!
                </p>

                <p className="order-success-message">
                    Your order has been confirmed successfully.
                </p>

                <div className="order-success-details">
                    <div>
                        <span>Order Number</span>
                        <strong>{orderDetails.orderNumber}</strong>
                    </div>

                    <div>
                        <span>Order Total</span>
                        <strong>${orderDetails.total}</strong>
                    </div>
                    
                    <div>
                        <span>Order Date</span>
                        <strong>
                            {new Date(orderDetails.date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                            })}
                        </strong>
                    </div>

                </div>

                <div className="order-success-items">
                    <h3>Order Items</h3>

                    {orderDetails.items.map(item => (
                        <div
                            className="order-success-item"
                            key={`${item.id}_${item.size}`}
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                            />

                            <div className="order-success-item-details">
                                <strong>{item.name}</strong>
                                <p>Size: {item.size}</p>
                                <p>Quantity: {item.quantity}</p>
                            </div>

                            <strong>
                                ${(item.price * item.quantity).toFixed(2)}
                            </strong>
                        </div>
                    ))}
                </div>

                <div className="order-success-address">
                    <h3>Delivery Address</h3>
                
                    <p>{orderDetails.name}</p>
                    <p>{orderDetails.address}</p>
                    <p>
                        {orderDetails.city}, {orderDetails.state} - {orderDetails.pinCode}
                    </p>
                    <p>Phone: {orderDetails.phone}</p>
                </div>


                <p className="order-demo-note">
                    This is a demo order. No actual payment has been
                    processed.
                </p>

                <button
                    className="checkout-home-button"
                    onClick={() => navigate("/")}
                >
                    CONTINUE SHOPPING
                </button>
            </div>
        </div>
        )
    }

    return (
        <div className="checkout">
            <h1>Checkout</h1>

            <div className="checkout-container">
                <div className="checkout-details">
                    <h2>Delivery Information</h2>
                    {Object.keys(savedAddress).length > 0 && (
                        <div className="saved-address-actions">
                            <button
                                type="button"
                                className="edit-address-button"
                                onClick={() => setIsEditingAddress(true)}
                            >
                                Edit Saved Address
                            </button>
                    
                            <button
                                type="button"
                                className="clear-address-button"
                                onClick={handleClearAddress}
                            >
                                Clear Saved Address
                            </button>
                        </div>
                    )}
                    <div className="checkout-navigation">
                        <button
                            type="button"
                            className="checkout-back-button"
                            onClick={() => navigate("/cart")}
                        >
                            ← Back to Cart
                        </button>
                    
                        <button
                            type="button"
                            className="checkout-continue-button"
                            onClick={() => navigate("/")}
                        >
                            Continue Shopping →
                        </button>
                    </div>
                    <form
                        key={`${JSON.stringify(savedAddress)}-${isEditingAddress}`}
                        className="checkout-form"
                        onSubmit={isEditingAddress ? handleSaveAddress : handlePlaceOrder}
                    >
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            defaultValue={currentUser?.name || ""}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            defaultValue={currentUser?.email || ""}
                            required
                        />

                        
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            defaultValue={savedAddress.phone || ""}
                            pattern="[6-9][0-9]{9}"
                            maxLength="10"
                            title="Enter a valid 10-digit Indian mobile number"
                            onInvalid={(e) =>
                                e.target.setCustomValidity(
                                    "Please enter a valid 10-digit mobile number starting with 6, 7, 8 or 9."
                                )
                            }
                            onInput={(e) => e.target.setCustomValidity("")}
                            required
                        />


                        <input
                            type="text"
                            name="address"
                            placeholder="Street Address"
                            defaultValue={savedAddress.address || ""}
                            required
                        />

                        <div className="checkout-form-row">
                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                defaultValue={savedAddress.city || ""}
                                required
                            />

                            <input
                                type="text"
                                name="state"
                                placeholder="State"
                                defaultValue={savedAddress.state || ""}
                                required
                            />
                        </div>

                        
                        <input
                            type="text"
                            name="pinCode"
                            placeholder="PIN Code"
                            defaultValue={savedAddress.pinCode || ""}
                            pattern="[0-9]{6}"
                            maxLength="6"
                            title="Enter a valid 6-digit PIN code"
                            onInvalid={(e) =>
                                e.target.setCustomValidity(
                                    "Please enter a valid 6-digit PIN code."
                                )
                            }
                            onInput={(e) => e.target.setCustomValidity("")}
                            required
                        />


                        {!isEditingAddress && (
                            <label className="save-address-option">
                                <input
                                    type="checkbox"
                                    checked={saveAddress}
                                    onChange={(e) => setSaveAddress(e.target.checked)}
                                />
                                Save this address for future orders
                            </label>
                        )}
                        
                        <div className="checkout-form-actions">
                            <button type="submit" disabled={isSubmitting}>
                                {isEditingAddress
                                    ? "SAVE ADDRESS"
                                    : isSubmitting
                                        ? "PLACING ORDER..."
                                        : "PLACE ORDER"}
                            </button>
                        
                            {isEditingAddress && (
                                <button
                                    type="button"
                                    onClick={() => setIsEditingAddress(false)}
                                >
                                    CANCEL
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div className="checkout-summary">
                    <h2>Order Summary</h2>

                    
                    {cartProducts.map(item => (
                        <div
                            className="checkout-summary-item"
                            key={`${item.id}_${item.size}`}
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                            />
                    
                            <div className="checkout-summary-item-details">
                                <p className="checkout-summary-item-name">
                                    {item.name}
                                </p>
                                <p>Size: {item.size}</p>
                                <p>Quantity: {item.quantity}</p>
                                <strong>
                                    ${(item.new_price * item.quantity).toFixed(2)}
                                </strong>
                            </div>
                        </div>
                    ))}

                    <div className="checkout-total-row">
    <p>Subtotal</p>
    <p>${getTotalCartAmount().toFixed(2)}</p>
</div>

{appliedPromoCode && (
    <div className="checkout-total-row checkout-discount">
        <p>Discount (10%)</p>
        <p>-${(getTotalCartAmount() - getDiscountedCartAmount()).toFixed(2)}</p>
    </div>
)}

<div className="checkout-total-row checkout-final-total">
    <h3>Total</h3>
    <h3>${getDiscountedCartAmount().toFixed(2)}</h3>
</div>
                </div>
            </div>
        </div>
    )
}
