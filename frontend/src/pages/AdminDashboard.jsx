import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const token = localStorage.getItem("adminToken");

    const adminName =
        localStorage.getItem("adminName");

    const [stats, setStats] = useState({

        totalDonors: 0,

        totalOrganizations: 0,

        totalDonations: 0,

        totalNeeds: 0,

        pendingNeeds: 0,

        approvedNeeds: 0,

        rejectedNeeds: 0,

        pendingChildren: 0,

        approvedChildren: 0,

        rejectedChildren: 0

    });

    useEffect(() => {

        if (!token) {

            navigate("/admin");

            return;

        }

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const res = await axios.get(

                "http://localhost:5000/api/admin/dashboard",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setStats(res.data.stats);

        }

        catch (error) {

            console.log(error);

            alert("Session Expired");

            localStorage.removeItem("adminToken");

            navigate("/admin");

        }

    };

    const logout = () => {

        localStorage.removeItem("adminToken");

        localStorage.removeItem("adminEmail");

        localStorage.removeItem("adminName");

        navigate("/admin");

    };

    return (

        <div className="admin-container">

            <aside className="sidebar">

                <h2>

                    HopeBridge

                </h2>

                <p>

                    Welcome

                </p>

                <strong>

                    {adminName}

                </strong>

                <hr />

                <button

                    onClick={() => navigate("/admin/dashboard")}

                >

                    Dashboard

                </button>

                <button

                    onClick={() => navigate("/admin/pending-needs")}

                >

                    Pending Needs

                </button>

                <button

                    onClick={() => navigate("/admin/pending-children")}

                >

                    Pending Children

                </button>

                <button

                    onClick={() => navigate("/admin/approved-needs")}

                >

                    Approved Needs

                </button>

                <button

                    onClick={() => navigate("/admin/approved-children")}

                >

                    Approved Children

                </button>

                <button

                    onClick={() => navigate("/admin/rejected-needs")}

                >

                    Rejected Needs

                </button>

                <button

                    onClick={() => navigate("/admin/rejected-children")}

                >

                    Rejected Children

                </button>

                <button

                    className="logout-btn"

                    onClick={logout}

                >

                    Logout

                </button>

            </aside>

            <main className="dashboard-content">

                <h1>

                    Admin Dashboard

                </h1>

                <div className="cards">
                                        <div className="card">

                        <h3>Total Donors</h3>

                        <h1>{stats.totalDonors}</h1>

                    </div>

                    <div className="card">

                        <h3>Total Orphanages</h3>

                        <h1>{stats.totalOrganizations}</h1>

                    </div>

                    <div className="card">

                        <h3>Total Donations</h3>

                        <h1>{stats.totalDonations}</h1>

                    </div>

                    <div className="card">

                        <h3>Total Needs</h3>

                        <h1>{stats.totalNeeds}</h1>

                    </div>

                    <div className="card pending">

                        <h3>Pending Needs</h3>

                        <h1>{stats.pendingNeeds}</h1>

                        <button

                            onClick={() =>

                                navigate("/admin/pending-needs")

                            }

                        >

                            View

                        </button>

                    </div>

                    <div className="card pending">

                        <h3>Pending Children</h3>

                        <h1>{stats.pendingChildren}</h1>

                        <button

                            onClick={() =>

                                navigate("/admin/pending-children")

                            }

                        >

                            View

                        </button>

                    </div>

                    <div className="card approved">

                        <h3>Approved Needs</h3>

                        <h1>{stats.approvedNeeds}</h1>

                        <button

                            onClick={() =>

                                navigate("/admin/approved-needs")

                            }

                        >

                            View

                        </button>

                    </div>

                    <div className="card approved">

                        <h3>Approved Children</h3>

                        <h1>{stats.approvedChildren}</h1>

                        <button

                            onClick={() =>

                                navigate("/admin/approved-children")

                            }

                        >

                            View

                        </button>

                    </div>

                    <div className="card rejected">

                        <h3>Rejected Needs</h3>

                        <h1>{stats.rejectedNeeds}</h1>

                        <button

                            onClick={() =>

                                navigate("/admin/rejected-needs")

                            }

                        >

                            View

                        </button>

                    </div>

                    <div className="card rejected">

                        <h3>Rejected Children</h3>

                        <h1>{stats.rejectedChildren}</h1>

                        <button

                            onClick={() =>

                                navigate("/admin/rejected-children")

                            }

                        >

                            View

                        </button>

                    </div>
                                    </div>

            </main>

        </div>

    );

}

export default AdminDashboard;