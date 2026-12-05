import { useState } from "react";
import logo from "../assets/Applogo.jpg";

function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError("Enter your username and password.");
      return;
    }
    onLogin(username.trim());
  };

  const input =
    "mx-auto my-2 block h-10 w-[250px] rounded-xl bg-white px-3 text-[11px] text-slate-800";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full flex-col items-center pt-[70px]"
    >
      <img
        src={logo}
        alt="Task Flow logo"
        className="h-[150px] w-[150px] rounded-[42px] border-[20px] border-white object-cover"
      />
      <h2 className="mt-6 text-xl text-[#0b2a4a]">Welcome to</h2>
      <h1 className="mb-3 text-3xl font-medium text-[#0b2a4a]">Task Flow</h1>
      <input
        className={input}
        placeholder="Please Enter Your Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        className={input}
        type="password"
        placeholder="Please Enter Your Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p className="text-xs text-red-200">{error}</p>}
      <button
        type="submit"
        className="mt-3 h-10 w-[250px] rounded-xl bg-[#0b2a4a] text-sm text-white"
      >
        Login
      </button>
    </form>
  );
}

export default LoginScreen;
