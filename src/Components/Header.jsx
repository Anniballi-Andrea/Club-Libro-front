import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


export default function Header() {

    const { isAuthenticated, isAdmin, logout, name, surname, avatarColor, avatar } = useAuth()

    const navigate = useNavigate()

    function closeMenu() {
        const navbar = document.getElementById("navbarNav")
        if (navbar?.classList.contains("show")) {
            navbar.classList.remove("show")
        }
    }

    return (
        <header>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <span className=" font-fantasy fw-bold fs-4 me-3">
                        BooksClub
                    </span>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <NavLink className="nav-link" to={"/"} onClick={closeMenu}>Home</NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to={"/lista-libri"} onClick={closeMenu}>Biblioteca</NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to={"/about-us"} onClick={closeMenu}>Chi siamo</NavLink>
                            </li>
                            {isAdmin && (
                                <li className="nav-item">
                                    <NavLink className="nav-link" to={"/lista-utenti"} onClick={closeMenu}>Utenti</NavLink>
                                </li>
                            )}
                            {isAuthenticated && (
                                <li className="nav-item d-lg-none">
                                    <button
                                        type="button"
                                        className="nav-link "
                                        onClick={() => {
                                            closeMenu()
                                            navigate("/profilo")
                                        }
                                        }
                                    >
                                        Profilo
                                    </button>
                                </li>
                            )}


                            {isAuthenticated && (
                                <li className="nav-item d-lg-none">
                                    <button
                                        type="button"
                                        className="nav-link "
                                        onClick={() => {
                                            closeMenu()
                                            logout()
                                        }}
                                    >
                                        Logout
                                    </button>

                                </li>
                            )}

                            {!isAuthenticated && (
                                <li className="nav-item d-lg-none">
                                    <NavLink
                                        className="nav-link  "
                                        to="/login"
                                        onClick={closeMenu}
                                    >
                                        Login
                                    </NavLink>

                                </li>
                            )}

                        </ul>
                    </div>

                    <div className="d-none d-lg-flex align-items-center ms-auto">
                        {isAuthenticated && (
                            <div className="me-2">
                                <button
                                    type="button"
                                    className="nav-link fs-4 d-flex align-items-center gap-2 "
                                    onClick={() => navigate("/profilo")}
                                >
                                    <span
                                        className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold fs-6"
                                        style={{
                                            width: "36px",
                                            height: "36px",
                                            backgroundColor: avatarColor
                                        }}
                                    >
                                        {avatar ? (

                                            <img className="" src={`${avatar.imgUrl}`} alt="" style={{
                                                width: "24px",
                                                height: "24px",
                                            }} />

                                        ) : (`${name?.charAt(0).toUpperCase()}${surname?.charAt(0).toUpperCase()}`)}
                                    </span>
                                    <span>Profilo</span>
                                </button>
                            </div>
                        )}


                        {isAuthenticated ? (

                            <div className="d-none d-lg-flex align-items-center">

                                <button
                                    type="button"
                                    className="nav-link fs-4"
                                    onClick={logout}
                                >
                                    Logout
                                </button>

                            </div>

                        ) : (

                            <NavLink
                                className="nav-link  fs-4"
                                to="/login"
                            >
                                Login
                            </NavLink>

                        )}

                    </div>
                </div>
            </nav>
        </header>
    );
}