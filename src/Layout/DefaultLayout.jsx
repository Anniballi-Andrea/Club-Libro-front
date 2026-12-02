
import { Outlet } from "react-router-dom";
import Header from "../Components/Header";
import BackendLoader from "../Components/BackendLoader";

export default function DefaultLayout() {


    return (
        <>
            <Header />

            <main className="bg-dark pt-3 pb-3 min-vh-100" >
                <BackendLoader>
                    <Outlet />
                </BackendLoader>
            </main>

        </>

    )
}