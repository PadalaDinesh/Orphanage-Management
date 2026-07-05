import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function OrphanageAuth() {

  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(true);
  const [showOtp, setShowOtp] = useState(false);

  const [formData, setFormData] = useState({
    orphanageName: "",
    personName: "",
    phone: "",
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

    try {

      const res = await axios.post(
        "http://localhost:5000/api/orphanage/signup",
        formData
      );

      alert(res.data.message);

      if (res.data.success) {

        setIsSignup(false);

      }

    }

    catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Signup Failed"
      );

    }

  };

  const sendOtp = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/orphanage/send-otp",
        {
          login: formData.login
        }
      );

      alert(res.data.message);

      if (res.data.success) {

        setShowOtp(true);

      }

    }

    catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Unable to Send OTP"
      );

    }

  };

  const verifyOtp = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/orphanage/verify-otp",
        {
          login: formData.login,
          otp: formData.otp
        }
      );

      alert(res.data.message);

      if (res.data.success) {

        localStorage.setItem("login", formData.login);

        navigate("/welcome-orphanage");

      }

    }

    catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "OTP Verification Failed"
      );

    }

  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h1>Orphanage Login / Signup</h1>

        {

          isSignup ?

            <>

              <input
                className="auth-input"
                name="orphanageName"
                placeholder="Orphanage Name"
                onChange={handleChange}
              />

              <input
                className="auth-input"
                name="personName"
                placeholder="Person Name"
                onChange={handleChange}
              />

              <input
                className="auth-input"
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
              />

              <input
                className="auth-input"
                name="email"
                placeholder="Email Address"
                onChange={handleChange}
              />

              <button
                className="auth-btn"
                onClick={handleSignup}
              >
                Signup
              </button>

            </>

            :

            <>

              <input
                className="auth-input"
                name="login"
                placeholder="Email or Phone"
                onChange={handleChange}
              />

              {

                !showOtp ?

                  <button
                    className="auth-btn"
                    onClick={sendOtp}
                  >
                    Send OTP
                  </button>

                  :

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

              }

            </>

        }

        <p

          className="auth-toggle"

          onClick={() => {

            setIsSignup(!isSignup);

            setShowOtp(false);

          }}

        >

          {

            isSignup

              ? "Already have an account? Login"

              : "New User? Signup"

          }

        </p>

      </div>

    </div>

  );

}

export default OrphanageAuth;