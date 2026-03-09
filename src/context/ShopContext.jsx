import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
// import { getUserCart } from "../../../backend/controllers/cartController"; // Not used directly here

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "PKR:";
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(true);
  const [cartItems, setCartItems] = useState(() => {
    // For guest users, load cart from localStorage
    const storedCart = localStorage.getItem("cartItems");
    return storedCart ? JSON.parse(storedCart) : {};
  });
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Persist cart data in local storage (for guest users)
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Function to add product to cart
  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error("Select Product Size");
      return;
    }

    const updatedCart = { ...cartItems };
    updatedCart[itemId] = updatedCart[itemId] || {};
    updatedCart[itemId][size] = (updatedCart[itemId][size] || 0) + 1;

    setCartItems(updatedCart);

    if (token && user) {
      try {
        await axios.post(
          `${backendUrl}/api/cart/add`,
          { userId: user._id, itemId, size },
          { headers: { token } }
        );
        toast.success("Product added to cart!");
      } catch (error) {
        console.error(error.message);
        toast.error("Error adding product to cart");
      }
    }
  };

  // Get total cart count
  const getCartCount = () => {
    return Object.values(cartItems).reduce((total, sizes) => {
      return total + Object.values(sizes).reduce((sum, count) => sum + count, 0);
    }, 0);
  };

  // Update quantity of a cart item
  const updateQuantity = async (itemId, size, quantity) => {
    const updatedCart = { ...cartItems };

    if (quantity > 0) {
      updatedCart[itemId][size] = quantity;
    } else {
      delete updatedCart[itemId][size];
      if (Object.keys(updatedCart[itemId]).length === 0) {
        delete updatedCart[itemId];
      }
    }

    setCartItems(updatedCart);

    if (token && user) {
      try {
        await axios.post(
          `${backendUrl}/api/cart/update`,
          { userId: user._id, itemId, size, quantity },
          { headers: { token } }
        );
        toast.success("Cart updated!");
      } catch (error) {
        console.error(error.message);
        toast.error("Error updating cart");
      }
    }
  };

  // Get total cart amount
  const getCartAmount = () => {
    return Object.entries(cartItems).reduce((total, [itemId, sizes]) => {
      const product = products.find((p) => p._id === itemId);
      if (product) {
        return total + Object.entries(sizes).reduce(
          (sum, [size, quantity]) => sum + product.price * quantity,
          0
        );
      }
      return total;
    }, 0);
  };

  // Fetch products data
  const getProductsData = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`);
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error.message);
      toast.error("Error fetching products");
    }
  };

  // Load products when component mounts
  useEffect(() => {
    getProductsData();
  }, []);

  // Load token and user from localStorage when context mounts
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Fetch user cart when user and token are available
  useEffect(() => {
    if (user && token) {
      setCartItems({}); // Reset cart before fetching new user’s cart
      axios.post(
        `${backendUrl}/api/cart/get`,
        { userId: user._id },
        { headers: { token } }
      )
      .then((response) => {
        if (response.data.success) {
          setCartItems(response.data.cartData);
        } else {
          toast.error(response.data.message);
        }
      })
      .catch((error) => {
        console.error("Error fetching user cart:", error.message);
        toast.error("Error fetching cart data");
      });
    } else {
      setCartItems({}); // Clear cart if no user is logged in
    }
  }, [user, token, backendUrl]);
  // Logout function: clears user session and cart
  const logout = () => {
    setUser(null);
    setToken("");
    setCartItems({});
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    setCartItems,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    backendUrl,
    setToken,
    token,
    user,
    setUser,
    logout,
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
