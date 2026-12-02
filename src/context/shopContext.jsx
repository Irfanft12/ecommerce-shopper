import { createContext, useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import allProducts from "../assets/all_product"

export const ShopContext = createContext(null)

const ShopContextProvider = (props) => {
    const [currentUser, setCurrentUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem("currentUser")
            return savedUser ? JSON.parse(savedUser) : null
        } catch {
            return null
        }
    })
   const [cartItems, setCartItems] = useState(() => {
        try {
            const cartKey = currentUser
                ? `cartItems_${currentUser.email}`
                : "cartItems_guest"
    
            const savedCart = localStorage.getItem(cartKey)
            return savedCart ? JSON.parse(savedCart) : {}
        } catch {
            return {}
        }
    })

    const [orders, setOrders] = useState(() => {
        try {
            const savedOrders = localStorage.getItem("orders")
            return savedOrders ? JSON.parse(savedOrders) : []
        } catch {
            return []
        }
    })

    useEffect(() => {
        const cartKey = currentUser
            ? `cartItems_${currentUser.email}`
            : "cartItems_guest"
    
        localStorage.setItem(cartKey, JSON.stringify(cartItems))
    }, [cartItems, currentUser])

    useEffect(() => {
        localStorage.setItem("orders", JSON.stringify(orders))
    }, [orders])

    const [showMenu, setShowMenu] = useState(false)
    const [appliedPromoCode, setAppliedPromoCode] = useState(() => {
        return localStorage.getItem("appliedPromoCode") || ""
    })
    
    const [discountPercentage, setDiscountPercentage] = useState(() => {
        return Number(localStorage.getItem("discountPercentage")) || 0
    })

    useEffect(() => {
    localStorage.setItem("appliedPromoCode", appliedPromoCode)
    localStorage.setItem("discountPercentage", discountPercentage)
}, [appliedPromoCode, discountPercentage])

    const addToCart = (itemId, size) => {
        const cartKey = `${itemId}_${size}`

        setCartItems(prev => ({
            ...prev,
            [cartKey]: (prev[cartKey] || 0) + 1
        }))
    }

    const removeFromCart = (cartKey) => {
        setCartItems(prev => {
            const updatedCart = { ...prev }
            delete updatedCart[cartKey]
            return updatedCart
        })
    }

    const updateCartQuantity = (cartKey, quantity) => {
        setCartItems(prev => ({
            ...prev,
            [cartKey]: Math.max(0, quantity)
        }))
    }

    const clearCart = () => {
        setCartItems({})
        setAppliedPromoCode("")
        setDiscountPercentage(0)
    }

    const loginUser = (user) => {
        try {
            const savedCart = localStorage.getItem(
                `cartItems_${user.email}`
            )
    
            setCartItems(savedCart ? JSON.parse(savedCart) : {})
        } catch {
            setCartItems({})
        }
    
        setCurrentUser(user)
    }
    
    const logoutUser = () => {
        setCartItems({})
        setCurrentUser(null)
    }

    const saveOrder = (order) => {
        setOrders(prev => [order, ...prev])
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0

        for (const cartKey in cartItems) {
            const [itemId] = cartKey.split("_")
            const itemInfo = allProducts.find(
                product => product.id === Number(itemId)
            )

            if (itemInfo && cartItems[cartKey] > 0) {
                totalAmount += itemInfo.new_price * cartItems[cartKey]
            }
        }

        return totalAmount
    }

    const applyPromoCode = (code) => {
        if (typeof code === "string" && code.trim().toUpperCase() === "SAVE10") {
            setAppliedPromoCode("SAVE10")
            setDiscountPercentage(10)
            return true
        }
    
        return false
    }
    
    const removePromoCode = () => {
        setAppliedPromoCode("")
        setDiscountPercentage(0)
    }
    
    const getDiscountedCartAmount = () => {
        const subtotal = getTotalCartAmount()
        return subtotal - (subtotal * discountPercentage / 100)
    }

    const getTotalCartItems = () => {
        return Object.values(cartItems).reduce(
            (total, quantity) => total + quantity,
            0
        )
    }

    function toggleMobileMenu() {
        setShowMenu(!showMenu)
    }

    const closeMobileMenu = useCallback(() => {
        setShowMenu(false)
    }, [])

    const contextValue = {
        allProducts,
        cartItems,
        getTotalCartItems,
        getTotalCartAmount,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        showMenu,
        toggleMobileMenu,
        closeMobileMenu,
        orders,
        saveOrder,
        appliedPromoCode,
        applyPromoCode,
        removePromoCode,
        getDiscountedCartAmount,
        currentUser,
        setCurrentUser,
        loginUser,
        logoutUser,
    }

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

ShopContextProvider.propTypes = {
    children: PropTypes.node.isRequired
}

export default ShopContextProvider
