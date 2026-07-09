import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./PendingChildren.css";

function PendingChildren() {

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

                "http://localhost:5000/api/admin/pending-children",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            if (res.data.success) {

                setChildren(res.data.children);

            }

        }

        catch (error) {

            console.log(error);

            alert("Unable to fetch pending children.");

        }

    };

    const approveChild = async (id) => {

        try {

            await axios.put(

                `http://localhost:5000/api/admin/approve-child/${id}`,

                {},

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Child Approved Successfully");

            fetchChildren();

        }

        catch (error) {

            console.log(error);

            alert("Unable to approve child");

        }

    };

    const rejectChild = async (id) => {

        const reason = prompt("Enter rejection reason");

        if (reason === null) return;

        try {

            await axios.put(

                `http://localhost:5000/api/admin/reject-child/${id}`,

                {

                    reason

                },

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Child Rejected Successfully");

            fetchChildren();

        }

        catch (error) {

            console.log(error);

            alert("Unable to reject child");

        }

    };

    return (

        <div className="pending-container">

            <div className="top-bar">

                <h1>

                    Pending Children

                </h1>

                <button

                    onClick={() =>

                        navigate("/admin/dashboard")

                    }

                >

                    Back

                </button>

            </div>
                        {

                children.length === 0

                ?

                (

                    <h2

                        style={{

                            textAlign: "center",

                            marginTop: "50px"

                        }}

                    >

                        No Pending Children

                    </h2>

                )

                :

                (

                    children.map((child) => (

                        <div

                            key={child._id}

                            className="child-card"

                        >

                            <img

                                src={`http://localhost:5000/uploads/${child.image}`}

                                alt={child.name}

                                className="child-image"

                            />

                            <div className="child-details">

                                <h2>

                                    {child.name}

                                </h2>

                                <p>

                                    <strong>Phone :</strong>

                                    {" "}

                                    {child.phone}

                                </p>

                                <p>

                                    <strong>Email :</strong>

                                    {" "}

                                    {child.email}

                                </p>

                                <p>

                                    <strong>Study :</strong>

                                    {" "}

                                    {child.study}

                                </p>

                                <p>

                                    <strong>Required Amount :</strong>

                                    {" "}

                                    ₹{child.amount}

                                </p>

                                <p>

                                    <strong>Registration Date :</strong>

                                    {" "}

                                    {

                                        new Date(

                                            child.date

                                        ).toLocaleDateString()

                                    }

                                </p>

                                <p>

                                    <strong>Registered By :</strong>

                                    {" "}

                                    {child.registeredBy}

                                </p>

                                <div

                                    className="button-group"

                                >

                                    <button

                                        className="approve-btn"

                                        onClick={() =>

                                            approveChild(

                                                child._id

                                            )

                                        }

                                    >

                                        Approve

                                    </button>

                                    <button

                                        className="reject-btn"

                                        onClick={() =>

                                            rejectChild(

                                                child._id

                                            )

                                        }

                                    >

                                        Reject

                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                )

            }        </div>

    );

}

export default PendingChildren;