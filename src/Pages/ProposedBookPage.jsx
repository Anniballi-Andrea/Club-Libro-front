import { useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import api from "../api/axiosConfig"
import { useEffect } from "react"
import Pagination from "../Components/Pagination"
import VoteStars from "../Components/VoteStars"
import BookDetail from "../Components/BookDetail"
import ProposedBookDetail from "../Components/proposedBookDetail"

export default function ProposedBookPage() {

    const API_URL = `${import.meta.env.VITE_API_URL}/proposed-book`

    const { isAdmin } = useAuth()
    const navigate = useNavigate()

    const [bookList, setBookList] = useState([])
    const [currentPage, setCurrentPage] = useState(0)
    const [totalPages, setTotalPages] = useState(0)
    const [searchValue, setSearchValue] = useState("")

    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [itemToDelete, setItemToDelete] = useState(null)
    const [selectedBook, setSelectedBook] = useState(null)




    function fetchBook() {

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


    return (
        <div className="container ">
            <div className={`row bg-light radius-6 p-4 mt-4 "}`}>
                <div className="row align-items-center justify-content-start text">
                    <div className=" col-6 col-md-3 col-lg-2 book-nav"> <NavLink className="text-body-secondary" to={"/lista-libri"}>Bibilioteca</NavLink></div>
                    <div className=" col-6 col-md-3 col-lg-2 book-nav text-Start"> <NavLink className="text-body-secondary" to={"/lista-libri-vecchi"}>Libri Vecchi</NavLink></div>
                </div>
                <div className="col-12 d-flex justify-content-between bg-light radius-6 p-4 ">
                    <div className="title fs-1">
                        <span>Lista libri proposti</span>
                    </div>
                    {isAdmin && (<div className=" d-flex justify-content-end align-items-center">
                        <div>
                            <button
                                className="btn btn-success"
                                onClick={() => navigate("/aggiungi-libro-proposto")}
                            >
                                Aggiungi
                            </button>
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
                    <div key={book.id} className="col-12 col-md-6 col-lg-4 mt-2 mb-2"
                        onClick={() => setSelectedBook(book)}>

                        <div className="card  cursor-pointer">
                            <div className="card-body proposed-book-card text">
                                <div className="fw-bold mb-2 fs-4">
                                    {book.title}
                                </div>
                                <div>
                                    <span className="fw-bold">Di:</span>  {book.author}
                                </div>
                                <div>
                                    <span className="fw-bold">Proposto da:</span> {book.proposedBy}
                                </div>
                                {isAdmin && (
                                    <div className="d-flex mt-2">
                                        <div className="ms-1 me-1">
                                            <button
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => navigate(`/modifica-libro-proposto/${book.id}`)}>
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
                        </div>

                    </div>
                )) : (
                    <div className="col-12 text-center text fs-4">
                        <div>
                            I libri antecedenti al sito verranno inseriti a breve
                        </div>
                        <div>Vi ringrazio per la pazienza</div>
                    </div>
                )}
                <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />

            </div>

            {selectedBook && (<ProposedBookDetail selectedBook={selectedBook} setSelectedBook={setSelectedBook} />)}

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