import { useState } from "react";
import api from "../api/axiosConfig";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ChangePassword({ setDisplay }) {

    const { logout } = useAuth()

    const API_URL = `${import.meta.env.VITE_API_URL}/auth`;
    const navigate = useNavigate()

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loadingPassword, setLoadingPassword] = useState(false)
    const [err, setError] = useState("")

    function handlePasswordSubmit(event) {
        event.preventDefault();

        setError("");


        if (newPassword !== confirmPassword) {
            setError("Le password non coincidono.");
            return;
        }

        setLoadingPassword(true);
        api
            .put(`${API_URL}/password/change`, {
                currentPassword,
                newPassword,
                confirmPassword
            })
            .then(() => {
                logout()
                navigate("/login")

            })

            .catch((error) => {

                setError(error.response?.data?.message || error.message);

            })
            .finally(() => {
                setLoadingPassword(false)
            }
            )
    };


    return (
        <>
            <div
                className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center "
                style={{
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    zIndex: 1050,
                    padding: "20px"
                }}
                onClick={() => setDisplay(false)}
            >


                <div className="row bg-light pt-2 pb-2 ps-4 pe-4 mt-1 justify-content-center book-card rounded-4"

                    onClick={(event) => event.stopPropagation()}
                >
                    <div className="book-card-content row justify-content-center">
                        <div className="col-12 text-end ">
                            <button
                                type="button"
                                className="btn-close"
                                aria-label="Chiudi"
                                onClick={() => setDisplay(false)}
                            />
                        </div>

                        <div className="col-12">
                            <div className="card-header bg-transparent py-3">
                                <h5 className="mb-0">
                                    Cambia password
                                </h5>
                            </div>
                            <div className="card-body">

                                <form onSubmit={handlePasswordSubmit}>
                                    <div className="mb-3">

                                        <label
                                            htmlFor="newPassword"
                                            className="form-label"
                                        >
                                            Vecchia password
                                        </label>

                                        <input
                                            id="newPassword"
                                            type="password"
                                            className="form-control"
                                            value={currentPassword}
                                            onChange={(event) =>
                                                setCurrentPassword(
                                                    event.target.value
                                                )
                                            }
                                            required
                                        />

                                    </div>


                                    <div className="mb-3">

                                        <label
                                            htmlFor="newPassword"
                                            className="form-label"
                                        >
                                            Nuova password
                                        </label>

                                        <input
                                            id="newPassword"
                                            type="password"
                                            className="form-control"
                                            value={newPassword}
                                            onChange={(event) =>
                                                setNewPassword(
                                                    event.target.value
                                                )
                                            }
                                            required
                                        />

                                    </div>


                                    <div className="mb-3">

                                        <label
                                            htmlFor="confirmPassword"
                                            className="form-label"
                                        >
                                            Conferma nuova password
                                        </label>

                                        <input
                                            id="confirmPassword"
                                            type="password"
                                            className="form-control"
                                            value={confirmPassword}
                                            onChange={(event) =>
                                                setConfirmPassword(
                                                    event.target.value
                                                )
                                            }
                                            required
                                        />

                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={loadingPassword}
                                    >
                                        {loadingPassword
                                            ? "Modifica..."
                                            : "Cambia password"
                                        }
                                    </button>

                                </form>

                            </div>

                        </div>
                    </div>

                </div>
            </div>

        </>)

}