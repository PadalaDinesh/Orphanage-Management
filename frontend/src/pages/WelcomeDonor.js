import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./WelcomeDonor.css";

function WelcomeDonor() {

    const navigate = useNavigate();

    const [children, setChildren] = useState([]);
    const [needs, setNeeds] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [selectedId, setSelectedId] = useState("");
    const [selectedType, setSelectedType] = useState("");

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

        loadChildren();
        loadNeeds();

    }, []);

    // ==========================
    // LOAD CHILDREN
    // ==========================

    const loadChildren = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/child/all"
            );

            setChildren(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    // ==========================
    // LOAD NEEDS
    // ==========================

    const loadNeeds = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/needs/all"
            );

            setNeeds(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    // ==========================
    // LOGOUT
    // ==========================

    const logout = () => {

        localStorage.removeItem("authRole");
        localStorage.removeItem("authLogin");

        navigate("/donor-auth");

    };

    // ==========================
    // OPEN DONATION MODAL
    // ==========================

    const donate = (id, type) => {

        setSelectedId(id);
        setSelectedType(type);

        setAmount("");
        setPaymentMethod("");

        setShowModal(true);

    };

    // ==========================
    // SUBMIT DONATION
    // ==========================

    const submitDonation = async () => {

        if (!amount || Number(amount) <= 0) {

            alert("Enter valid amount");
            return;

        }

        if (!paymentMethod) {

            alert("Select payment method");
            return;

        }

        const transactionId = "TXN" + Date.now();

        try {

            if (selectedType === "child") {

                await axios.post(
                    "http://localhost:5000/api/donation/child",
                    {
                        childId: selectedId,
                        donorLogin: localStorage.getItem("authLogin"),
                        amount: Number(amount),
                        paymentMethod,
                        transactionId
                    }
                );

            }

            if (selectedType === "need") {

                await axios.post(
                    "http://localhost:5000/api/donation/need",
                    {
                        needId: selectedId,
                        donorLogin: localStorage.getItem("authLogin"),
                        amount: Number(amount),
                        paymentMethod,
                        transactionId
                    }
                );

            }

            alert(
                "Donation Successful\nTransaction ID : " +
                transactionId
            );

            setShowModal(false);

            loadChildren();
            loadNeeds();

        }

        catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Donation Failed"
            );

        }

    };

    return (

        <div className="dashboard">

            {/* ================= HEADER ================= */}

            <div className="dashboard-header">

                <div>

                    <h1>HopeBridge Donor Dashboard</h1>

                    <p>
                        Support children's education and transform lives with every donation.
                    </p>

                </div>

                <div className="header-buttons">

                    <button
                        onClick={() => navigate("/register-child")}
                    >
                        + Register Child
                    </button>

                    <button
                        onClick={() => navigate("/donor-profile")}
                    >
                        My Profile
                    </button>

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </div>

            {/* ================= REGISTERED CHILDREN ================= */}

            <div className="section-title">

                <h2>👦 Registered Children</h2>

            </div>

            <div className="children-grid">

                {

                    children.length === 0 ?

                    (

                        <div className="empty-card">

                            No Registered Children Found

                        </div>

                    )

                    :

                    (

                        children.map((child) => {

                            const percent = Math.min(
                                100,
                                Math.round(
                                    (child.donatedAmount /
                                        child.targetAmount) *
                                        100
                                ) || 0
                            );

                            return (

                                <div
                                    key={child._id}
                                    className="child-card"
                                >

                                    <div className="image-wrapper">

                                        <img
                                            src={`http://localhost:5000/uploads/${child.image}`}
                                            alt={child.name}
                                            className="child-image"
                                        />

                                        <div className="image-overlay">

                                            <h3>{child.name}</h3>

                                            <span>
                                                {child.study}
                                            </span>

                                        </div>

                                    </div>

                                    <div className="child-body">

                                        <div className="info-row">
                                            <span>📞 Phone</span>
                                            <strong>{child.phone}</strong>
                                        </div>

                                        <div className="info-row">
                                            <span>📧 Email</span>
                                            <strong>{child.email}</strong>
                                        </div>

                                        <div className="info-row">
                                            <span>🎯 Target</span>
                                            <strong>₹{child.targetAmount}</strong>
                                        </div>

                                        <div className="info-row">
                                            <span>❤️ Raised</span>
                                            <strong>₹{child.donatedAmount}</strong>
                                        </div>

                                        <div className="info-row">
                                            <span>💰 Remaining</span>
                                            <strong>₹{child.remainingAmount}</strong>
                                        </div>

                                        <div className="progress-header">

                                            <span>Funding Progress</span>

                                            <span>{percent}%</span>

                                        </div>

                                        <div className="progress-box">

                                            <div
                                                className="progress-fill"
                                                style={{
                                                    width: `${percent}%`
                                                }}
                                            ></div>

                                        </div>

                                        <div className="progress-text">

                                            {percent}% Funded

                                        </div>

                                        <div className="info-row">

                                            <span>📅 Registered</span>

                                            <strong>
                                                {new Date(child.date).toLocaleDateString()}
                                            </strong>

                                        </div>

                                        <button
                                            className="donate-btn"
                                            onClick={() =>
                                                donate(child._id, "child")
                                            }
                                        >

                                            ❤️ Donate Now

                                        </button>

                                    </div>

                                </div>

                            );

                        })

                    )

                }

            </div>            {/* ================= ORGANIZATION NEEDS ================= */}

            <div className="section-title">

                <h2>🏢 Organization Needs</h2>

            </div>

            <div className="needs-grid">

                {

                    needs.length === 0 ?

                    (

                        <div className="empty-card">

                            No Organization Needs Found

                        </div>

                    )

                    :

                    (

                        needs.map((need) => {

                            const percent = Math.min(
                                100,
                                Math.round(
                                    (need.donatedAmount /
                                        need.targetAmount) *
                                        100
                                ) || 0
                            );

                            return (

                                <div
                                    key={need._id}
                                    className="need-card"
                                >

                                    <div className="need-top">

                                        <div>

                                            <h3>{need.title}</h3>

                                            <p className="organization">

                                                {need.organizationName}

                                            </p>

                                        </div>

                                        <span className="need-category">

                                            {need.category}

                                        </span>

                                    </div>

                                    <p className="description">

                                        {need.description}

                                    </p>

                                    <div className="need-info">

                                        <div className="info-row">

                                            <span>🎯 Target</span>

                                            <strong>

                                                ₹{need.targetAmount}

                                            </strong>

                                        </div>

                                        <div className="info-row">

                                            <span>❤️ Raised</span>

                                            <strong>

                                                ₹{need.donatedAmount}

                                            </strong>

                                        </div>

                                        <div className="info-row">

                                            <span>💰 Remaining</span>

                                            <strong>

                                                ₹{need.remainingAmount}

                                            </strong>

                                        </div>

                                    </div>

                                    <div className="progress-header">

                                        <span>

                                            Donation Progress

                                        </span>

                                        <span>

                                            {percent}%

                                        </span>

                                    </div>

                                    <div className="progress-box">

                                        <div

                                            className="progress-fill"

                                            style={{

                                                width: `${percent}%`

                                            }}

                                        ></div>

                                    </div>

                                    <div className="progress-text">

                                        {percent}% Completed

                                    </div>

                                    <div className="deadline-row">

                                        <span>

                                            📅 Deadline

                                        </span>

                                        <strong>

                                            {

                                                new Date(
                                                    need.deadline
                                                ).toLocaleDateString()

                                            }

                                        </strong>

                                    </div>

                                    <button

                                        className="donate-btn"

                                        onClick={() =>
                                            donate(
                                                need._id,
                                                "need"
                                            )
                                        }

                                    >

                                        ❤️ Donate Now

                                    </button>

                                </div>

                            );

                        })

                    )

                }

            </div>            {/* ================= DONATION MODAL ================= */}

            {

                showModal && (

                    <div className="modal-overlay">

                        <div className="donation-modal">

                            <h2>💝 Make a Donation</h2>

                            <p className="modal-subtitle">

                                Your contribution can change someone's future.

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
                                    setPaymentMethod(
                                        e.target.value
                                    )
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

                                    onClick={submitDonation}

                                >

                                    ❤️ Donate

                                </button>

                                <button

                                    className="cancel-btn"

                                    onClick={() => {

                                        setShowModal(false);

                                        setSelectedId("");

                                        setSelectedType("");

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

        </div>

    );

}

export default WelcomeDonor;