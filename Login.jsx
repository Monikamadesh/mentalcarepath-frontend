import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const API = "http://localhost:5000/api";

export default function Login() {
  const [active, setActive] = useState(false); // false = Login form, true = Register form
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const post = async (path, body) => {
    const res = await fetch(`${API}/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return { ok: res.ok, data: await res.json() };
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    try {
      const { ok, data } = await post("login", {
        username: f.get("username"),
        password: f.get("password"),
      });
      if (ok) navigate("/phq-test");
      else setMessage(data.error);
    } catch {
      setMessage("Cannot reach the server. Is the backend running?");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const f = new FormData(form);
    try {
      const { ok, data } = await post("register", {
        username: f.get("username"),
        email: f.get("email"),
        password: f.get("password"),
      });
      if (ok) {
        form.reset();
        setActive(false);
        setMessage("Registered! Please log in.");
      } else setMessage(data.error);
    } catch {
      setMessage("Cannot reach the server. Is the backend running?");
    }
  };

  const switchTo = (toRegister) => (e) => {
    e.preventDefault();
    setMessage("");
    setActive(toRegister);
  };

  return (
    <div className="login-page">
      <div className={`auth-box ${active ? "active" : ""}`}>
        <div className="curved-shape"></div>
        <div className="curved-shape2"></div>

        <div className="form-box Login">
          <h2 className="animation" style={{ "--D": 0, "--S": 21 }}>Login</h2>
          <form onSubmit={handleLogin}>
            <div className="input-box animation" style={{ "--D": 1, "--S": 22 }}>
              <input name="username" type="text" required />
              <label>Username</label>
              <box-icon type="solid" name="user" color="gray"></box-icon>
            </div>
            <div className="input-box animation" style={{ "--D": 2, "--S": 23 }}>
              <input name="password" type="password" required />
              <label>Password</label>
              <box-icon name="lock-alt" type="solid" color="gray"></box-icon>
            </div>
            <div className="input-box animation" style={{ "--D": 3, "--S": 24 }}>
              <button className="btn" type="submit">Login</button>
            </div>
            <div className="regi-link animation" style={{ "--D": 4, "--S": 25 }}>
              <p>Don't have an account? <br /> <a href="#register" onClick={switchTo(true)}>Sign Up</a></p>
            </div>
            {!active && message && <p className="auth-message">{message}</p>}
          </form>
        </div>

        <div className="info-content Login">
          <h2 className="animation" style={{ "--D": 0, "--S": 20 }}>WELCOME BACK!</h2>
          <p className="animation" style={{ "--D": 1, "--S": 21 }}>
            We are happy to have you with us again. If you need anything, we are here to help.
          </p>
        </div>

        <div className="form-box Register">
          <h2 className="animation" style={{ "--li": 17, "--S": 0 }}>Register</h2>
          <form onSubmit={handleRegister}>
            <div className="input-box animation" style={{ "--li": 18, "--S": 1 }}>
              <input name="username" type="text" required />
              <label>Username</label>
              <box-icon type="solid" name="user" color="gray"></box-icon>
            </div>
            <div className="input-box animation" style={{ "--li": 19, "--S": 2 }}>
              <input name="email" type="email" required />
              <label>Email</label>
              <box-icon name="envelope" type="solid" color="gray"></box-icon>
            </div>
            <div className="input-box animation" style={{ "--li": 19, "--S": 3 }}>
              <input name="password" type="password" required />
              <label>Password</label>
              <box-icon name="lock-alt" type="solid" color="gray"></box-icon>
            </div>
            <div className="input-box animation" style={{ "--li": 20, "--S": 4 }}>
              <button className="btn" type="submit">Register</button>
            </div>
            <div className="regi-link animation" style={{ "--li": 21, "--S": 5 }}>
              <p>Already have an account? <br /> <a href="#login" onClick={switchTo(false)}>Sign In</a></p>
            </div>
            {active && message && <p className="auth-message">{message}</p>}
          </form>
        </div>

        <div className="info-content Register">
          <h2 className="animation" style={{ "--li": 17, "--S": 0 }}>WELCOME!</h2>
          <p className="animation" style={{ "--li": 18, "--S": 1 }}>
            We’re delighted to have you here. If you need any assistance, feel free to reach out.
          </p>
        </div>
      </div>
    </div>
  );
}
