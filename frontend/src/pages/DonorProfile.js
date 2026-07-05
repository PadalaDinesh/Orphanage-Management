import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function DonorProfile() {

    const navigate = useNavigate();

    const [donor, setDonor] = useState(null);
    const [history, setHistory] = useState([]);
    const [totalAmount, setTotalAmount] = useState(0);
    const [totalDonations, setTotalDonations] = useState(0);

    useEffect(() => {

        if (
            localStorage.getItem("authRole") !== "donor" ||
            !localStorage.getItem("authLogin")
        ) {
            navigate("/donor-auth");
            return;
        }

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const login = localStorage.getItem("authLogin");

            const res = await axios.get(
                `http://localhost:5000/api/donor/profile/${login}`
            );

            if (res.data.success) {

                setDonor(res.data.donor);
                setHistory(res.data.history);
                setTotalAmount(res.data.totalAmount);
                setTotalDonations(res.data.totalDonations);

            }

        } catch (error) {

            console.log(error);
            alert("Unable to load profile.");

        }

    };

    const logout = () => {

        localStorage.removeItem("authRole");
        localStorage.removeItem("authLogin");

        navigate("/donor-auth");

    };

    if (!donor) {

        return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

    }

    return (

        <div
            style={{
                width: "90%",
                margin: "30px auto",
                fontFamily: "Arial"
            }}
        >

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "25px"
                }}
            >

                <h1>Donor Profile</h1>

                <div>

                    <button
                        onClick={() => navigate("/welcome-donor")}
                        style={{ marginRight: "10px" }}
                    >
                        Dashboard
                    </button>

                    <button onClick={logout}>
                        Logout
                    </button>

                </div>

            </div>

            <div
                style={{
                    border: "1px solid #ccc",
                    padding: "20px",
                    borderRadius: "8px",
                    marginBottom: "25px"
                }}
            >

                <h2>Personal Information</h2>

                <p>
                    <b>Name :</b> {donor.name}
                </p>

                <p>
                    <b>Email :</b> {donor.email}
                </p>

                <p>
                    <b>Mobile :</b> {donor.mobile}
                </p>

            </div>

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    marginBottom: "30px"
                }}
            >

                <div
                    style={{
                        flex: 1,
                        border: "1px solid gray",
                        padding: "20px",
                        borderRadius: "8px",
                        textAlign: "center"
                    }}
                >

                    <h2>Total Donations</h2>

                    <h1>{totalDonations}</h1>

                </div>

                <div
                    style={{
                        flex: 1,
                        border: "1px solid gray",
                        padding: "20px",
                        borderRadius: "8px",
                        textAlign: "center"
                    }}
                >

                    <h2>Total Amount Donated</h2>

                    <h1>₹{totalAmount}</h1>

                </div>

            </div>

            <h2>Donation History</h2>

            {

                history.length === 0 ?

                    (

                        <h3>No Donations Yet</h3>

                    )

                    :

                    (

                        history.map((item) => (

                            <div

                                key={item._id}

                                style={{

                                    border: "1px solid gray",

                                    borderRadius: "8px",

                                    padding: "15px",

                                    marginBottom: "15px"

                                }}

                            >

                                <h3>

                                    {

                                        item.type === "child_registration"

                                            ? "Child Donation"

                                            : "Organization Need Donation"

                                    }

                                </h3>

                                <p>

                                    <b>Amount :</b>

                                    ₹{item.amount}

                                </p>

                                <p>

                                    <b>Payment :</b>

                                    {item.paymentMethod}

                                </p>

                                <p>

                                    <b>Transaction ID :</b>

                                    {item.transactionId}

                                </p>

                                <p>

                                    <b>Date :</b>

                                    {

                                        new Date(

                                            item.createdAt

                                        ).toLocaleString()

                                    }

                                </p>

                            </div>

                        ))

                    )

            }

        </div>

    );

}

export default DonorProfile;