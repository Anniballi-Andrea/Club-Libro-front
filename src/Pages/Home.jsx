import { useState } from "react"
import api from "../api/axiosConfig"
import { useEffect } from "react"
import FormReview from "../Components/FormReview"
import VoteStars from "../Components/VoteStars"
import BookDetail from "../Components/BookDetail"
import { useAuth } from "../context/AuthContext"
import SelectionBookForm from "../Components/SelectionBookForm"
import RemoveWindows from "../Components/RemoveWindows"

export default function Home() {


    const { isAdmin } = useAuth()

    const [topBook, setTopBook] = useState([])

    const [reviwForm, setReviewForm] = useState(false)
    const [monthBook, setMonthBook] = useState(null)
    const [inProgressId, setInProgressId] = useState(null)
    const [selectedBook, setSelectedBook] = useState(null)
    const [showNewDate, setShowNewDate] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const text = "Vuoi davvero terminare la lettura di questo libro?"


    const API_URL = `${import.meta.env.VITE_API_URL}`

    function fatchTopBook() {
        api
            .get(`${API_URL}/book/getTopRating`)
            .then((res) => {
                const data = res.data
                setTopBook(data)

            })
            .catch((err) => {
                console.log("errore nel fatch dei libri migliori", err)
            })
    }

    function fatchMontBook() {
        api
            .get(`${API_URL}/inProgress`)
            .then((res) => {

                const data = res.data


                if (!data) {
                    setMonthBook(null)
                    setInProgressId(null)
                    return
                }

                setMonthBook(data.book)
                setInProgressId(data.id)

            })
            .catch((err) => {
                console.log("errore nel fatch dei libri migliori", err)
            })

    }

    function removeMonthBook() {

        api
            .delete(`${API_URL}/inProgress/remove`)
            .then(() => {
                setInProgressId(null)
                setReviewForm(false)
                setMonthBook(null)
                setShowNewDate(false)
                setShowModal(false)
                fatchTopBook()
            })
            .catch((err) => {
                console.log("Errore", err)
            })
    }

    useEffect(() => {
        fatchTopBook()
        fatchMontBook()
    }, [])

    function prova() {
        console.log("prova")
    }

    return (
        <div className="container pt-3 pb-3 ">

            {monthBook ? (
                <div className="row bg-light radius-6  p-3">
                    <div className="col-12 mb-3"><h3 className="text-center">Libro del mese</h3></div>
                    <div className="col-12 col-md-6 pb-4">
                        <img className="monthBookImg" src={`${monthBook.imgUrl}`} alt="" />
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="card">
                            <div className="card-header">
                                <h3 className="text-center">{monthBook.title}</h3>
                            </div>
                            <div className="card-body month-card">
                                <div className="flex-grow-1 overflow-auto">
                                    <div className="mt-2"><span className="fw-bold">Autore:</span> {monthBook.author}</div>
                                    <div className="mt-2"><span className="fw-bold">Genere:</span> {monthBook.genre}</div>
                                    <div className="mt-2">
                                        <span className="fw-bold">Trama: </span>
                                        {monthBook.synopsis}
                                    </div>
                                </div>
                                {isAdmin ? (
                                    <>
                                        {!showNewDate && (
                                            <div className="card-footer d-flex justify-content-between align-items-center">
                                                <div className="d-flex">
                                                    {isAdmin && (
                                                        <>
                                                            <div className="ms-1 me-1">
                                                                <button
                                                                    className="btn btn-sm btn-outline-secondary"
                                                                    onClick={() => setShowNewDate(true)}>
                                                                    <i className="bi bi-pencil"></i>
                                                                </button>
                                                            </div>
                                                            <div className="ms-1 me-1">
                                                                <button
                                                                    className="btn btn-sm btn-outline-danger"
                                                                    onClick={() => {
                                                                        setShowModal(true)

                                                                    }}>
                                                                    <i className="bi bi-trash"></i>
                                                                </button>
                                                            </div>
                                                        </>

                                                    )}

                                                </div>
                                                <div >
                                                    <button
                                                        className="btn btn-warning"
                                                        onClick={() => setReviewForm(true)}>
                                                        vota il libro
                                                    </button>
                                                </div>

                                            </div>
                                        )}

                                        {
                                            showNewDate && (
                                                <div>
                                                    <button className="btn btn-sm btn-danger" onClick={() => setShowNewDate(false)}> chiudi</button>
                                                    <SelectionBookForm
                                                        setDisplay={setShowNewDate}
                                                        inProgressId={inProgressId}
                                                        currentEndDate={monthBook.endDate}
                                                        onUpdated={fatchMontBook} />
                                                </div>)
                                        }


                                    </>
                                ) : (<div className="bg-white card-footer d-flex justify-content-end">
                                    <div>
                                        <button
                                            className="btn btn-warning"
                                            onClick={() => setReviewForm(true)}>
                                            vota il libro
                                        </button>
                                    </div>

                                </div>
                                )}

                            </div>

                        </div>

                    </div>
                </div>
            ) : (

                <div className="row bg-light radius-6 p-3 justify-content-center">
                    <div className="col-12 mb-3"><h3 className="text-center">Libro del mese</h3></div>
                    <div className="col-10 pt-4 pb-4 mt-3 mb-3 text-center border border-danger radius-6 ">
                        <h4>Il libro del mese è in fase di votazione.</h4>
                        <h4>Controllate il sondaggio su whatsapp</h4>
                    </div>
                </div>
            )}

            <div className="row p-3 mt-2 bg-light radius-6 mt-4">
                <div className="col-12">
                    <h3>I Libri più votati</h3>
                </div>
                {
                    topBook && topBook.map((el) => (
                        <div key={el.id} className="col-12 col-md-6 col-lg-3 mt-2 "

                            onClick={() => {
                                console.log("LIBRO SELEZIONATO:", el)
                                setSelectedBook(el)
                            }}>
                            <div className="card">
                                <div className="card-header">
                                    <img className="copertina" src={`${el.imgUrl}`} alt="" />
                                </div>
                                <div className="card-body libreries-home-card">
                                    <div className="fw-bold mb-2">
                                        {el.title}
                                    </div>
                                    <div>
                                        Di: {el.author}
                                    </div>

                                </div>
                                <div className="card-footer">
                                    {
                                        !el.rating ? (<span className="fs-3 fw-bold">in corso...</span>) : <div>
                                            <VoteStars vote={el.rating} />
                                        </div>
                                    }
                                </div>
                            </div>

                        </div>
                    ))
                }

            </div>

            {reviwForm && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center home-form"
                    onClick={() => setReviewForm(false)}>
                    <div
                        className="bg-white rounded p-4 w-100"
                        style={{ maxWidth: "600px" }}
                        onClick={(event) => event.stopPropagation()}>
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="fw-bold fs-4">Vota il libro</div>
                            <div className="">
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Chiudi"
                                    onClick={() => {

                                        setReviewForm(null)
                                    }}
                                />
                            </div>

                        </div>

                        <FormReview setDisplay={setReviewForm} book={monthBook} />
                    </div>
                </div>
            )}

            {selectedBook && (
                <BookDetail
                    selectedBook={selectedBook}
                    setSelectedBook={setSelectedBook}
                    reload={fatchMontBook}
                    topBook={fatchTopBook}
                />
            )}

            {showModal && (
                <RemoveWindows setStatus={setShowModal} text={"vuoi davvero rimuovere tutto?"} action={removeMonthBook} />
            )}
        </div >


    )
}