import { BrowserRouter, Route, Routes } from "react-router-dom"
import DefaultLayout from "./Layout/DefaultLayout"
import Libreries from "./Pages/Libreries"
import Home from "./Pages/Home"
import RegistrationPage from "./Pages/RegistrationPage"
import LoginPage from "./Pages/LoginPage"
import { AuthProvider, useAuth } from "./context/AuthContext"
import CreateBook from "./Pages/CreateBook"
import AboutUs from "./Pages/AboutUs"
import UsersPage from "./Pages/UsersPage"
import ProfilePage from "./Pages/ProfilePage"
import NotFound from "./Pages/NotFound"
import OldBooks from "./Pages/OldBooks"
import CreateOldBook from "./Pages/CreateOldBook"
import ProposedBookPage from "./Pages/ProposedBookPage"
import CreateProposedBook from "./Pages/CreateProposedBook"



function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

function AppRutes() {
  const { isAdmin } = useAuth()
  return (

    <Routes>
      <Route element={<DefaultLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/lista-libri" element={<Libreries />} />
        <Route path="/lista-libri-vecchi" element={<OldBooks />} />
        <Route path="/lista-libri-scartati" element={<OldBooks />} />
        <Route path="/lista-libri-proposti" element={<ProposedBookPage />} />
        <Route path="/aggiungi-libro" element={<CreateBook />} />
        <Route path="/aggiungi-vecchio-libro" element={<CreateOldBook />} />
        <Route path="/aggiungi-libro-proposto" element={<CreateProposedBook />} />
        <Route path="/modifica-libro/:id" element={<CreateBook />} />
        <Route path="/modifica-vecchio-libro/:id" element={<CreateOldBook />} />
        <Route path="/modifica-libro-proposto/:id" element={<CreateProposedBook />} />
        <Route path="/about-us" element={<AboutUs />} />
        {isAdmin && (
          <Route path="/lista-utenti" element={<UsersPage />} />
        )}

        <Route path="/profilo" element={<ProfilePage />} />
        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>

  )

}


export default App
