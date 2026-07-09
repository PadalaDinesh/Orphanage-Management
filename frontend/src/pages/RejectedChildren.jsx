import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./RejectedChildren.css";

function RejectedChildren() {

    const navigate = useNavigate();

    const token = localStorage.getItem("adminToken");

    const [children, setChildren] = useState([]);

    useEffect(() => {

        if (!token) {

            navigate("/admin");

            return;

        }

        fetchChildren();

    }, []);

    const fetchChildren = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/admin/children/Rejected",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setChildren(res.data.children);

        }

        catch (error) {

            console.log(error);

            alert("Unable to fetch rejected children");

        }

    };

    return (

        <div className="rejected-container">

            <div className="top-bar">

                <h1>Rejected Children</h1>

                <button

                    onClick={() => navigate("/admin/dashboard")}

                >

                    Back

                </button>

            </div>

            {

                children.length === 0 ?

                (

                    <h2>No Rejected Children</h2>

                )

                :

                (

                    children.map((child) => (                        <div

                            key={child._id}

                            className="child-card"

                        >

                            <img

                                src={`http://localhost:5000/uploads/${child.image}`}

                                alt={child.name}

                                className="child-image"

                            />

                            <h2>

                                {child.name}

                            </h2>

                            <p>

                                <strong>Phone : </strong>

                                {child.phone}

                            </p>

                            <p>

                                <strong>Email : </strong>

                                {child.email}

                            </p>

                            <p>

                                <strong>Study : </strong>

                                {child.study}

                            </p>

                            <p>

                                <strong>Required Amount : </strong>

                                ₹ {child.amount}

                            </p>

                            <p>

                                <strong>Registration Date : </strong>

                                {

                                    new Date(

                                        child.date

                                    ).toLocaleDateString()

                                }

                            </p>

                            <hr />

                            <p>

                                <strong>

                                    Rejected By :

                                </strong>

                                {" "}

                                {child.approvedBy}

                            </p>

                            <p>

                                <strong>

                                    Rejected On :

                                </strong>

                                {" "}

                                {

                                    child.approvedAt

                                    ?

                                    new Date(

                                        child.approvedAt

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

                                    child.rejectionReason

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

export default RejectedChildren;