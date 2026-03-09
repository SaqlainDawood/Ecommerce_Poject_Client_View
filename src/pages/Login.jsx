import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {

  const backendUrl = "http://localhost:8000"
  const [currentState, setCurrentState] = useState("Login");
  const { token, setToken, navigate,} = useContext(ShopContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (currentState === "Sign Up") {
        const url = backendUrl + "/api/user/register";
        console.log("Requesting:", url); // Debugging line
        const response = await axios.post(url, { name, email, password });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          toast.success("Registration successful!");
          // Redirect user after successful registration (optional)
          navigate("/");  // Example redirect, adjust based on your app structure
        } else {
          toast.error(response.data.message);
        }
      } else {
        const url = backendUrl + "/api/user/login";
        const response = await axios.post(url, { email, password });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          toast.success("Login successful!");
          // Redirect user after successful login (optional)
          navigate("/");  // Example redirect, adjust based on your app structure
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.error("Error:", error.message);
      toast.error("Something went wrong. Please try again.");
    }
  };

  useEffect(()=>{
    if(token){
      navigate('/')
    }
  },[token])

  return (
    <form
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
      onSubmit={onSubmitHandler}
    >
      {/* Heading */}
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="outfit-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>

      {/* Conditional Name Field */}
      {currentState === "Sign Up" && (
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          className="w-full px-3 py-2 border border-gray-800"
          placeholder="Name"
          required
        />
      )}

      {/* Common Fields */}
      <input
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        type="email"
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="Email"
        required
      />
      <input
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        type="password"
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="Password"
        required
      />

      {/* Links */}
      <div className="w-full flex justify-between text-sm mt-[-8px]">
        <p className="cursor-pointer">Forgot your password?</p>
        <p
          className="cursor-pointer"
          onClick={() =>
            setCurrentState((prevState) => (prevState === "Login" ? "Sign Up" : "Login"))
          }
        >
          {currentState === "Login" ? "Create Account" : "Login Here"}
        </p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-black text-white font-light px-8 py-2 mt-4"
      >
        {currentState === "Login" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );
};

export default Login;
