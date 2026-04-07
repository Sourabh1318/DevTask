import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleSubmit = () => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = [...users, form];

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", users.length);

    navigate("/profile");
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "10px",
      }}
    >
      <div>
        <h2>Create your PopX account</h2>

        <label>Full Name*</label>
        <input
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <label>Phone number*</label>
        <input
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <label>Email address*</label>
        <input
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <label>Password*</label>
        <input
          type="password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <label>Company name</label>
        <input
          value={form.company}
          onChange={(e) =>
            setForm({ ...form, company: e.target.value })
          }
        />

        <p>Are you an Agency?</p>

        <div style={{ display: "flex", gap: "15px" }}>
          <label>
            <input
              type="radio"
              name="agency"
              value="Yes"
              checked={form.agency === "Yes"}
              onChange={(e) =>
                setForm({ ...form, agency: e.target.value })
              }
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
              value="No"
              checked={form.agency === "No"}
              onChange={(e) =>
                setForm({ ...form, agency: e.target.value })
              }
            />
            No
          </label>
        </div>
      </div>

      <button onClick={handleSubmit}>Create Account</button>
    </div>
  );
}