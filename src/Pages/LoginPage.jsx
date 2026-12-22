import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosConfig";

export default function LoginPage() {

    const API_URL = `${import.meta.env.VITE_API_URL}/auth/login`;

    const navigate = useNavigate();
    const { login } = useAuth();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = (event) => {

        event.preventDefault();

        setError("");
        setLoading(true);
        api
            .post(API_URL, {
                username,
                password
            },
            )
            .then((res) => {
                const data = res.data
                login(data)
                navigate("/")
            })
            .catch((err) => {
                console.log("Errore login:", err);
                if (err.response) {
                    setError(err.response.data)

                } else {
                    setError("Errore durante il login")
                }
            })
            .finally(() => {
                setLoading(false)

            })
    }

    return (
        <div className="container  vh-100">
            <div className="row justify-content-center ">
                <div className=" col-12 col-md-6 col-lg-4 mt-5 p-3 bg-light radius-6">
                    <div className="data-page">
                        <h1 className="text-center mb-4">
                            Login
                        </h1>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label
                                    htmlFor="username"
                                    className="form-label"
                                >
                                    Username
                                </label>

                                <input
                                    id="username"
                                    type="text"
                                    className="form-control"
                                    value={username}
                                    onChange={(event) =>
                                        setUsername(event.target.value)
                                    }
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label
                                    htmlFor="password"
                                    className="form-label"
                                >
                                    Password
                                </label>

                                <input
                                    id="password"
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(event) =>
                                        setPassword(event.target.value)
                                    }
                                    required
                                />
                            </div>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary w-100 "
                                disabled={loading}
                            >
                                {loading ? "Accesso..." : "Accedi"}
                            </button>

                        </form>

                        <div className="text-center mt-3">
                            <span>Non hai ancora un account? </span>
                            <Link to="/register">
                                Registrati
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}