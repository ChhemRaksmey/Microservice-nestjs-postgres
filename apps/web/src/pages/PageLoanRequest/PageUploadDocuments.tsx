
export default function PageAcquisitionRequestUploadDocuments() {
    return <>
        <div className="card">

            <div className="card-body border-bottom">
                <div className="d-flex align-items-center">
                    <h5 className="mb-0 card-title flex-grow-1">Loan Request</h5>
                    <div className="flex-shrink-0 d-flex gap-2">
                        <a className="font-size-11 btn btn-soft-primary" href="/loan-requests/check-cbc">Submit</a>
                        <a className="font-size-11 btn btn-soft-light" href="/loan-requests">Cancel</a>
                    </div>
                </div>
            </div>

            <div className="card-body border-bottom pt-2 pb-3">
                <div className="position-relative m-4 pb-2">
                    <div className="progress" style={{ height:"2px" }}>
                        <div aria-valuemax={100} aria-valuemin={0} className="progress-bar" role="progressbar" style={{ width: "25%" }}></div>
                    </div>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-0">1</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-25">2</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-50">3</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-75">4</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-100">5</button>
                </div>
                <div className="position-relative m-4">
                    <span className="font-size-9 translate-middle position-absolute top-0 start-0 text-primary">Loan Request</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-25 text-primary">Document Upload</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-50">CBC Check</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-75">Reviewing</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-100">Creation</span>
                </div>
            </div>

            <div className="card-body border-bottom">
                
            </div>

        </div>
    </>;
}
