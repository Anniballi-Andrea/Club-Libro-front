import { useState } from "react";
import { useContext } from "react";
import { createContext } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const [role, setRole] = useState(
        localStorage.getItem("role")
    );

    const [username, setUsername] = useState(
        localStorage.getItem("username")
    )

    const [name, setName] = useState(
        localStorage.getItem("account-name")
    )

    const [surname, setSurname] = useState(
        localStorage.getItem("account-surname")
    )

    const [avatar, setAvatarState] = useState(() => {
        const savedAvatar = localStorage.getItem("avatar");
        return savedAvatar ? JSON.parse(savedAvatar) : null;
    })

    const [avatarColor, setAvatarColorState] = useState(
        localStorage.getItem("avatar-color") || "#0d6efd"
    )

    const setAvatar = (newAvatar) => {
        if (newAvatar) {
            localStorage.setItem(
                "avatar",
                JSON.stringify(newAvatar)
            )
        } else {
            localStorage.removeItem("avatar")
        }
        setAvatarState(newAvatar)
    }

    const setAvatarColor = (color) => {
        localStorage.setItem("avatar-color", color);
        setAvatarColorState(color);
    };

    const isAuthenticated = !!token;
    const isAdmin = role === "ADMIN";

    const navigate = useNavigate()

    const login = (loginResponse) => {

        const { token, role, username, name, surname, avatar, avatarColor } = loginResponse;

        localStorage.setItem("token", token);
        localStorage.setItem("role", role);
        localStorage.setItem("username", username);
        localStorage.setItem("account-name", name);
        localStorage.setItem("account-surname", surname);
        if (avatar) {
            localStorage.setItem("avatar", JSON.stringify(avatar))
        } else {
            localStorage.removeItem("avatar");
        }
        localStorage.setItem("avatar-color", avatarColor);

        setToken(token);
        setRole(role);
        setUsername(username)
        setName(name)
        setSurname(surname)
        setAvatar(avatar);
        setAvatarColor(avatarColor)
    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("username")
        localStorage.removeItem("account-name")
        localStorage.removeItem("account-surname")
        localStorage.removeItem("avatar");
        localStorage.removeItem("avatar-color");

        setToken(null);
        setRole(null);
        setUsername(null);
        setName(null)
        setSurname(null)
        setAvatar(null);
        setAvatarColor("#0d6efd");
        navigate("/login")
    };


    return (
        <AuthContext.Provider
            value={{
                token,
                role,
                username,
                isAuthenticated,
                isAdmin,
                login,
                name,
                surname,
                logout,
                avatar,
                avatarColor,
                setAvatar,
                setAvatarColor
            }}
        >{children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}