export default function RemoveWindows({ setStatus, text, action }) {

    return (
        <>
            <div
                className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-modal"
                onClick={() => setStatus(false)}
            >
                <div className="w-100 bg-light rounded-4 p-4 max-w-450 text text-center"
                    onClick={(e) => e.stopPropagation()}>
                    <div className="col-12 text-end mt-2">
                        <button
                            type="button"
                            className="btn-close"
                            aria-label="Chiudi"
                            onClick={() => setStatus(false)}
                        />
                    </div>
                    <span className="fw-bold fs-4  ">Richiesta di conferma</span>
                    <div className="fs-4">
                        {text}
                    </div>
                    <div className="d-flex justify-content-end mt-5">
                        <button className="btn btn-danger"
                            onClick={() => {
                                action()
                                setStatus(false)
                            }}>
                            conferma
                        </button>
                    </div>

                </div>
            </div>

        </>)
}