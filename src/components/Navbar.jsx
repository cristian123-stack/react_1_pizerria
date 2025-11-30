import { useState } from "react";

const Navbar = () => {
  const [token, setToken] = useState(false);
  const total = 25000;

  const handleLogin = () => setToken(true);
  const handleLogout = () => setToken(false);

  const btnStyle = {
    background: "transparent",
    border: "1px solid white",
    color: "white",
    borderRadius: "8px",
  };

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark px-3 d-flex align-items-center">

      {/* TÍTULO */}
      <span className="navbar-brand text-white me-4 fw-bold">
        Pizzería Mamma Mia
      </span>

      {/* HOME */}
      <button className="btn me-2" style={btnStyle}>
        🍕 Home
      </button>

      {/* LOGIN / REGISTER / PROFILE / LOGOUT */}
      <div className="d-flex gap-2">
        {token ? (
          <>
            <button className="btn" style={btnStyle}>
              🔓 Profile
            </button>

            <button className="btn" style={btnStyle} onClick={handleLogout}>
              🔒 Logout
            </button>
          </>
        ) : (
          <>
            <button className="btn" style={btnStyle} onClick={handleLogin}>
              🔐 Login
            </button>

            <button className="btn" style={btnStyle}>
              🔐 Register
            </button>
          </>
        )}
      </div>

      {/* TOTAL AL EXTREMO DERECHO */}
      <div className="ms-auto">
        <button className="btn" style={btnStyle}>
          🛒 Total: ${total.toLocaleString("es-CL")}
        </button>
      </div>

    </nav>
  );
};

export default Navbar;
