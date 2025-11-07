import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      Welcome to Nigerian States Application <Link to={"/signup"}>Sign Up</Link> or{" "}
      <Link to={"/login"}>Log In</Link> to get started
    </div>
  );
};

export default Home;
