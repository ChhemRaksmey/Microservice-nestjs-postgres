
export default function PageLoanRequestAuthorize() {
    return <>
        <div className="card">

            <div className="card-body border-bottom">
                <div className="d-flex align-items-center">
                    <h5 className="mb-0 card-title flex-grow-1">Loan Request</h5>
                    <div className="flex-shrink-0 d-flex gap-2">
                        <a className="font-size-11 btn btn-soft-warning" href="/loan-requests/review">Return</a>
                        <a className="font-size-11 btn btn-soft-warning" href="/loan-requests">Cancel</a>
                        <a className="font-size-11 btn btn-soft-danger" href="/loan-requests">Reject</a>
                        <a className="font-size-11 btn btn-soft-primary" href="/loan-requests/view">Approve</a>
                        <a className="font-size-11 btn btn-soft-light" href="/loan-requests">Cancel</a>
                    </div>
                </div>
            </div>

            <div className="card-body border-bottom pt-2 pb-3">
                <div className="position-relative m-4 pb-2">
                    <div className="progress" style={{ height:"2px" }}>
                        <div aria-valuemax={100} aria-valuemin={0} className="progress-bar" role="progressbar" style={{ width: "100%" }}></div>
                    </div>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-0">1</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-25">2</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-50">3</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-75">4</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-100">5</button>
                </div>
                <div className="position-relative m-4">
                    <span className="font-size-9 translate-middle position-absolute top-0 start-0 text-primary">Loan Request</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-25 text-primary">Document Upload</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-50 text-primary">CBC Check</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-75 text-primary">Reviewing</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-100 text-primary">Creation</span>
                </div>
            </div>

            <div className="card-body border-bottom">
                <div className="row">

                    <div className="form-group mb-2 col-3">
                        <label className="mb-1 font-size-11">Family Name</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-3">
                        <label className="mb-1 font-size-11">Giving Name</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Gender</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-4">
                        <label className="mb-1 font-size-11">Occupation</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-3">
                        <label className="mb-1 font-size-11">Family Name KH</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-3">
                        <label className="mb-1 font-size-11">Giving Name KH</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Net Income</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Income Currency</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-4">
                        <label className="mb-1 font-size-11">Legal Doc Type</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Legal Issue Date</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Legal Expiry Date</label>
                        <input className="form-control" disabled />
                    </div>

                    <div className="form-group mb-2 col-4">
                        <label className="mb-1 font-size-11">Legal Doc No</label>
                        <input className="form-control" disabled />
                    </div>

                </div>
            </div>

            <div className="card-body border-bottom">
                <div className="row">

                    <div className="form-group mb-2 col-6">
                        <label className="mb-1 font-size-11">Request Branch</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-3">
                        <label className="mb-1 font-size-11">Collateral Type</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-3">
                        <label className="mb-1 font-size-11">Collateral No</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-6">
                        <label className="mb-1 font-size-11">Loan Officer</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-6">
                        <label className="mb-1 font-size-11">Collateral Name</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-6">
                        <label className="mb-1 font-size-11">Partner Name</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Collateral Value</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Collateral Currency</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Loan To Value</label>
                        <input className="form-control" />
                    </div>

                </div>
            </div>

            <div className="card-body border-bottom">
                <div className="row">

                    <div className="form-group mb-2 col-6">
                        <label className="mb-1 font-size-11">Request Loan Product</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Request Tenor</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Request Amount</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-2">
                        <label className="mb-1 font-size-11">Request Currency</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-12">
                        <label className="mb-1 font-size-11">Remark</label>
                        <textarea className="form-control" rows={3}></textarea>
                    </div>
                
                </div>
            </div>

        </div>
    </>;
}
