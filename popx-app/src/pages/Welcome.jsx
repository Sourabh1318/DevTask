import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const current = localStorage.getItem("currentUser");

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      <div style={{ paddingBottom: "20px" }}>
        <h2>Welcome to PopX</h2>
        <p>Lorem ipsum dolor sit amet</p>

        <button onClick={() => navigate("/signup")}>
          Create Account
        </button>

        <button
          className="secondary"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>

        {/* Dynamic Bubbles */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginTop: "15px",
            flexWrap: "wrap",
          }}
        >
          {users.map((user, index) => (
            <div
              key={index}
              className="bubble"
              onClick={() => {
                localStorage.setItem("currentUser", index);
                navigate("/profile");
              }}
              style={{
                background:
                  current == index ? "#6c25ff" : "#ffd700",
                color: current == index ? "#fff" : "#000",
              }}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}