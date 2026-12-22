import { useState } from "react"
import FormReview from "./FormReview"
import VoteStars from "./VoteStars"
import { useAuth } from "../context/AuthContext"
import SelectionBookForm from "./SelectionBookForm"
import api from "../api/axiosConfig"
import { useEffect } from "react"
import RemoveWindows from "./RemoveWindows"

export default function BookDetail({ selectedBook, setSelectedBook, reload, topBook, oldBook }) {
    const { isAdmin } = useAuth()
    const API_URL = `${import.meta.env.VITE_API_URL}/review`

    const [displayForm, setDisplayForm] = useState(false)
    const [displayMontBook, setDisplayMonthBook] = useState(false)

    const [userReview, setUserReview] = useState(null)
    const [allReviews, setAllReviews] = useState([])

    const [showDelete, setShowDelete] = useState(false)
    const [revId, setRevId] = useState(null)
    const [isMyReview, setIsMyReview] = useState(false)

    function fatchReviews() {
        if (oldBook) {
            return
        }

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
                        <div className="text-center title">
                            <h2>{selectedBook.title}</h2>
                        </div>
                    </div>
                    <div className="col-12 col-lg-6 mt-2">
                        <img className="monthBookImg" src={selectedBook.imgUrl} alt="" />
                    </div>
                    <div className="col-12 col-lg-6 mt-2 ">
                        <div className="text-start ">
                            <span className="fs-4 fw-bold text">{selectedBook.author}</span>
                        </div>
                        <div>
                            <span className="fs-5 text">{selectedBook.genre}</span>
                        </div>
                        <div>
                            <VoteStars vote={selectedBook.rating} />
                        </div>
                        {selectedBook.words && (
                            <div>
                                <span className="fs-5 fw-bold text">Parole chiave:</span> <br />{selectedBook.words}
                            </div>
                        )}

                        <div className="text">
                            <span className="fs-4 fw-bold ">Trama:</span> <br />
                            {selectedBook.synopsis}
                        </div>
                        <div>
                            <span className="fs-4 fw-bold text">Data:</span>

                            {selectedBook.readingDate && (
                                ` ${new Date(`${selectedBook.readingDate}-01`)
                                    .toLocaleDateString("it-IT", {
                                        month: "long",
                                        year: "numeric"
                                    })
                                    .replace(/^./, (letter) => letter.toUpperCase())}`
                            )}
                        </div>
                        <div className={`mt-3 d-flex ${isAdmin ? ("justify-content-between") : ("jusify-content-end")}`}>
                            {isAdmin && !oldBook && !displayMontBook ? (
                                <button
                                    className="btn btn-primary"
                                    onClick={() => {
                                        setDisplayMonthBook(true)
                                        setDisplayForm(false)
                                    }}>Libro del mese</button>
                            ) : isAdmin && displayMontBook ? (<button
                                className="btn btn-primary"
                                onClick={() => setDisplayMonthBook(false)}>Chiudi</button>) : null}
                            {userReview === null && !displayForm && !oldBook && (
                                <button
                                    className="btn btn-warning"
                                    onClick={() => {
                                        setDisplayForm(true)
                                        setDisplayMonthBook(false)
                                    }}
                                >Vota </button>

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
                        {allReviews && !displayForm && !displayMontBook &&
                            <>
                                {
                                    !oldBook && (
                                        <div className="mt-3 mb-3 text">
                                            <h5>Recensioni:</h5>
                                        </div>
                                    )
                                }

                                {
                                    (userReview || allReviews?.length > 0) && (
                                        <div className="border ps-3 pe-3 pb-3 review-scroll mb-4 rounded-4">
                                            {userReview && (
                                                <div className="mt-2 mb-3 text">
                                                    <span className="fs-5 fw-bold">{userReview.user.name} {userReview.user.surname}</span>
                                                    <div >{userReview.review}</div>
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
                                                                    onClick={() => {
                                                                        setShowDelete(true)
                                                                        setRevId(userReview.id)
                                                                        setIsMyReview(true)
                                                                    }}>
                                                                    <i className="bi bi-trash"></i>
                                                                </button>
                                                            </div>

                                                        </div>
                                                    </div>

                                                </div>
                                            )}
                                            {allReviews.map((rev) => (
                                                <div className="mt-2 mb-3 text" key={rev.id}>
                                                    <span className="fs-5 fw-bold">{rev.user.name} {rev.user.surname}</span>
                                                    <div>{rev.review}</div>
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <VoteStars vote={rev.rating} />
                                                        {isAdmin && (
                                                            <div className="ms-1 me-1">
                                                                <button
                                                                    className="btn btn-sm btn-outline-danger"
                                                                    onClick={() => {
                                                                        setShowDelete(true)
                                                                        setRevId(rev.id)
                                                                        setIsMyReview(false)
                                                                    }}>
                                                                    <i className="bi bi-trash"></i>
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>

                                                </div>


                                            ))}
                                        </div>
                                    )
                                }

                            </>

                        }
                    </div>
                </div>

            </div>
        </div>

        {showDelete && (
            <RemoveWindows setStatus={setShowDelete} text={"vuoi cancellare la recensione?"} action={() => deleteReview(revId, isMyReview)} />
        )}

    </>)

}