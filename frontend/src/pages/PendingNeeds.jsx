import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./PendingNeeds.css";

function PendingNeeds() {

    const navigate = useNavigate();

    const token = localStorage.getItem("adminToken");

    const [needs, setNeeds] = useState([]);

    useEffect(() => {

        if (!token) {

            navigate("/admin");

            return;

        }

        fetchNeeds();

    }, []);

    const fetchNeeds = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/admin/pending-needs",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setNeeds(res.data.needs);

        }

        catch (error) {

            console.log(error);

            alert("Unable to fetch pending needs");

        }

    };

    const approveNeed = async (id) => {

        try {

            await axios.put(

                `http://localhost:5000/api/admin/approve-need/${id}`,

                {},

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Need Approved");

            fetchNeeds();

        }

        catch (error) {

            console.log(error);

        }

    };

    const rejectNeed = async (id) => {

        const reason = prompt("Enter rejection reason");

        if (reason === null) return;

        try {

            await axios.put(

                `http://localhost:5000/api/admin/reject-need/${id}`,

                {

                    reason

                },

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Need Rejected");

            fetchNeeds();

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="pending-container">

            <div className="top-bar">

                <h1>Pending Needs</h1>

                <button

                    onClick={() =>

                        navigate("/admin/dashboard")

                    }

                >

                    Back

                </button>

            </div>

            {
                needs.length === 0
                ?
                <h2>No Pending Needs</h2>
                :
                needs.map((need) => (
                                        <div

                        key={need._id}

                        className="need-card"

                    >

                        <h2>

                            {need.title}

                        </h2>

                        <p>

                            <strong>Orphanage : </strong>

                            {need.organizationName}

                        </p>

                        <p>

                            <strong>Description : </strong>

                            {need.description}

                        </p>

                        <p>

                            <strong>Category : </strong>

                            {need.category}

                        </p>

                        <p>

                            <strong>Target Amount : </strong>

                            ₹ {need.targetAmount}

                        </p>

                        <p>

                            <strong>Deadline : </strong>

                            {

                                new Date(

                                    need.deadline

                                ).toLocaleDateString()

                            }

                        </p>

                        <div className="button-group">

                            <button

                                className="approve-btn"

                                onClick={() =>

                                    approveNeed(need._id)

                                }

                            >

                                Approve

                            </button>

                            <button

                                className="reject-btn"

                                onClick={() =>

                                    rejectNeed(need._id)

                                }

                            >

                                Reject

                            </button>

                        </div>

                    </div>

                ))
}
                        </div>

    );

}

export default PendingNeeds;