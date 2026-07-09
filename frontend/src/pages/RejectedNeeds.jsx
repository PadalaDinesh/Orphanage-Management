import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./RejectedNeeds.css";

function RejectedNeeds() {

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

                "http://localhost:5000/api/admin/needs/Rejected",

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

            alert("Unable to fetch rejected needs");

        }

    };

    return (

        <div className="rejected-container">

            <div className="top-bar">

                <h1>Rejected Needs</h1>

                <button
                    onClick={() => navigate("/admin/dashboard")}
                >
                    Back
                </button>

            </div>

            {

                needs.length === 0 ?

                (

                    <h2>No Rejected Needs</h2>

                )

                :

                (

                    needs.map((need) => (                        <div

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

                            <hr />

                            <p>

                                <strong>

                                    Rejected By :

                                </strong>

                                {" "}

                                {need.approvedBy}

                            </p>

                            <p>

                                <strong>

                                    Rejected On :

                                </strong>

                                {" "}

                                {

                                    need.approvedAt

                                    ?

                                    new Date(

                                        need.approvedAt

                                    ).toLocaleString()

                                    :

                                    "-"

                                }

                            </p>

                            <p>

                                <strong>

                                    Rejection Reason :

                                </strong>

                                {" "}

                                {

                                    need.rejectionReason

                                    ||

                                    "No reason provided"

                                }

                            </p>

                            <div

                                className="rejected-badge"

                            >

                                ❌ Rejected

                            </div>

                        </div>

                    ))                )

            }

        </div>

    );

}

export default RejectedNeeds;