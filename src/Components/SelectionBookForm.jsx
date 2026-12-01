import { useState } from "react"
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

export default function SelectionBookForm({
    setDisplay,
    book,
    inProgressId,
    currentEndDate,
    onUpdated,
    reload,
    setSelBook,
    topBook }) {

    const API_URL = `${import.meta.env.VITE_API_URL}/inProgress`

    const [endDate, setEndDate] = useState(currentEndDate || "")
    const [err, setErr] = useState("")

    const navigate = useNavigate()


    function postMonthBook(e) {
        e.preventDefault();
        setErr("")
        const inProgressBook = {
            endDate: endDate,

        }

        api
            .post(`${API_URL}/create/${book.id}`, inProgressBook)
            .then(() => {
                setEndDate("")
                setDisplay(false)
                reload()
                setSelBook(null)
                navigate("/")
                if (topBook) {
                    topBook()
                }

            })
            .catch((err) => {
                console.log("errore", err)
                setErr(
                    err.response?.data?.message || "Errore durante la pubblicazione del libro del mese"
                )
            })


    }

    function updateEndDate(e) {
        e.preventDefault()

        setErr("")

        api
            .put(`${API_URL}/update-end/${inProgressId}`,
                JSON.stringify(endDate),
                {
                    headers: {
                        "content-type": "application/json"
                    }
                }
            )
            .then(() => {
                setEndDate("")
                setDisplay(false)
                console.log("l'id da verificare è" + inProgressId)
                if (onUpdated) {
                    onUpdated()
                }
            })
            .catch((err) => {
                console.log("errore", err)
                console.log("l'id da verificare è" + inProgressId)
                setErr(
                    err.response?.data?.message || "Errore durante la modifica"
                )
            })
    }

    function handleSubmit(e) {
        if (inProgressId) {
            updateEndDate(e)
        } else {
            postMonthBook(e)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="d-flex mt-2 mb-2 gap-1">
                <label className="form-label">
                    Data di fine lettura
                </label>
                <input type="date"
                    className="form-control"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required />
            </div>
            <div>
                {err && (
                    <div className="alert alert-danger mt-3">
                        {err}
                    </div>
                )}
            </div>
            <div className="d-flex justify-content-end mt-3">
                <button className="btn btn-primary"
                    type="submit">{inProgressId ? "modifica" : "conferma"}</button>
            </div>

        </form>
    )
}