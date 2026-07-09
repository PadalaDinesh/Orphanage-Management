import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./MyChildren.css";

function MyChildren() {

    const navigate = useNavigate();

    const login = localStorage.getItem("login");

    const [children, setChildren] = useState([]);

    useEffect(() => {

        if (!login) {

            navigate("/donor-auth");

            return;

        }

        fetchChildren();

    }, []);

    const fetchChildren = async () => {

        try {

            const res = await axios.get(

                `http://localhost:5000/api/child/mychildren/${login}`

            );

            setChildren(res.data.children);

        }

        catch (error) {

            console.log(error);

            alert("Unable to load your registered children");

        }

    };

    return (

        <div className="mychildren-container">

            <div className="top-bar">

                <h1>My Registered Children</h1>

                <button

                    onClick={() =>

                        navigate("/donor-profile")

                    }

                >

                    Back

                </button>

            </div>

            {

                children.length === 0 ?

                (

                    <h2>

                        You have not registered any child.

                    </h2>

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

                                <strong>Status : </strong>

                                {

                                    child.status === "Pending"

                                    ?

                                    <span className="pending-status">

                                        🟡 Pending Approval

                                    </span>

                                    :

                                    child.status === "Approved"

                                    ?

                                    <span className="approved-status">

                                        🟢 Approved

                                    </span>

                                    :

                                    <span className="rejected-status">

                                        🔴 Rejected

                                    </span>

                                }

                            </p>

                            {

                                child.status === "Approved"

                                &&

                                <>

                                    <p>

                                        <strong>

                                            Approved By :

                                        </strong>

                                        {" "}

                                        {child.approvedBy}

                                    </p>

                                    <p>

                                        <strong>

                                            Approved On :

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

                                </>

                            }

                            {

                                child.status === "Rejected"

                                &&

                                <>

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

                                            Reason :

                                        </strong>

                                        {" "}

                                        {

                                            child.rejectionReason

                                            ||

                                            "No reason provided"

                                        }

                                    </p>

                                </>

                            }

                        </div>

                    ))                )

            }

        </div>

    );

}

export default MyChildren;