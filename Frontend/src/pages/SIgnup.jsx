import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Info } from "lucide-react";
import useError from "../hooks/useError";
import { validateCredentials } from "../utils/util";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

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
      const validateData = validateCredentials(formData.email, formData.password)
      if(validateData.valid){
      const res = await fetch("http://127.0.0.1:8000/signup", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error("An error occured: " + data?.detail);

      // console.log(data);
      setNewError(null)
      navigate("/login");
    } else {
      throw new Error("An error occured: " + validateData.message)
    }
    } catch (e) {
      setNewError(e.message);
    }
  }

  return (
    <div>
      <Link to={"/"}>Go back Home</Link>
      <form className="login-form" onSubmit={handleSubmit}>
        <div>
          <h1>Sign Up</h1>
          {error && (
            <p className="error">
              <Info />
              <span>{error}</span>
            </p>
          )}
        </div>
        <div className="input">
          <label htmlFor="">Name:</label>
          <input
            type="text"
            value={formData.name}
            onChange={handleChange}
            name="name"
            placeholder="Enter your name"
          />
        </div>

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
        <button>Sign Up</button>
        <p>
          Already have an account? <Link to={"/login"}>Sign In</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
