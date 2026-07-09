import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function RegisterChild() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        study: "",
        amount: "",
        date: "",
        image: null
    });

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

    };

    const handleImage = (e) => {

        setFormData({
            ...formData,
            image: e.target.files[0]
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const login = localStorage.getItem("authLogin");

        const data = new FormData();

        data.append("name", formData.name);
        data.append("phone", formData.phone);
        data.append("email", formData.email);
        data.append(

    "registeredBy",

    login

);
        data.append("study", formData.study);
        data.append("amount", formData.amount);
        data.append("date", formData.date);
        data.append("image", formData.image);

        try {

            await axios.post(
                "http://localhost:5000/api/child/register",
                data
            );

            alert("Child Registered Successfully");

            navigate("/welcome-donor");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Registration Failed"
            );

        }

    };

    return (

        <div
            style={{
                width: "500px",
                margin: "40px auto",
                border: "1px solid #ccc",
                padding: "30px",
                borderRadius: "10px",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)"
            }}
        >

            <h1
                style={{
                    textAlign: "center",
                    marginBottom: "30px"
                }}
            >
                Register Child
            </h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Child Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                        width: "100%",
                        padding: "10px"
                    }}
                />

                <br /><br />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    style={{
                        width: "100%",
                        padding: "10px"
                    }}
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                        width: "100%",
                        padding: "10px"
                    }}
                />

                <br /><br />

                <input
                    type="text"
                    name="study"
                    placeholder="Study"
                    value={formData.study}
                    onChange={handleChange}
                    required
                    style={{
                        width: "100%",
                        padding: "10px"
                    }}
                />

                <br /><br />

                <input
                    type="number"
                    name="amount"
                    placeholder="Required Amount"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                    style={{
                        width: "100%",
                        padding: "10px"
                    }}
                />

                <br /><br />

                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    style={{
                        width: "100%",
                        padding: "10px"
                    }}
                />

                <br /><br />

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    required
                />

                <br /><br /><br />

                <button
                    type="submit"
                    style={{
                        width: "48%",
                        padding: "10px"
                    }}
                >
                    Register
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/welcome-donor")}
                    style={{
                        width: "48%",
                        padding: "10px",
                        marginLeft: "4%"
                    }}
                >
                    Back
                </button>

            </form>

        </div>

    );

}

export default RegisterChild;