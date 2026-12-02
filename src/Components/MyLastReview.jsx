import { useState } from "react"
import api from "../api/axiosConfig"
import { useEffect } from "react"
import VoteStars from "./VoteStars"

export default function MyLastReview() {

    const API_URL = `${import.meta.env.VITE_API_URL}`

    const [lastReviews, setLastReviews] = useState([])

    function fatchLastRev() {
        api
            .get(`${API_URL}/review/myLastReview`)
            .then((res) => {
                setLastReviews(res.data)

            })
            .catch((err) => {
                console.log("errore nel caricamento delle reviews")
            })
    }

    useEffect(() => {
        fatchLastRev()
    }, [])

    return (
        <>
            <div className="row">

                {lastReviews && lastReviews.map((rev) => (
                    <div className="col-12">
                        <div><h5 className="text-bold-smart">{rev.bookTitle}</h5></div>
                        <VoteStars vote={rev.rating} />
                    </div>
                ))}

            </div>
        </>
    )
}