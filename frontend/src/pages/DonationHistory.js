import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./DonationHistory.css";

function DonationHistory() {

    const navigate = useNavigate();

    const [history, setHistory] = useState([]);

    useEffect(() => {

        if (
            localStorage.getItem("authRole") !== "donor" ||
            !localStorage.getItem("authLogin")
        ) {

            navigate("/donor-auth");
            return;

        }

        loadHistory();

    }, []);

    const loadHistory = async () => {

        try {

            const login = localStorage.getItem("authLogin");

            const res = await axios.get(

                `http://localhost:5000/api/donation/history/${login}`

            );

            if (res.data.success) {

                setHistory(res.data.history);

            }

        }

        catch (error) {

            console.log(error);

            alert("Unable to load donation history");

        }

    };

    return (

        <div className="history-container">

            <div className="history-header">

                <h1>Donation History</h1>

                <button
                    className="back-btn"
                    onClick={() => navigate("/welcome-donor")}
                >
                    Back to Dashboard
                </button>

            </div>

            {

                history.length === 0 ?

                    (

                        <h3 className="no-history">No Donations Found</h3>

                    )

                    :

                    (

                        history.map((item) => (

                            <div

                                key={item._id}

                                className="history-card"

                            >

                                <h3 className="history-title">

                                    {item.type === "child_registration"

                                        ? "Child Donation"

                                        : "Organization Need"}

                                </h3>

                                <p>

                                    <b>Amount :</b> ₹{item.amount}

                                </p>

                                <p>

                                    <b>Payment :</b> {item.paymentMethod}

                                </p>

                                <p>

                                    <b>Transaction ID :</b> {item.transactionId}

                                </p>

                                <p>

                                    <b>Date :</b>{" "}

                                    {new Date(

                                        item.createdAt

                                    ).toLocaleString()}

                                </p>

                            </div>

                        ))

                    )

            }

        </div>

    );

}

export default DonationHistory;