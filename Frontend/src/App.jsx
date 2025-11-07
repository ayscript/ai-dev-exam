import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Suspense } from "react";
import Home from "./pages/Home";
import Signup from "./pages/SIgnup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { useState, createContext } from "react";

const Context = createContext();

function App() {
  const [userData, setUserData] = useState(null)

  return (
    <>
      <Context.Provider value={{userData, setUserData}}>
          <Routes>
            <Route path="/" Component={Home} />
            <Route path="/signup" Component={Signup} />
            <Route path="/login" Component={Login} />
            <Route path="/dashboard" Component={Dashboard} />
            <Route path="*" element={<div>404: Page not found</div>} />
          </Routes>
      </Context.Provider>
    </>
  );
}

export {Context}
export default App;