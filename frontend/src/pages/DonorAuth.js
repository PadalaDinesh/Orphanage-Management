import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function DonorAuth() {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(true);
  const [showOtp, setShowOtp] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    login: "",
    otp: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/donor/signup",
      formData
    );

    alert(res.data.message);
  };

  const sendOtp = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/donor/send-otp",
      {
        login: formData.login
      }
    );

    alert(res.data.message);

    if (res.data.success) {
      setShowOtp(true);
    }
  };

  const verifyOtp = async () => {
    const res = await axios.post(
        "http://localhost:5000/api/donor/verify-otp",
        {
            login: formData.login,
            otp: formData.otp
        }
    );

    alert(res.data.message);

    if (res.data.success) {

        localStorage.setItem("authRole", "donor");
        localStorage.setItem("authLogin", formData.login);

        navigate("/welcome-donor");
    }
};

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>Donor Login / Signup</h1>

        {isSignup ? (
          <>
            <input
              className="auth-input"
              name="name"
              placeholder="Enter Your Name"
              onChange={handleChange}
            />

            <input
              className="auth-input"
              name="mobile"
              placeholder="Enter Mobile Number"
              onChange={handleChange}
            />

            <input
              className="auth-input"
              name="email"
              placeholder="Enter Email Address"
              onChange={handleChange}
            />

            <button
              className="auth-btn"
              onClick={handleSignup}
            >
              Signup
            </button>
          </>
        ) : (
          <>
            <input
              className="auth-input"
              name="login"
              placeholder="Email or Mobile Number"
              onChange={handleChange}
            />

            {!showOtp ? (
              <button
                className="auth-btn"
                onClick={sendOtp}
              >
                Send OTP
              </button>
            ) : (
              <>
                <input
                  className="auth-input"
                  name="otp"
                  placeholder="Enter OTP"
                  onChange={handleChange}
                />

                <button
                  className="auth-btn"
                  onClick={verifyOtp}
                >
                  Verify OTP
                </button>
              </>
            )}
          </>
        )}

        <p
          className="auth-toggle"
          onClick={() => {
            setIsSignup(!isSignup);
            setShowOtp(false);
          }}
        >
          {isSignup
            ? "Already have an account? Login"
            : "New User? Signup"}
        </p>

      </div>
    </div>
  );
}

export default DonorAuth;