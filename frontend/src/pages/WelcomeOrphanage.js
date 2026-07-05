import { useState, useEffect } from "react";
import axios from "axios";
import "./Orphange.css";

function WelcomeOrphanage() {

    const login = localStorage.getItem("login");

    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [needs, setNeeds] = useState([]);

    const [form, setForm] = useState({

        title: "",

        description: "",

        category: "",

        targetAmount: "",

        deadline: ""

    });

    useEffect(() => {

        if (login) {

            fetchNeeds();

        }

    }, []);

    const fetchNeeds = async () => {

        try {

            const res = await axios.get(

                `http://localhost:5000/api/needs/orphanage/${login}`

            );

            setNeeds(res.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const postNeed = async () => {

        if (

            !form.title ||

            !form.description ||

            !form.category ||

            !form.targetAmount ||

            !form.deadline

        ) {

            return alert("Please fill all fields");

        }

        try {

            setLoading(true);

            const res = await axios.post(

                "http://localhost:5000/api/needs/create",

                {

                    login,

                    title: form.title,

                    description: form.description,

                    category: form.category,

                    targetAmount: Number(form.targetAmount),

                    deadline: form.deadline

                }

            );

            alert(res.data.message);

            setForm({

                title: "",

                description: "",

                category: "",

                targetAmount: "",

                deadline: ""

            });

            setShowForm(false);

            await fetchNeeds();

        }

        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Unable to post need"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container">

            <div className="header">

                <h1>Orphanage Dashboard</h1>

                <button

                    className="add-btn"

                    onClick={() => setShowForm(true)}

                >

                    + Add Need

                </button>

            </div>

            {

                showForm &&

                <div className="need-form">

                    <h2>Add Need</h2>

                    <input

                        type="text"

                        name="title"

                        placeholder="Need Title"

                        value={form.title}

                        onChange={handleChange}

                    />

                    <textarea

                        name="description"

                        placeholder="Description"

                        maxLength={500}

                        value={form.description}

                        onChange={handleChange}

                    />

                    <input

                        type="text"

                        name="category"

                        placeholder="Category"

                        value={form.category}

                        onChange={handleChange}

                    />

                    <input

                        type="number"

                        name="targetAmount"

                        placeholder="Target Amount"

                        value={form.targetAmount}

                        onChange={handleChange}

                    />

                    <input

                        type="date"

                        name="deadline"

                        value={form.deadline}

                        onChange={handleChange}

                    />

                    <div style={{ marginTop: "15px" }}>
                                              <button

                            onClick={postNeed}

                            disabled={loading}

                        >

                            {

                                loading

                                    ? "Posting..."

                                    : "Post Need"

                            }

                        </button>

                        <button

                            onClick={() => setShowForm(false)}

                            style={{ marginLeft: "10px" }}

                        >

                            Cancel

                        </button>

                    </div>

                </div>

            }

            <hr />

            <h2>Your Posted Needs</h2>

            {

                needs.length === 0

                    ?

                    <p>No needs posted yet.</p>

                    :

                    needs.map((need) => (

                        <div

                            key={need._id}

                            style={{

                                border: "1px solid #ccc",

                                borderRadius: "10px",

                                padding: "15px",

                                marginBottom: "15px",

                                background: "#fff"

                            }}

                        >

                            <h3>{need.title}</h3>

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

                        </div>

                    ))

            }

            <button

                onClick={() => {

                    localStorage.removeItem("login");

                    window.location.href = "/";

                }}

            >

                Logout

            </button>

        </div>

    );

}

export default WelcomeOrphanage;