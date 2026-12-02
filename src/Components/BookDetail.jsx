import { useState } from "react"
import FormReview from "./FormReview"
import VoteStars from "./VoteStars"
import { useAuth } from "../context/AuthContext"
import SelectionBookForm from "./SelectionBookForm"
import api from "../api/axiosConfig"
import { useEffect } from "react"

export default function BookDetail({ selectedBook, setSelectedBook, reload, topBook }) {
    const { isAdmin } = useAuth()
    const API_URL = `${import.meta.env.VITE_API_URL}/review`

    const [displayForm, setDisplayForm] = useState(false)
    const [displayMontBook, setDisplayMonthBook] = useState(false)

    const [userReview, setUserReview] = useState(null)
    const [allReviews, setAllReviews] = useState([])

    function fatchReviews() {

        api
            .get(`${API_URL}/${selectedBook.id}`)
            .then((res) => {
                const data = res.data

                setUserReview(data.myReview)
                setAllReviews(data.otherReviews.content)



            })
            .catch((err) => {
                console.error("ERRORE FETCH REVIEWS:", err)
                console.error("STATUS:", err.response?.status)
                console.error("DATA:", err.response?.data)
            })

    }

    useEffect(() => {

    }, [userReview])

    function deleteReview(reviewId, isMyReview) {

        const endpoint = isMyReview
            ? `${API_URL}/delete-my/${reviewId}`
            : `${API_URL}/delete/${reviewId}`

        api
            .delete(endpoint)
            .then(() => {
                fatchReviews()
                reload()
            })
            .catch((err) => {
                console.error("Errore durante la cancellazione della recensione:", err)
            })
    }

    useEffect(() => {
        fatchReviews()

    }, [selectedBook.id])


    return (<>
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center "
            style={{
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                zIndex: 1050,
                padding: "20px"
            }}
            onClick={() => setSelectedBook(null)}
        >


            <div className="row bg-light  p-4 mt-4 justify-content-center book-card rounded-4"

                onClick={(event) => event.stopPropagation()}
            >
                <div className="book-card-content row justify-content-center">
                    <div className="col-12 text-end mt-2">
                        <button
                            type="button"
                            className="btn-close"
                            aria-label="Chiudi"
                            onClick={() => setSelectedBook(null)}
                        />
                    </div>
                    <div className="col-12 mb-4">
                        <div className="text-center">
                            <h2>{selectedBook.title}</h2>
                        </div>
                    </div>
                    <div className="col-12 col-lg-6 mt-2">
                        <img className="monthBookImg" src={selectedBook.imgUrl} alt="" />
                    </div>
                    <div className="col-12 col-lg-6 mt-2 ">
                        <div className="text-start ">
                            <span className="fs-4 fw-bold">Autore: {selectedBook.author}</span>
                        </div>
                        <div>
                            <span className="fs-4 fw-bold">Genere:</span> <span className="fs-4 ">{selectedBook.genre}</span>
                        </div>
                        <div>
                            <VoteStars vote={selectedBook.rating} />
                        </div>
                        <div>
                            <span className="fs-4 fw-bold">Sinossi:</span> <br />
                            {selectedBook.synopsis}
                        </div>
                        <div className={`mt-3 d-flex ${isAdmin ? ("justify-content-between") : ("jusify-content-end")}`}>
                            {isAdmin && !displayMontBook ? (
                                <button
                                    className="btn btn-primary"
                                    onClick={() => setDisplayMonthBook(true)}>Libro del mese</button>
                            ) : isAdmin && displayMontBook ? (<button
                                className="btn btn-primary"
                                onClick={() => setDisplayMonthBook(false)}>Chiudi</button>) : null}
                            {userReview === null && !displayForm && (
                                <button
                                    className="btn btn-warning"
                                    onClick={() => setDisplayForm(true)}
                                >Vota il libro</button>

                            )}
                            {displayForm && (
                                <button
                                    className="btn btn-danger"
                                    onClick={() => setDisplayForm(false)}
                                >
                                    Chiudi
                                </button>
                            )}

                        </div>
                        {displayForm && <FormReview
                            setDisplay={setDisplayForm}
                            book={selectedBook}
                            setSelBook={setSelectedBook}
                            reload={reload}
                            userReview={userReview}
                            onUpdated={fatchReviews} />}

                        {displayMontBook && <SelectionBookForm
                            setDisplay={setDisplayMonthBook}
                            book={selectedBook}
                            reload={reload}
                            setSelBook={setSelectedBook}
                            topBook={topBook} />}
                        {allReviews && !displayForm &&
                            <>

                                <div className="mt-3 mb-3">
                                    <h5>Recensioni:</h5>
                                </div>

                                <div className="border ps-3 pe-3 pb-3 review-scroll mb-4 rounded-4">
                                    {userReview && (
                                        <div className="mt-2 mb-3">
                                            <h5>{userReview.user.name} {userReview.user.surname}</h5>
                                            <div>{userReview.review}</div>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <VoteStars vote={userReview.rating} />
                                                </div>
                                                <div className="d-flex">
                                                    <div className="ms-1 me-1">
                                                        <button
                                                            className="btn btn-sm btn-outline-secondary"
                                                            onClick={() => setDisplayForm(true)}>
                                                            <i className="bi bi-pencil"></i>
                                                        </button>
                                                    </div>
                                                    <div className="ms-1 me-1">
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => deleteReview(userReview.id, true)}>
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </div>

                                                </div>
                                            </div>

                                        </div>
                                    )}
                                    {allReviews.map((rev) => (
                                        <div className="mt-2 mb-3" key={rev.id}>
                                            <h5>{rev.user.name} {rev.user.surname}</h5>
                                            <div>{rev.review}</div>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <VoteStars vote={rev.rating} />
                                                {isAdmin && (
                                                    <div className="ms-1 me-1">
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => deleteReview(rev.id, false)}>
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </div>
                                                )}
                                            </div>

                                        </div>


                                    ))}
                                </div>
                            </>

                        }
                    </div>
                </div>

            </div>
        </div>

    </>)

}