import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ApprovedNeeds.css";

function ApprovedNeeds() {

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

                "http://localhost:5000/api/admin/needs/Approved",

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

            alert("Unable to fetch approved needs");

        }

    };

    return (

        <div className="approved-container">

            <div className="top-bar">

                <h1>Approved Needs</h1>

                <button

                    onClick={() => navigate("/admin/dashboard")}

                >

                    Back

                </button>

            </div>

            {

                needs.length === 0 ?

                (

                    <h2>No Approved Needs</h2>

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

                                    Approved By :

                                </strong>

                                {" "}

                                {need.approvedBy}

                            </p>

                            <p>

                                <strong>

                                    Approved On :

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

                            <div className="approved-badge">

                                ✅ Approved

                            </div>

                        </div>

                    ))                )

            }

        </div>

    );

}

export default ApprovedNeeds;