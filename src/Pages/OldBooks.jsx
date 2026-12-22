import { useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import api from "../api/axiosConfig"
import { useEffect } from "react"
import Pagination from "../Components/Pagination"
import VoteStars from "../Components/VoteStars"
import BookDetail from "../Components/BookDetail"

export default function OldBooks() {

    const API_URL = `${import.meta.env.VITE_API_URL}/old-book`

    const { isAdmin } = useAuth()
    const navigate = useNavigate()

    const [bookList, setBookList] = useState([])
    const [currentPage, setCurrentPage] = useState(0)
    const [totalPages, setTotalPages] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [selectedBook, setSelectedBook] = useState(null)

    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [itemToDelete, setItemToDelete] = useState(null)

    function deleteItem(id) {
        api
            .delete(`${API_URL}/delete/${id}`)
            .then(() => {
                fetchBook()
            })
            .catch((error) => {
                console.error(
                    "Errore nell'eliminazione del oggetto:",
                    error
                );
            });
    }

    function fetchBook() {
        let book = null
        if (selectedBook) {
            book = selectedBook
        }
        api
            .get(`${API_URL}/getAll`, {
                params: {
                    page: currentPage,
                    size: 8,
                    search: searchValue

                }
            })
            .then((res) => {
                const data = res.data
                setBookList(data.content)
                setTotalPages(data.totalPages)
                if (selectedBook) {
                    const updatedBook = data.content.find(
                        (book) => book.id === selectedBook.id
                    )

                    if (updatedBook) {
                        setSelectedBook(updatedBook)
                    }
                }

            })
            .catch((err) => {
                console.log("errore:", err)
            })

    }

    function onSearch() {
        setCurrentPage(0)
    }
    useEffect(() => {
        fetchBook()
    }, [currentPage])


    return (
        <div className="container ">
            <div className={`row bg-light radius-6 p-4 mt-4 "}`}>
                <div className="row align-items-center justify-content-start text">
                    <div className=" col-6 col-md-3 col-lg-2 book-nav"> <NavLink className="text-body-secondary" to={"/lista-libri"}>Bibilioteca</NavLink></div>
                    <div className=" col-6 col-md-3 col-lg-2 book-nav text-Start"> <NavLink className="text-body-secondary" to={"/lista-libri-proposti"}>Libri proposti</NavLink></div>
                </div>
                <div className="col-12 d-flex justify-content-between bg-light radius-6 p-4 ">
                    <div className="title fs-1">
                        <span>Lista libri vecchi</span>
                    </div>
                    {isAdmin && (<div className=" d-flex justify-content-end align-items-center">
                        <div>
                            <button
                                className="btn btn-success"
                                onClick={() => navigate("/aggiungi-vecchio-libro")}
                            >Aggiungi</button>
                        </div>

                    </div>)}
                </div>
                <div className="col-12">
                    <div className="w-25 mb-3">
                        <input
                            type="text"
                            className="form-control "
                            placeholder="Cerca..."
                            value={searchValue}
                            onChange={(event) =>
                                setSearchValue(event.target.value)
                            }
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    onSearch();
                                    fetchBook()
                                }
                            }}
                        />
                    </div>
                </div>


                {bookList && bookList.length > 0 ? bookList.map((book) => (
                    <div key={book.id} className="col-12 col-md-6 col-lg-3 mt-2 mb-2"
                    >
                        <div className="card  cursor-pointer"
                            onClick={() => setSelectedBook(book)}>
                            <div className="card-header">
                                <img className="copertina" src={`${book.imgUrl}`} alt="" />
                            </div>
                            <div className="card-body libreries-card text">
                                <div className="fw-bold mb-2 fs-4">
                                    {book.title}
                                </div>
                                <div>
                                    Di: {book.author}
                                </div>
                                {isAdmin && (
                                    <div className="d-flex mt-2">
                                        <div className="ms-1 me-1">
                                            <button
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => navigate(`/modifica-vecchio-libro/${book.id}`)}>
                                                <i className="bi bi-pencil"></i>
                                            </button>
                                        </div>
                                        <div className="ms-1 me-1">
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={(event) => {
                                                    event.stopPropagation()
                                                    setItemToDelete(book);
                                                    setShowDeleteModal(true);
                                                }}>
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>

                                    </div>
                                )}


                            </div>
                            <div className="card-footer">
                                {
                                    !book.rating ? (<span className="fs-3 fw-bold">in corso...</span>) : <div>
                                        <VoteStars vote={book.rating} />
                                    </div>
                                }

                            </div>
                        </div>

                    </div>
                )) : (<div className="col-12 text-center text fs-4">
                    <div>
                        I libri antecedenti al sito verranno inseriti a breve
                    </div>
                    <div>Vi ringrazio per la pazienza</div>
                </div>
                )}
                <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />
            </div>
            {
                selectedBook && (
                    <BookDetail
                        selectedBook={selectedBook}
                        setSelectedBook={setSelectedBook}
                        reload={fetchBook}
                        oldBook={true}
                    />
                )
            }
            {showDeleteModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">

                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Conferma eliminazione
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => {
                                        setShowDeleteModal(false)
                                        setItemToDelete(null)
                                    }}
                                />
                            </div>

                            <div className="modal-body">
                                Vuoi davvero eliminare il libro{" "}
                                <strong>{itemToDelete?.title}</strong>?
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setShowDeleteModal(false)
                                        setItemToDelete(null)
                                    }}
                                >
                                    Annulla
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={() => {
                                        deleteItem(itemToDelete.id)
                                        setShowDeleteModal(false)
                                    }}
                                >
                                    Elimina
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}