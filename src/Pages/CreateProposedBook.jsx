import { useState } from "react"
import api from "../api/axiosConfig"
import { useNavigate, useParams } from "react-router-dom"
import { useEffect } from "react"
import Loading from "../Components/Loading"

export default function CreateProposedBook() {
    const navigate = useNavigate()

    const { id } = useParams()

    const API_URL = `${import.meta.env.VITE_API_URL}/proposed-book`

    const isUpdate = Boolean(id)
    const [loading, setLoading] = useState(false)

    const [title, setTitle] = useState("")
    const [author, setAuthor] = useState("")
    const [genre, setGenre] = useState("")
    const [proposedBy, setProposedBy] = useState("")
    const [readingDate, setReadingDate] = useState("")
    const [theme, setTheme] = useState("")
    const [words, setWords] = useState("")


    useEffect(() => {
        if (!isUpdate) {
            return
        }
        setLoading(true)
        api
            .get(`${API_URL}/${id}`)
            .then((res) => {
                const book = res.data
                setTitle(book.title)
                setAuthor(book.author)
                setGenre(book.genre)
                setProposedBy(book.proposedBy)
                setReadingDate(book.readingDate)
                setWords(book.words)
                setTheme(book.theme)
            })
            .catch((err) => {
                console.error(err)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [id, isUpdate])

    function create(e) {
        e.preventDefault();
        setLoading(true)
        const book = {
            title: title,
            author: author,
            genre: genre,
            proposedBy: proposedBy,
            theme: theme,
            words: words,
            readingDate: readingDate
        }

        if (isUpdate) {
            api
                .put(`${API_URL}/update/${id}`, book)
                .then((res) => {
                    console.log(res.data)
                    navigate("/lista-libri-proposti")
                })
                .catch((err) => {
                    console.error(err)
                })
                .finally(() => {

                    setLoading(false)
                })
        } else {
            api
                .post(`${API_URL}/create`, book)
                .then((res) => {
                    setTitle("")
                    setAuthor("")
                    setGenre("")
                    setProposedBy("")
                    setReadingDate("")
                    setWords("")
                    setTheme("")
                    navigate("/lista-libri-proposti")
                })

                .catch((err) => {
                    console.error(err)
                })
                .finally(() => {

                    setLoading(false)
                })
        }
    }


    return (
        <>
            <div className="container vh-100">
                <div className="bg-light p-4 radius-6">
                    <h1>Crea libro</h1>

                    <form onSubmit={create}>
                        <div className="row">
                            <div className="col-12 col-md-6 col-lg-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="titolo"
                                        className="form-label"
                                    >
                                        Titolo
                                    </label>

                                    <input
                                        id="titolo"
                                        type="text"
                                        className="form-control"
                                        value={title}
                                        onChange={(event) =>
                                            setTitle(event.target.value)
                                        }
                                        required
                                    />
                                </div>

                            </div>

                            <div className="col-12 col-md-6 col-lg-4">

                                <div className="mb-3">
                                    <label
                                        htmlFor="autore"
                                        className="form-label"
                                    >
                                        Autore
                                    </label>

                                    <input
                                        id="autore"
                                        type="text"
                                        className="form-control"
                                        value={author}
                                        onChange={(event) =>
                                            setAuthor(event.target.value)
                                        }
                                        required
                                    />
                                </div>
                            </div>
                            <div className="col-12 col-md-6 col-lg-4">

                                <div className="mb-3">
                                    <label
                                        htmlFor="genere"
                                        className="form-label"
                                    >
                                        Genere
                                    </label>

                                    <input
                                        id="genere"
                                        type="text"
                                        className="form-control"
                                        value={genre}
                                        onChange={(event) =>
                                            setGenre(event.target.value)
                                        }
                                        required
                                    />
                                </div>
                            </div>
                            <div className="col-12 col-md-6 col-lg-4">

                                <div className="mb-3">
                                    <label
                                        htmlFor="proposedBy"
                                        className="form-label"
                                    >
                                        Proposto da
                                    </label>

                                    <input
                                        id="proposedBy"
                                        type="text"
                                        className="form-control"
                                        value={proposedBy}
                                        onChange={(event) =>
                                            setProposedBy(event.target.value)
                                        }
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 col-lg-4">

                                <div className="mb-3">
                                    <label
                                        htmlFor="theme"
                                        className="form-label"
                                    >
                                        Tema del mese
                                    </label>

                                    <input
                                        id="theme"
                                        type="text"
                                        className="form-control"
                                        value={theme}
                                        onChange={(event) =>
                                            setTheme(event.target.value)
                                        }
                                        required
                                    />
                                </div>
                            </div>
                            <div className="col-12 col-md-4 ">

                                <div className="mb-3">
                                    <label
                                        htmlFor="readingDate"
                                        className="form-label"
                                    >
                                        Mese e anno in cui è stato proposto
                                    </label>

                                    <input
                                        id="readingDate"
                                        type="month"
                                        className="form-control"
                                        value={readingDate}
                                        onChange={(event) =>
                                            setReadingDate(event.target.value)
                                        }
                                        required
                                    />
                                </div>
                            </div>
                            <div className="col-12 col-md-6 ">

                                <div className="mb-3">
                                    <label
                                        htmlFor="words"
                                        className="form-label"
                                    >
                                        Parole chiave
                                    </label>

                                    <input
                                        id="words"
                                        type="text"
                                        className="form-control"
                                        value={words}
                                        onChange={(event) =>
                                            setWords(event.target.value)
                                        }
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <button
                            className="btn btn-primary"
                            type="submit"> {isUpdate ? "Modifica" : "Conferma"}</button>
                    </form>

                </div>

            </div>
            {loading && (<Loading />)}
        </>

    )
}