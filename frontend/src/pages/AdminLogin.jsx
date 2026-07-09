import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const login = async () => {

        if (!email || !password) {

            return alert("Please fill all fields");

        }

        try {

            setLoading(true);

            const res = await axios.post(

                "http://localhost:5000/api/admin/login",

                {

                    email,

                    password

                }

            );

            alert(res.data.message);

            if (res.data.success) {

                localStorage.setItem(

                    "adminToken",

                    res.data.token

                );

                localStorage.setItem(

                    "adminEmail",

                    res.data.admin.email

                );

                localStorage.setItem(

                    "adminName",

                    res.data.admin.name

                );

                navigate("/admin/dashboard");

            }

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Login Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div
            style={{
                width: "420px",
                margin: "80px auto",
                padding: "30px",
                borderRadius: "12px",
                background: "#fff",
                boxShadow: "0 0 20px rgba(0,0,0,.15)"
            }}
        >

            <h2
                style={{
                    textAlign: "center",
                    marginBottom: "30px"
                }}
            >

                HopeBridge Admin Login

            </h2>

            <input

                type="email"

                placeholder="Email"

                value={email}

                onChange={(e)=>setEmail(e.target.value)}

                style={{

                    width:"100%",

                    padding:"12px"

                }}

            />

            <br/>

            <br/>

            <input

                type="password"

                placeholder="Password"

                value={password}

                onChange={(e)=>setPassword(e.target.value)}

                style={{

                    width:"100%",

                    padding:"12px"

                }}

            />

            <br/>

            <br/>

            <button

                onClick={login}

                disabled={loading}

                style={{

                    width:"100%",

                    padding:"12px",

                    cursor:"pointer"

                }}

            >

                {

                    loading ?

                    "Logging in..."

                    :

                    "Login"

                }

            </button>

        </div>

    );

}

export default AdminLogin;