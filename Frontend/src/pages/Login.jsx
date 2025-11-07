import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import useError from "../hooks/useError";
import { Info } from "lucide-react";
import { Context } from "../App";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const contextData = useContext(Context)

  const [error, setNewError] = useError();

  const navigate = useNavigate();

  function handleChange(e) {
    setFormData((prev) => {
      let previousData = { ...prev };
      previousData[e.target.name] = e.target.value;
      return previousData;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error("An error occured: " + data?.detail);

      if(data.token){
        localStorage.setItem("token", data.token)
      }

      contextData.setUserData(data)
      
      navigate("/dashboard");
    } catch (e) {
      setNewError(e.message);
    }
  }

  return (
    <div>
      <Link to={"/"}>Go back Home</Link>
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Log In</h1>
        {error && (
            <p className="error">
              <Info />
              <span>{error}</span>
            </p>
          )}
        <div className="input">
          <label htmlFor="">Email:</label>
          <input
            type="text"
            value={formData.email}
            onChange={handleChange}
            name="email"
            placeholder="Enter your email"
          />
        </div>

        <div className="input">
          <label htmlFor="">Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />
        </div>
        <button>Log In</button>
        <p>
          Don't have an account? <Link to={"/signup"}>Sign Up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
