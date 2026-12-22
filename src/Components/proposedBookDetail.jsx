export default function ProposedBookDetail({ selectedBook, setSelectedBook, reload }) {

    return (
        <>
            <div
                className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center "
                style={{
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    zIndex: 1050,
                    padding: "20px"
                }}
                onClick={() => setSelectedBook(null)}
            >
                <div className="row bg-light  p-4 mt-4 justify-content-center book-card rounded-4"

                    onClick={(event) => event.stopPropagation()}
                >
                    <div className="book-card-content row justify-content-center">
                        <div className="col-12 text-end mt-2">
                            <button
                                type="button"
                                className="btn-close"
                                aria-label="Chiudi"
                                onClick={() => setSelectedBook(null)}
                            />
                        </div>
                        <div className="col-12 mb-4 proposed-book-title text-center">
                            <div className=" title">
                                {selectedBook.title}
                            </div>
                            <div className=" text">
                                <em>Di: {selectedBook.author}</em>
                            </div>


                        </div>
                        <div className="row justify-content-start text proposed-book">
                            <div className="col-12 col-sm-6 col-md-6 col-xl-4 mb-4 text">
                                <span className="fw-bold">Genere:</span><br /> {selectedBook.genre}
                            </div>
                            <div className="col-12 col-sm-6 col-md-6 col-xl-4 mb-4 text">
                                <span className="fw-bold">Proposto da:</span><br /> {selectedBook.proposedBy}
                            </div>
                            <div className="col-12 col-sm-6 col-md-6 col-xl-4 mb-4 text">
                                <span className="fw-bold">Tema del mese:</span><br /> {selectedBook.theme}
                            </div>
                            <div className="col-12 col-sm-6 col-md-6 col-xl-4 mb-4 text">
                                <span className="fw-bold">Proposto il:</span><br /> {selectedBook.readingDate}
                            </div>
                            <div className="col-12 col-sm-6 col-md-6 col-xl-8 mb-4 text">
                                <span className="fw-bold">Parole chiave:</span><br /> {selectedBook.words}
                            </div>
                        </div>

                    </div>


                </div>


            </div>
        </>
    )
}