
import { useEffect } from "react";
import api from "../api/axiosConfig";
import { useState } from "react";

export default function BackendLoader({ children }) {

    const API_URL =
        `${import.meta.env.VITE_API_URL}/status`;

    const [backendStatus, setBackendStatus] = useState("loading");

    function checkBackendStatus() {
        setBackendStatus("loading");
        api
            .get(`${API_URL}`, {
                timeout: 3000
            })
            .then(() => {
                setBackendStatus("ready")
            })
            .catch((error) => {
                console.error("Backend non raggiungibile:", error)

                setBackendStatus("error")
            })
    }
    useEffect(() => {
        checkBackendStatus()
    }, [])



    const TIMER_SECONDS = 240;

    const CHECK_INTERVAL = 15000;

    const [countdown, setCountdown] =
        useState(TIMER_SECONDS);

    const [attempt, setAttempt] =
        useState(1);

    const [error, setError] =
        useState(false);

    const [backendReady, setBackendReady] =
        useState(false);


    useEffect(() => {

        if (
            backendStatus !== "error" ||
            backendReady ||
            error
        ) {
            return;
        }

        setCountdown(TIMER_SECONDS);

        const countdownInterval = setInterval(() => {

            setCountdown((previous) => {

                if (previous <= 1) {

                    clearInterval(countdownInterval);

                    if (attempt === 1) {
                        setAttempt(2);
                        return 0;
                    }

                    setError(true);

                    return 0;
                }

                return previous - 1;
            });

        }, 1000);

        return () => {
            clearInterval(countdownInterval);
        };

    }, [
        backendStatus,
        attempt,
        backendReady,
        error
    ]);


    useEffect(() => {

        if (
            backendStatus !== "error" ||
            backendReady ||
            error
        ) {
            return;
        }

        let timeoutId;


        const checkBackend = () => {

            api
                .get(API_URL, {

                    timeout: 15000
                })
                .then(() => {

                    setBackendReady(true);

                    window.location.reload();

                })
                .catch((error) => {

                    console.error(
                        "Backend ancora non raggiungibile:",
                        error
                    );


                    timeoutId = setTimeout(
                        checkBackend,
                        CHECK_INTERVAL
                    );
                });
        };


        timeoutId = setTimeout(
            checkBackend,
            CHECK_INTERVAL
        );

        return () => {
            clearTimeout(timeoutId);
        };

    }, [
        backendStatus,
        backendReady,
        error,
        attempt
    ]);

    if (backendStatus === "loading") {
        return null;
    }


    const minutes =
        Math.floor(countdown / 60);

    const seconds =
        countdown % 60;

    const formattedTime =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;


    if (error) {

        return (

            <div className="d-flex justify-content-center mt-5 bg-dark min-vh-100">

                <div className=" text-center w-50 h-50 p-4 mt-5 bg-light rounded-4 loader-responsive">

                    <h1 className="text-bold-smart">
                        Club Del Libro
                    </h1>

                    <h2 className="text-bold-smart">
                        Non sono riuscito a contattare il server
                    </h2>

                    <p className="text-smart">
                        Non è arrivata una risposta entro il tempo previsto.
                    </p>

                    <p className="text-smart fw-bold">
                        Riprova più tardi.
                    </p>

                </div>

            </div>

        );
    }


    if (
        backendStatus === "error" &&
        !backendReady
    ) {

        return (

            <div className="d-flex justify-content-center mt-5 bg-dark min-vh-100 text">

                <div className=" text-center w-50 h-50 p-4 mt-5 bg-light rounded-4 loader-responsive fs-5">

                    <span className="fw-bold fs-1 text-bold-smart">
                        Club Del Libro
                    </span>

                    <p className="text-smart">
                        Sto contattando il server...
                    </p>

                    <p className="text-smart">
                        Tempo rimanente:
                    </p>

                    <span className="fw-bold fs-2">
                        {formattedTime}
                    </span>

                    <p className="text-smart">
                        Tentativo {attempt} di 2
                    </p>

                    <p className="text-smart"> Purtroppo, il piano gratuito prevede alcuni tempi di attesa quando il sito non viene visitato per un certo periodo. Vi chiedo quindi un po' di pazienza durante il caricamento iniziale. Grazie!</p>

                    <div
                        className="spinner-border"
                        role="status"
                    >

                        <span className="visually-hidden">
                            Caricamento...
                        </span>

                    </div>

                </div>

            </div>

        );
    }


    return children;
}