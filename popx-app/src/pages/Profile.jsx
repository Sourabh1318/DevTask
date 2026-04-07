export default function Profile() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const index = parseInt(localStorage.getItem("currentUser"));

  const user = users[index];

  return (
    <div>
      <h2>Account Settings</h2>

      <img
        src="https://i.pravatar.cc/100"
        alt="profile"
        style={{ borderRadius: "50%" }}
      />

      <h3>{user?.name}</h3>
      <p>{user?.email}</p>

      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
    </div>
  );
}