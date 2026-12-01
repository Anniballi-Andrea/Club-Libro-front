import { useState } from "react";
import api from "../api/axiosConfig"
import { useAuth } from "../context/AuthContext"
import { useEffect } from "react";

export default function ChangeAvatarColor({ setDisplay }) {

    const { avatarColor, setAvatarColor, name, surname } = useAuth()

    const API_URL = `${import.meta.env.VITE_API_URL}/auth`;
    const colors = [
        "#0d6efd", // Blu
        "#6610f2", // Viola
        "#6f42c1", // Viola scuro
        "#d63384", // Rosa
        "#dc3545", // Rosso
        "#fd7e14", // Arancione
        "#ffc107", // Giallo
        "#198754", // Verde
        "#20c997", // Verde acqua
        "#0dcaf0", // Azzurro
        "#6c757d", // Grigio
        "#212529"  // Nero
    ]

    const [color, setColor] = useState(avatarColor)

    function changeColor() {
        api.put(`${API_URL}/avatar-color`, {
            avatarColor: color
        })
            .then((res) => {
                const data = res.data
                setAvatarColor(res.data.avatarColor)
                setDisplay(false)
            })
            .catch((err) => {
                console.error("Errore durante il cambio di colore:", err)
            })
    }
    useEffect(() => {
        console.log(avatarColor)
    }, [avatarColor])

    return (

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
                            <h5 className="mb-0 text-center">
                                Scegli il colore
                            </h5>
                        </div>

                    </div>
                    <div className="col-12 d-flex justify-content-center py-4">
                        <div
                            className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold fs-3"
                            style={{
                                width: "80px",
                                height: "80px",
                                backgroundColor: color
                            }}
                        >
                            {`${name?.charAt(0).toUpperCase()}${surname?.charAt(0).toUpperCase()}`}
                        </div>
                    </div>
                    <div className="col-12 d-flex justify-content-center mb-4">
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {colors.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setColor(item)}
                                    className="rounded-circle border-0"
                                    style={{
                                        width: "45px",
                                        height: "45px",
                                        backgroundColor: item,
                                        boxShadow: color === item
                                            ? "0 0 0 3px white, 0 0 0 5px #212529"
                                            : "none"
                                    }}
                                    aria-label={`Scegli colore ${item}`}
                                />
                            ))}
                        </div>

                    </div>
                    <div className="col-12 d-flex justify-content-center pb-3">

                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={changeColor}
                        >
                            Salva colore
                        </button>

                    </div>
                </div>

            </div>
        </div>
    )
}