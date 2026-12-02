export default function Loading() {

    return (

        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center "
            style={{
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                zIndex: 1050,
                padding: "20px"
            }}
        >

            <div className=" text-center p-4
             bg-light rounded-4 loader-responsive">

                <h3 className="text-bold-smart">
                    Club Del Libro
                </h3>

                <p className="text-smart">
                    Sto caricando l'operazione...
                </p>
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

    )
}