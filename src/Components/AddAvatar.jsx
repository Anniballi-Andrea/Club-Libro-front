import { useState } from "react"
import api from "../api/axiosConfig"

export default function AddAvatar({ setDisplay, reload }) {

    const [avatarName, setAvatarName] = useState("")
    const [image, setImage] = useState(null)
    const [uploading, setUploading] = useState(false)

    const API_URL = `${import.meta.env.VITE_API_URL}`


    function uploadAvatar(e) {
        e.preventDefault()
        setUploading(true)

        const formData = new FormData()

        formData.append("name", avatarName)
        formData.append("image", image)

        api
            .post(`${API_URL}/avatar/create`, formData)
            .then((res) => {
                console.log("avatar creato", res.data)

                setAvatarName("")
                setImage(null)
                setDisplay(false)
                reload()
            })
            .catch((err) => {
                console.error("Errore durante la creazione dell'avatar:", err)
            })
            .finally(() => {
                setUploading(false)
            })
    }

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
                            <h5 className="mb-0">
                                Carica un avatar
                            </h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={uploadAvatar}>

                                <label
                                    htmlFor="avatarName"
                                    className="form-label"
                                >
                                    Nome
                                </label>

                                <input
                                    id="avatarName"
                                    type="text"
                                    className="form-control"
                                    value={avatarName}
                                    onChange={(event) =>
                                        setAvatarName(
                                            event.target.value
                                        )
                                    }
                                    required
                                />
                                <div className="mt-2">
                                    <label
                                        htmlFor="image"
                                        className="form-label"
                                    >
                                        Seleziona Avatar
                                    </label>
                                    <input id="image"
                                        type="file"
                                        className="form-control"
                                        accept="image/*"
                                        onChange={(e) => setImage(e.target.files[0])}
                                        required />
                                </div>

                                <div className="text-end mt-2">
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={uploading}
                                    >
                                        Carica
                                    </button>
                                </div>




                            </form>
                        </div>


                    </div>
                </div>

            </div>
        </div>

    )
}