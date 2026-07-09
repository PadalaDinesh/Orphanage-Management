import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./NeedDetails.css";

function NeedDetails() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [need, setNeed] = useState(null);

    const [loading, setLoading] = useState(true);

    const [showModal, setShowModal] = useState(false);

    const [amount, setAmount] = useState("");

    const [paymentMethod, setPaymentMethod] = useState("");

    useEffect(() => {

        if (
            localStorage.getItem("authRole") !== "donor" ||
            !localStorage.getItem("authLogin")
        ) {

            navigate("/donor-auth");

            return;

        }

        loadNeed();

    }, []);

    const loadNeed = async () => {

        try {

            const res = await axios.get(

                `http://localhost:5000/api/needs/${id}`

            );

            if (res.data.success) {

                setNeed(res.data.need);

            }

        }

        catch (error) {

            console.log(error);

            alert("Unable to load need.");

        }

        finally {

            setLoading(false);

        }

    };

    const donate = async () => {

        if (!amount || Number(amount) <= 0) {

            alert("Enter valid amount");

            return;

        }

        if (!paymentMethod) {

            alert("Select payment method");

            return;

        }

        const transactionId =

            "TXN" + Date.now();

        try {

            await axios.post(

                "http://localhost:5000/api/donation/need",

                {

                    needId: need._id,

                    donorLogin:

                        localStorage.getItem("authLogin"),

                    amount: Number(amount),

                    paymentMethod,

                    transactionId

                }

            );

            alert(

                "Donation Successful\nTransaction ID : " +

                transactionId

            );

            setShowModal(false);

            setAmount("");

            setPaymentMethod("");

            loadNeed();

        }

        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Donation Failed"

            );

        }

    };

    if (loading) {

        return <h2 className="loading">Loading...</h2>;

    }

    if (!need) {

        return <h2 className="loading">Need Not Found</h2>;

    }

    const percent = Math.min(

        100,

        Math.round(

            (need.donatedAmount /

                need.targetAmount) * 100

        ) || 0

    );

    const remaining =

        need.targetAmount -

        need.donatedAmount;return (

    <div className="need-details-container">

        {/* ================= TOP BAR ================= */}

        <div className="back-row">

            <button
                className="back-btn"
                onClick={() => navigate("/welcome-donor")}
            >
                ← Back
            </button>

        </div>

        {/* ================= MAIN CONTENT ================= */}

        <div className="details-grid">

            {/* ================= LEFT SIDE ================= */}

            <div className="left-section">

                <img

                    src={`http://localhost:5000/uploads/${need.image}`}

                    alt={need.title}

                    className="need-banner"

                />

                <div className="title-row">

                    <div>

                        <h1>{need.title}</h1>

                        <p className="organization">

                            📍 {need.organizationName}

                        </p>

                    </div>

                    <span className="verified">

                        ✔ Verified

                    </span>

                </div>

                <span className="category-badge">

                    {need.category}

                </span>

                {/* ================= PROGRESS ================= */}

                <div className="progress-card">

                    <div className="amount-row">

                        <div>

                            <small>Raised</small>

                            <h2>

                                ₹{need.donatedAmount}

                            </h2>

                        </div>

                        <div>

                            <small>Goal</small>

                            <h2>

                                ₹{need.targetAmount}

                            </h2>

                        </div>

                    </div>

                    <div className="progress-bar">

                        <div

                            className="progress-fill"

                            style={{

                                width: `${percent}%`

                            }}

                        ></div>

                    </div>

                    <div className="stats-row">

                        <div>

                            <small>Remaining</small>

                            <h3>

                                ₹{remaining}

                            </h3>

                        </div>

                        <div>

                            <small>Progress</small>

                            <h3>

                                {percent}%

                            </h3>

                        </div>

                    </div>

                </div>

                {/* ================= ABOUT ================= */}

                <div className="about-card">

                    <h2>

                        About This Need

                    </h2>

                    <p>

                        {need.description}

                    </p>

                </div>

            </div>

            {/* ================= RIGHT SIDE ================= */}

            <div className="right-section">

                <div className="donation-card">

                    <h2>

                        Make a Donation

                    </h2>

                    <p>

                        Help us reach our goal.

                    </p>

                    <button

                        className="donate-button"

                        onClick={() =>

                            setShowModal(true)

                        }

                    >

                        ❤️ Donate Now

                    </button>

                    <hr />

                    <p>

                        <strong>Raised :</strong>

                        ₹{need.donatedAmount}

                    </p>

                    <p>

                        <strong>Goal :</strong>

                        ₹{need.targetAmount}

                    </p>

                    <p>

                        <strong>Deadline :</strong>

                        {

                            new Date(

                                need.deadline

                            ).toLocaleDateString()

                        }

                    </p>

                </div>

                <div className="verify-card">

                    <h3>

                        Verification Status

                    </h3>

                    <div className="verify-item">

                        ✔ Orphanage Verified

                    </div>

                    <div className="verify-item">

                        ✔ Bank Verified

                    </div>

                    <div className="verify-item">

                        ✔ Documents Checked

                    </div>

                    <div className="verify-item">

                        ✔ HopeBridge Approved

                    </div>

                </div>

            </div>

        </div>
                    {/* ================= DONATION MODAL ================= */}

            {

                showModal && (

                    <div className="modal-overlay">

                        <div className="donation-modal">

                            <h2>💝 Make a Donation</h2>

                            <p className="modal-subtitle">

                                Every contribution brings hope to a child.

                            </p>

                            <input

                                type="number"

                                placeholder="Enter Donation Amount"

                                value={amount}

                                onChange={(e) =>

                                    setAmount(e.target.value)

                                }

                            />

                            <select

                                value={paymentMethod}

                                onChange={(e) =>

                                    setPaymentMethod(e.target.value)

                                }

                            >

                                <option value="">

                                    Select Payment Method

                                </option>

                                <option value="UPI">

                                    UPI

                                </option>

                                <option value="Card">

                                    Credit / Debit Card

                                </option>

                                <option value="Net Banking">

                                    Net Banking

                                </option>

                            </select>

                            <div className="modal-buttons">

                                <button

                                    className="confirm-btn"

                                    onClick={donate}

                                >

                                    ❤️ Donate

                                </button>

                                <button

                                    className="cancel-btn"

                                    onClick={() => {

                                        setShowModal(false);

                                        setAmount("");

                                        setPaymentMethod("");

                                    }}

                                >

                                    Cancel

                                </button>

                            </div>

                        </div>

                    </div>

                )

            }

            {/* ================= RECENT DONATION INFO ================= */}

            <div className="recent-card">

                <h2>

                    Donation Information

                </h2>

                <div className="recent-row">

                    <span>Total Raised</span>

                    <strong>

                        ₹{need.donatedAmount}

                    </strong>

                </div>

                <div className="recent-row">

                    <span>Target Amount</span>

                    <strong>

                        ₹{need.targetAmount}

                    </strong>

                </div>

                <div className="recent-row">

                    <span>Remaining</span>

                    <strong>

                        ₹{remaining}

                    </strong>

                </div>

                <div className="recent-row">

                    <span>Progress</span>

                    <strong>

                        {percent}%

                    </strong>

                </div>

            </div>

        </div>

    );

}

export default NeedDetails;