import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import AddAvatar from "./AddAvatar"
import api from "../api/axiosConfig"
import { useEffect } from "react"

export default function AvatarManager() {

    const { isAdmin, avatarColor, setAvatar } = useAuth()
    const API_URL = `${import.meta.env.VITE_API_URL}`

    const [displayUpload, setDisplayUpload] = useState(false)
    const [avatars, setAvatars] = useState(null)
    const [selectedAvatar, setSelectedAvatar] = useState(null)

    function fatchAvatars() {

        api
            .get(`${API_URL}/avatar/getAll`)
            .then((res) => {
                setAvatars(res.data)
            })
            .catch((err) => {
                console.error("errore nel download degli avatar", err)
            })
    }

    function changeAvatar() {
        console.log("inizio cambio avatar")
        console.log("avatar selezionato:", selectedAvatar)

        if (!selectedAvatar) {
            console.log("nessun avatar selezionato")
            return
        }

        api
            .put(`${API_URL}/auth/avatar`,
                {
                    avatarId: selectedAvatar.id
                }
            )
            .then((res) => {
                console.log("risposta cambio avatar:", res.data)
                setSelectedAvatar(null)
                setAvatar(res.data.avatar)
                console.log("siamo nel then")

            })
            .catch((err) => {
                console.error("errore nel cambio avatar:", err)
            })
    }

    useEffect(() => {
        fatchAvatars()
    }, [])

    return (
        <>{
            isAdmin ? (
                <div className="col-12 d-flex justify-content-between align-items-center">
                    <span className="fw-bold fs-4">Avatar</span>
                    <button className="btn btn-sm btn-success" onClick={() => setDisplayUpload(true)}>Aggiungi</button>
                </div>
            ) : (<div className="col-12 d-flex justify-content-start align-items-center">
                <span className="fw-bold fs-4">Avatar</span>

            </div>)
        }
            <div className="col-12">
                <div className="row">

                    {avatars && avatars.map((avatar) => (
                        <div key={avatar.id} className="col-4 col-md-3 mt-1 mb-1">


                            <div
                                className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold fs-3"
                                style={{
                                    width: "64px",
                                    height: "64px",
                                    backgroundColor: avatarColor,
                                    cursor: "pointer",
                                    border: selectedAvatar?.id === avatar.id
                                        ? "3px solid black"
                                        : "3px solid transparent"
                                }}
                                onClick={() => setSelectedAvatar(avatar)}
                            >
                                <img className="" src={`${avatar.imgUrl}`} alt="" style={{
                                    width: "56px",
                                    height: "56px",
                                }} />
                            </div>

                        </div>
                    ))}
                    <div className="text-end mt-2">
                        <button type="button"
                            className="btn btn-sm btn-primary"
                            disabled={!selectedAvatar}
                            onClick={changeAvatar}>
                            Cambia avatar</button>
                    </div>

                </div>
            </div>

            {displayUpload && (
                <AddAvatar setDisplay={setDisplayUpload} />
            )}
        </>
    )
}