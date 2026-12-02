export default function VoteStars({ vote }) {

    if (!vote) {
        return (<> <span className="fs-4 fw-bold">Votazione in corso...</span></>)
    }

    return (
        <div className="d-flex align-items-center ">
            <div className="d-flex align-items-center ">
                {[1, 2, 3, 4, 5].map((star) => (
                    <div
                        className="stars"
                        key={star}
                        style={{
                            color: star <= vote ? "gold" : "lightgray"
                        }}
                    >
                        ★
                    </div>
                ))}


            </div>
            <span className="ms-2 text-smart">
                {`(${vote.toFixed(1)})`}
            </span></div>
    )
}