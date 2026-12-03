
export default function PageLoanRequestCheckCBC() {
    return <>
        <div className="card">

            <div className="card-body py-3 border-bottom">
                <div className="d-flex align-items-center">

                    <h5 className="mb-0 card-title flex-grow-1">Loan Request</h5>

                    <div className="flex-shrink-0 d-flex gap-2">
                        <a className="font-size-11 btn btn-soft-danger" href="/loan-requests">Cancel</a>
                        <a className="font-size-11 btn btn-soft-danger" href="/loan-requests">Delete</a>
                        <a className="font-size-11 btn btn-soft-primary" href="/loan-requests/upload">Submit</a>
                        <a className="font-size-11 btn btn-soft-light" href="/loan-requests">Back</a>
                    </div>

                </div>
            </div>

            <div className="card-body pt-0">

                <div>
                    <div className="position-relative m-4 pb-2">
                        <div className="progress" style={{ height:"2px" }}>
                            <div aria-valuemax={100} aria-valuemin={0} className="progress-bar" role="progressbar" style={{ width: "0%" }}></div>
                        </div>
                        <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-0">1</button>
                        <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-25">2</button>
                        <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-50">3</button>
                        <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-75">4</button>
                        <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-100">5</button>
                    </div>
                    <div className="position-relative mx-4">
                        <span className="font-size-9 translate-middle position-absolute top-0 start-0">Loan Request</span>
                        <span className="font-size-9 translate-middle position-absolute top-0 start-25">Document Upload</span>
                        <span className="font-size-9 translate-middle position-absolute top-0 start-50">Check CBC</span>
                        <span className="font-size-9 translate-middle position-absolute top-0 start-75">Reviewing</span>
                        <span className="font-size-9 translate-middle position-absolute top-0 start-100">Completed</span>
                    </div>
                </div>

                <br />

                <div className="row border-top py-2">

                    <div className="form-group mb-2 col-3">
                        <label className="mb-1 font-size-11">Collateral Type</label>
                        <input className="form-control" />
                    </div>

                    <div className="form-group mb-2 col-3">
                        <label className="mb-1 font-size-11">Collateral No</label>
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

                <div className="row border-top py-2">

                    <div className="form-group mb-2 col-6">
                        <label className="mb-1 font-size-11">Request Branch</label>
                        <input className="form-control" />
                    </div>
                    
                    <div className="form-group mb-2 col-6">
                        <label className="mb-1 font-size-11">Loan Officer</label>
                        <input className="form-control" />
                    </div>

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
