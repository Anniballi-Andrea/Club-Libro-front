import { useState } from "react"
import api from "../api/axiosConfig";
import { useEffect } from "react";

export default function FormReview({ setDisplay, book, setSelBook, reload, userReview, onUpdated }) {

    const API_URL = `${import.meta.env.VITE_API_URL}/review`

    const [vote, setVote] = useState(0)
    const [review, setReview] = useState("")
    const [err, setErr] = useState("")

    function updateRevData() {
        if (userReview) {
            setVote(userReview.rating)
            setReview(userReview.review)
        }
    }

    useEffect(() => {
        updateRevData()
    }, [])

    function saveReview(e) {
        e.preventDefault()
        setErr("")

        const revData = {
            review: review,
            rating: vote,
            book
        }

        if (userReview) {
            api.put(`${API_URL}/${userReview.id}`, revData)
                .then(() => {
                    setDisplay(false)

                    if (onUpdated) {
                        onUpdated()
                    }
                    setSelBook(null)
                    reload()
                })
                .catch((err) => {
                    console.error("errore", err)
                    setErr(
                        err.response?.data?.message ||
                        "Errore durante la modifica"
                    )
                })
            return

        }
        api
            .post(`${API_URL}/create`, revData)
            .then(() => {
                setVote(0)
                setReview("")
                setDisplay(false)
                setSelBook(null)
                reload()

            })
            .catch((err) => {
                console.log("errore", err)
                setErr(
                    err.response?.data?.message || "Errore durante la pubblicazione della recensione"
                )
            })
    }

    function postReview(e) {
        e.preventDefault();
        setErr("")
        const reviewData = {
            review: review,
            rating: vote,
            book
        }

        api
            .post(`${API_URL}/create`, reviewData)
            .then(() => {
                setVote(0)
                setReview("")
                setDisplay(false)
                setSelBook(null)
                reload()

            })
            .catch((err) => {
                console.log("errore", err)
                setErr(
                    err.response?.data?.message || "Errore durante la pubblicazione della recensione"
                )
            })


    }



    return (
        <form onSubmit={saveReview}>
            <div className="d-flex mt-2 mb-2 gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <div key={star}
                        onClick={() => setVote(star)}
                        style={{
                            fontSize: "30px",
                            cursor: "pointer",
                            color: star <= vote ? "gold" : "lightgray"
                        }}>
                        ★
                    </div>
                ))}
            </div>
            <div>
                <textarea
                    rows="7"
                    className="form-control spell-textarea-effect"
                    value={review}
                    onChange={(event) =>
                        setReview(event.target.value)
                    }

                />
                {err && (
                    <div className="alert alert-danger mt-3">
                        {err}
                    </div>
                )}
            </div>
            <div className="d-flex justify-content-end mt-3">
                <button className="btn btn-primary"
                    type="submit">conferma</button>
            </div>

        </form>
    )
}