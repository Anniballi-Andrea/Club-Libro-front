import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import ChangePassword from "../Components/ChangePassword"
import RemoveWindows from "../Components/RemoveWindows"
import api from "../api/axiosConfig"
import NotFound from "./NotFound"
import MyLastReview from "../Components/MyLastReview"
import ChangeAvatarColor from "../Components/ChangeAvatarColor"
import AvatarManager from "../Components/AvatarManager"

export default function ProfilePage() {

    const { username, role, name, surname, logout, isAuthenticated, avatarColor, avatar } = useAuth()

    const API_URL = `${import.meta.env.VITE_API_URL}/auth`

    const [changPsw, setChangePsw] = useState(false)
    const [displayDelete, setDisplayDelete] = useState(false)
    const [displayChangeAvatarColor, setDisplayChangeAvatarColor] = useState(false)

    const [error, setError] = useState("")
    const deleteAccountText = "Confermi di voler cancellare definitivamente l'account? questa operazione è irreversibile"

    function deleteAccount() {

        setError("");
        api
            .delete(`${API_URL}/delete-account`)
            .then(() => {
                logout();
            })
            .catch((error) => {
                console.error(error);
                setError(
                    error.response?.data?.message ||
                    "Errore durante l'eliminazione dell'account"
                )
            })
    }

    return (
        <div className="container pt-3 pb-3 text fs-4">
            {isAuthenticated ? (
                <div className="row bg-light radius-6  p-3">
                    <div className="col-12 test-start">
                        <div className="text-center mb-3 data-page">
                            <div className="card shadow-sm pt-4 pb-3 mb-2 ">
                                <div
                                    className={`mx-auto mb-3 rounded-circle  text-white d-flex align-items-center justify-content-center fw-bold fs-3`
                                    }
                                    onClick={() => setDisplayChangeAvatarColor(true)}

                                    style={{
                                        width: "96px",
                                        height: "96px",
                                        backgroundColor: avatarColor,
                                    }}
                                >{avatar ? (

                                    <img className="" src={`${avatar.imgUrl}`} alt="" style={{
                                        width: "80px",
                                        height: "80px",
                                    }} />

                                ) : (`${name?.charAt(0).toUpperCase()}${surname?.charAt(0).toUpperCase()}`)}

                                </div>

                                <h1 className="fw-bold mb-1">
                                    {`${name} ${surname}`}
                                </h1>
                                <div>
                                    <span
                                        className={
                                            role === "ADMIN"
                                                ? "badge text-bg-warning"
                                                : "badge text-bg-secondary"
                                        }
                                    >
                                        {role}
                                    </span>
                                </div>


                                <p className="text-muted mt-3 mb-0">
                                    Gestisci il tuo account
                                </p>
                            </div>
                        </div>

                    </div>
                    <div className="col-12 col-lg-6">
                        <div className="card shadow-sm mb-2">

                            <div className="card-header bg-transparent py-3">
                                <h4 className="mb-0 text-bold-smart">
                                    Informazioni account
                                </h4>
                            </div>

                            <div className="card-body">

                                <div className="row g-2 justify-content-between">
                                    <div className="col-6 border-top border-start border-bottom p-2">

                                        <div className="text-muted small mb-1 text-smart">
                                            Nome
                                        </div>

                                        <div className="fw-semibold text-smart">
                                            {name || "-"}
                                        </div>

                                    </div>
                                    <div className="col-6 border p-2">

                                        <div className="text-muted small mb-1 text-smart">
                                            Cognome
                                        </div>

                                        <div className="fw-semibold text-smart">
                                            {surname || "-"}
                                        </div>

                                    </div>

                                    <div className="col-6 border-top border-start border-bottom p-2">

                                        <div className="text-muted small mb-1 text-smart">
                                            Username
                                        </div>

                                        <div className="fw-semibold text-smart">
                                            {username || "-"}
                                        </div>

                                    </div>


                                    <div className="col-6 border p-2">

                                        <div className="text-muted small mb-1 text-smart">
                                            Ruolo
                                        </div>

                                        <span
                                            className={
                                                role === "ADMIN"
                                                    ? "badge text-bg-warning text-smart"
                                                    : "badge text-bg-secondary text-smart"
                                            }
                                        >
                                            {role || "-"}
                                        </span>


                                    </div>
                                    <div className="col-12 text-center">

                                        <button
                                            className="btn btn-sm btn-warning cursor-pointer text-smart "
                                            onClick={() => setChangePsw(true)}>
                                            cambia password
                                        </button>

                                    </div>
                                    <AvatarManager />
                                </div>

                            </div>

                        </div>
                    </div>
                    <div className="col-12 col-lg-6">
                        <div className="card">
                            <div className="card-header">
                                <h3>Ultime review</h3>
                            </div>
                            <div className="card-body">
                                <MyLastReview />
                            </div>

                        </div>
                    </div>
                    <div className="col-12 mt-2">
                        <div className="card shadow-sm mb-2">

                            <div className="card-header bg-transparent py-3">
                                <h4 className="mb-0 text-bold-smart">
                                    Gestione account
                                </h4>
                            </div>

                            <div className="card-body">

                                <div
                                    className="d-flex justify-content-between align-items-center flex-wrap gap-3"
                                >

                                    <div>

                                        <h5 className="mb-1 text-bold-smart">
                                            Logout
                                        </h5>

                                        <p className="mb-0 text-muted text-smart">
                                            Esci dal tuo account.
                                        </p>

                                    </div>

                                    <button
                                        type="button"
                                        className="btn btn-secondary text-smart"
                                        onClick={logout}
                                    >
                                        Logout
                                    </button>

                                </div>


                                <hr className="my-4" />

                                <div className="border border-danger rounded p-3">

                                    <div
                                        className="d-flex justify-content-between align-items-center flex-wrap gap-3"
                                    >
                                        <div>

                                            <h5 className="mb-1 text-danger text-bold-smart">
                                                Elimina account
                                            </h5>

                                            <p className="mb-0 text-muted text-smart">
                                                L'eliminazione dell'account è permanente
                                                e non può essere annullata.
                                            </p>

                                        </div>

                                        <button
                                            type="button"
                                            className="btn btn-outline-danger text-smart"
                                            onClick={() => setDisplayDelete(true)}
                                        >
                                            Elimina account
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>
                </div>




            ) : (<><NotFound /></>)}
            {
                changPsw && (
                    <ChangePassword setDisplay={setChangePsw} />
                )
            }
            {
                displayDelete && (
                    <RemoveWindows setStatus={setDisplayDelete} text={deleteAccountText} action={deleteAccount} />
                )
            }

            {
                displayChangeAvatarColor && (
                    <ChangeAvatarColor setDisplay={setDisplayChangeAvatarColor} />
                )
            }

        </div>

    )
}