import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Utensils, Mail, LockKeyhole } from "lucide-react";
import InputField from "../components/InputField";

function Login() {

  const navigate = useNavigate();

  const [role, setRole] = useState("student");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(event) {

    event.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
        setError("Please fill in all fields.");
        return;
    }

    if (password.length < 6) {
        setError("Password must contain at least 6 characters.");
        return;
    }

    if (role === "student") {
        navigate("/student/dashboard");
    } else {
        navigate("/admin/dashboard");
    }

  }

  return (

    <div className="login-container">

      <div className="login-card">

        {/* Branding */}

        <div className="brand">

          <div className="brand-icon">
            <Utensils size={28} />
          </div>

          <h2>MessMate</h2>

          <span>HOSTEL MESS PORTAL</span>

        </div>


        {/* Welcome Section */}

        <div className="welcome-section">

          <h1>Welcome Back!</h1>

          <p>Login to manage your hostel mess experience.</p>

        </div>


        {/* Role Selection */}

        <div className="role-selection">

          <button
            type="button"
            className={role === "student" ? "role-btn active" : "role-btn"}
            onClick={() => setRole("student")}
          >
            Student
          </button>

          <button
            type="button"
            className={role === "admin" ? "role-btn active" : "role-btn"}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>

        </div>


        {/* Login Form */}

        <form onSubmit={handleLogin}>

          <InputField
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />


          <div className="input-group">

            <label>Password</label>

            <div className="password-wrapper">

              <LockKeyhole size={18} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>


          <div className="forgot-password">
            <a href="#forgot-password">Forgot Password?</a>
          </div>


          {error && <p className="error-message">{error}</p>}


          <button type="submit" className="login-btn">
            Login as {role === "student" ? "Student" : "Admin"}
          </button>

        </form>


        <div className="login-footer">
          <p>Hostel Mess Management System © 2026</p>
        </div>

      </div>

    </div>

  );

}

export default Login;