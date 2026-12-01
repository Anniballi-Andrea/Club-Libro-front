export default function RemoveWindows({ setStatus, text, action }) {

    return (
        <>
            <div
                className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-modal"
                onClick={() => setStatus(false)}
            >
                <div className="w-100 bg-light rounded-4 p-4 max-w-450"
                    onClick={(e) => e.stopPropagation()}>
                    <h5 className="text-center">Richiesta di conferma</h5>
                    <div className="text-center">
                        {text}
                    </div>
                    <div className="d-flex justify-content-end mt-5">
                        <button className="btn btn-danger"
                            onClick={() => { action() }}>
                            conferma
                        </button>
                    </div>

                </div>
            </div>

        </>)
}