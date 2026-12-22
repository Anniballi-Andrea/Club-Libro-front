import { useState } from "react"
import api from "../api/axiosConfig"
import { useNavigate, useParams } from "react-router-dom"
import { useEffect } from "react"
import Loading from "../Components/Loading"

export default function CreateOldBook() {

    const navigate = useNavigate()

    const { id } = useParams()

    const API_URL = `${import.meta.env.VITE_API_URL}/old-book`

    const [title, setTitle] = useState("")
    const [author, setAuthor] = useState("")
    const [genre, setGenre] = useState("")
    const [synopsis, setSynopsis] = useState("")
    const [rating, setRating] = useState(0)
    const [words, setWords] = useState("")
    const [image, setImage] = useState(null)
    const [loading, setLoading] = useState(false)
    const [readingDate, setReadingDate] = useState("")

    const isUpdate = Boolean(id)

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
                setRating(book.rating)
                setSynopsis(book.synopsis)
                setWords(book.words)
                setReadingDate(book.readingDate)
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
        const item = {
            title: title,
            author: author,
            genre: genre,
            rating: rating,
            synopsis: synopsis,
            words: words,
            readingDate: readingDate
        }

        const formData = new FormData()

        formData.append(
            "book",
            new Blob(
                [JSON.stringify(item)],
                { type: "application/json" }
            )
        )

        if (image) {
            formData.append("image", image)
        }

        if (isUpdate) {
            api
                .put(`${API_URL}/update/${id}`, formData)
                .then((res) => {
                    console.log(res.data)
                    navigate("/lista-libri-vecchi")
                })
                .catch((err) => {
                    console.error(err)
                })
                .finally(() => {

                    setLoading(false)
                })
        } else {
            api
                .post(`${API_URL}/create`, formData)
                .then((res) => {
                    setTitle("")
                    setAuthor("")
                    setGenre("")
                    setSynopsis("")
                    setWords("")
                    setReadingDate("")
                    setImage(null)
                    navigate("/lista-libri-vecchi")
                })

                .catch((err) => {
                    console.error(err)
                })
                .finally(() => {

                    setLoading(false)
                })
        }
    }

    return (<>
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

                        <div className="col-12 col-md-4 ">

                            <div className="mb-3">
                                <label
                                    htmlFor="readingDate"
                                    className="form-label"
                                >
                                    Mese e anno di lettura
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

                        <div className="col-12 col-md-6 col-lg-4">

                            <div className="mb-3">
                                <label
                                    htmlFor="genere"
                                    className="form-label"
                                >
                                    Voto
                                </label>

                                <input
                                    id="genere"
                                    type="number"
                                    className="form-control"
                                    value={rating}
                                    onChange={(event) =>
                                        setRating(event.target.value)
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="mb-3">
                                <label
                                    htmlFor="image"
                                    className="form-label"
                                >
                                    Copertina
                                </label>
                                {isUpdate ? (
                                    <input id="image"
                                        type="file"
                                        className="form-control"
                                        accept="image/*"
                                        onChange={(e) => setImage(e.target.files[0])}
                                    />
                                ) : (<input id="image"
                                    type="file"
                                    className="form-control"
                                    accept="image/*"
                                    onChange={(e) => setImage(e.target.files[0])}
                                    required />)}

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
                        <div className="col-12 mb-3">
                            <h5>Sinossi</h5>
                            <textarea
                                rows="7"
                                className="form-control spell-textarea-effect"
                                value={synopsis}
                                onChange={(event) =>
                                    setSynopsis(event.target.value)
                                }
                                required
                            />
                        </div>


                    </div>
                    <button
                        className="btn btn-primary"
                        type="submit"> {isUpdate ? "Modifica" : "Conferma"}</button>
                </form>

            </div>

        </div>
        {loading && (<Loading />)}
    </>)
}