import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import api from "../api/axiosConfig"
import { useEffect } from "react"
import Pagination from "../Components/Pagination"

export default function UsersPage() {

    const API_URL = `${import.meta.env.VITE_API_URL}/auth`
    const { isAdmin } = useAuth()

    const [err, setErr] = useState("")
    const [users, setUsers] = useState(null)
    const [page, setPage] = useState(0)
    const [totalPages, setTotalPages] = useState(1)
    const [searchValue, setSearchValue] = useState("")
    const [currentPage, setCurrentPage] = useState(0)

    function fetchUsers() {
        setErr("")

        api
            .get(`${API_URL}/getAll`,
                {
                    params: {
                        page: currentPage,
                        size: 20,
                        search: searchValue
                    }
                }
            )
            .then((res) => {
                const data = res.data
                setUsers(data.content)
                setTotalPages(data.totalPages)
                setSearchValue("")

            })
            .catch((err) => {
                console.log("errore", err)
                setErr(err)
            })
    }

    function searchUsers() {
        setCurrentPage(0)
        fetchUsers()
    }

    function changeRole(id) {
        api
            .put(`${API_URL}/${id}/role`)
            .then(() => {
                fetchUsers()
            })
            .catch((err) => {
                console.log("errore", err)
                setErr(err)
            })
    }

    useEffect(() => {
        fetchUsers()
    }, [currentPage])


    return (

        <div className="container pt-3 pb-3 ">
            {
                isAdmin && (
                    <div className="row bg-light radius-6  p-3">
                        {err !== "" &&
                            (
                                <div className="div">
                                    <p>{err}</p>
                                </div>
                            )
                        }
                        <div className="col-12 test-start">
                            <h3>Lista utenti</h3>
                            <div className="mt-2 row ">
                                <div className="col-12 border-bottom mb-3">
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
                                                    searchUsers()
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                                {users && (

                                    users.map((user) => (


                                        <div key={user.id} className="col-12 col-md-6 col-lg-4 col-xl-3 mb-3">
                                            <div className="card cursor-pointer p-3 h-100">
                                                <div className="d-flex">
                                                    <div className="me-1 fw-bold">{user.name}</div>
                                                    <div className="fw-bold ">{user.surname}</div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between mt-2">
                                                    <div className="fw-bold me-2">
                                                        Ruolo: {user.role === "ADMIN" ? (<>Admin</>) : (<>Utente</>)}

                                                    </div>
                                                    {user.role === "ADMIN" ? (
                                                        <button
                                                            className="btn btn-sm btn-danger"
                                                            onClick={() => changeRole(user.id)}>
                                                            Declassa
                                                        </button>
                                                    ) : <button
                                                        className="btn btn-sm btn-success"
                                                        onClick={() => changeRole(user.id)}>
                                                        Promuovi
                                                    </button>}


                                                </div>
                                            </div>


                                        </div>



                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                )
            }
            <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />
        </div>


    )
}