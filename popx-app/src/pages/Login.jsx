import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const index = users.findIndex(
      (u) =>
        u.email === form.email &&
        u.password === form.password
    );

    if (index !== -1) {
      localStorage.setItem("currentUser", index);
      navigate("/profile");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div>
      <h2>Signin to your PopX account</h2>

      <input
        value={form.email}
        placeholder="Email"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        value={form.password}
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}