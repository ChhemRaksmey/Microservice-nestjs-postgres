
export default function PageLoanRequestCheckCBC() {
    return <>

        <div className="card">

            <div className="card-body py-3 border-bottom">
                <div className="d-flex align-items-center">
                    <h5 className="mb-0 card-title flex-grow-1">Loan Request</h5>
                    <div className="flex-shrink-0 d-flex gap-2">
                        <a className="font-size-11 btn btn-soft-warning" href="/loan-requests/edit">Return</a>
                        <a className="font-size-11 btn btn-soft-danger" href="/loan-requests">Cancel</a>
                        <a className="font-size-11 btn btn-soft-danger" href="/loan-requests">Delete</a>
                        <a className="font-size-11 btn btn-soft-primary" href="/loan-requests/review">Submit</a>
                        <a className="font-size-11 btn btn-soft-light" href="/loan-requests">Back</a>
                    </div>
                </div>
            </div>

            <div className="card-body pt-0">
                <div className="position-relative m-4 pb-2">
                    <div className="progress" style={{ height:"2px" }}>
                        <div aria-valuemax={100} aria-valuemin={0} className="progress-bar" role="progressbar" style={{ width: "50%" }}></div>
                    </div>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-0">1</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-25">2</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-50">3</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-75">4</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-100">5</button>
                </div>
                <div className="position-relative mx-4">
                    <span className="font-size-9 translate-middle position-absolute top-0 start-0 text-primary">Loan Request</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-25 text-primary">Document Upload</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-50">Check CBC</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-75">Reviewing</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-100">Completed</span>
                </div>
            </div>

        </div>

        <div className="row">

            <div className="col-4">
                <div className="card mb-3">
                    <div className="card-body border-bottom py-2">
                        <span className="mb-0 text-muted font-size-12">Request Info</span>
                    </div>
                    <div className="card-body py-2">
                        <table className="table table-borderless mb-0">
                            <tbody>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Branch:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end">Operation Department</td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Partner Name:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end">Pich Pich Shop</td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Loan Officer:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end">Chhem Raksmey (OPO000001)</td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Loan Product:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-primary">Motor Loan - LT (24 Months)</span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Interest Rate:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-primary">1.20%/month or 12.00%/yr </span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Request Amount:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-primary">2,000.00 USD</span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Down Payment:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-primary">300.00 USD - (20.00%)</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="col-4">
                <div className="card mb-3">
                    <div className="card-body border-bottom py-2">
                        <span className="mb-0 text-muted font-size-12">Collateral Info</span>
                    </div>
                    <div className="card-body py-2">
                        <table className="table table-borderless mb-0">
                            <tbody>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Type:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-primary">Moveable Asset - Motor Cycle</span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Issue No:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end">ASDAAIYYH07ASASDKK08</td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Issue Date:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end">2026-02-25</td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Model Name:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end">Honda Dream 2026</td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Market Value:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-primary">2,300.00 USD</span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Execute Value:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-primary">1,900.00 USD</span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Loan To Value:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-primary">8.00</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="col-4">
                <div className="card mb-3">
                    <div className="card-body border-bottom py-2">
                        <span className="mb-0 text-muted font-size-12">Internal & External Checkes</span>
                    </div>
                    <div className="card-body py-2">
                        <table className="table table-borderless mb-0">
                            <tbody>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Black-List:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end">N/A</td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">EU Sanctions:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end">N/A</td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">OFAC Sanctions:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end">N/A</td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Risk Level:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-success">Low</span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">CBC Scorce:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-success">AA - 890</span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Calulate Score:</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-end"><span className="text-success">90.00</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="col-12">
                <div className="card mb-3">
                    <div className="card-body border-bottom py-2">
                        <span className="mb-0 text-muted font-size-12">Uploaded Documents</span>
                    </div>
                    <div className="card-body py-2">
                        <a className="me-1 badge badge-soft-primary" href="http://" target="_blank" rel="noopener noreferrer">Customer Image</a>
                        <a className="me-1 badge badge-soft-primary" href="http://" target="_blank" rel="noopener noreferrer">National ID Image</a>
                        <a className="me-1 badge badge-soft-primary" href="http://" target="_blank" rel="noopener noreferrer">Family Book Image</a>
                        <a className="me-1 badge badge-soft-primary" href="http://" target="_blank" rel="noopener noreferrer">Customer with Collateral at Shop</a>
                        <a className="me-1 badge badge-soft-primary" href="http://" target="_blank" rel="noopener noreferrer">Collateral Capture 1</a>
                        <a className="me-1 badge badge-soft-primary" href="http://" target="_blank" rel="noopener noreferrer">Collateral Capture 2</a>
                        <a className="me-1 badge badge-soft-primary" href="http://" target="_blank" rel="noopener noreferrer">Collateral Capture 3</a>
                        <a className="me-1 badge badge-soft-primary" href="http://" target="_blank" rel="noopener noreferrer">Payroll Statements</a>
                    </div>
                </div>
            </div>

        </div>

        <form className="repeater" encType="multipart/form-data">

            <div className="d-flex justify-content-end">
                <input className="btn btn-sm btn-success mb-3 mt-lg-0" data-repeater-create="" type="button" value="Add Consumers" />
            </div>

            <div className="card">
                <div className="card-body border-bottom">

                    <div className="row">

                        <div className="form-group mb-2 col-2">
                            <label className="mb-1 font-size-11">Enquiry Type</label>
                            <input className="form-control" />
                        </div>

                        <div className="form-group mb-2 col-2">
                            <label className="mb-1 font-size-11">Account Type</label>
                            <input className="form-control" />
                        </div>

                        <div className="form-group mb-2 col-4">
                            <label className="mb-1 font-size-11">Enquiry Product</label>
                            <input className="form-control" />
                        </div>

                        <div className="form-group mb-2 col-2">
                            <label className="mb-1 font-size-11">Enquiry Amount</label>
                            <input className="form-control" />
                        </div>

                        <div className="form-group mb-2 col-2">
                            <label className="mb-1 font-size-11">Enquiry Currency</label>
                            <input className="form-control" />
                        </div>

                    </div>

                </div>
            </div>

            <div data-repeater-list="group-a">
                <div className="card" data-repeater-item="">
                    <div className="card-body border-bottom">

                        <div className="d-flex justify-content-end">
                            <button className="btn btn-sm btn-danger mb-3 mt-lg-0" type="button" data-repeater-delete><i className="fas fa-trash"></i></button>
                        </div>

                        <ul className="nav nav-tabs" role="tablist">

                            <li className="nav-item" role="presentation">
                                <a className="font-size-11 py-1 nav-link active" data-bs-toggle="tab" role="tab" aria-selected="true" href="#home">
                                    <span className="d-none d-sm-block">Consumer</span>
                                </a>
                            </li>

                            <li className="nav-item" role="presentation">
                                <a className="font-size-11 py-1 nav-link" role="tab" aria-selected="false" tabIndex={-1} data-bs-toggle="tab" href="#profile">
                                    <span className="d-none d-sm-block">Address</span>
                                </a>
                            </li>

                            <li className="nav-item" role="presentation">
                                <a className="font-size-11 py-1 nav-link" role="tab" aria-selected="false" tabIndex={-1} data-bs-toggle="tab" href="#messages">
                                    <span className="d-none d-sm-block">Occupation</span>
                                </a>
                            </li>
                            
                        </ul>

                        <div className="tab-content pt-3 text-muted">

                            <div className="tab-pane active" id="home" role="tabpanel">

                                <div className="row">

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Applciation Type</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">ID Type</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">ID Number</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">ID Expiry Date</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Gender</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Marital Status</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Nationality</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Birth Date</label>
                                        <input className="form-control" />
                                    </div>

                                </div>

                                <div className="row">

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Birth Country</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Birth Proviince</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Birth District</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Birth Commune</label>
                                        <input className="form-control" />
                                    </div>

                                </div>

                                <div className="row">

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Family Name</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Giving Name</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Family Name KH</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Giving Name KH</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Mobile Phone No</label>
                                        <input className="form-control" />
                                    </div> 
                                
                                </div>

                            </div>

                            <div className="tab-pane" id="profile" role="tabpanel">
                                <div className="row">

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Address type</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Country</label>
                                        <input className="form-control" />
                                    </div>

                                </div>

                                <div className="row">

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Province</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">District</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Commune</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Village</label>
                                        <input className="form-control" />
                                    </div>

                                </div>

                                <div className="row">

                                    <div className="form-group mb-2 col-6">
                                        <label className="mb-1 font-size-11">Street</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-2">
                                        <label className="mb-1 font-size-11">House</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-2">
                                        <label className="mb-1 font-size-11">Postal Code</label>
                                        <input className="form-control" />
                                    </div>

                                </div>
                            </div>

                            <div className="tab-pane" id="messages" role="tabpanel">
                                <div className="row">

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Employment Type</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-2">
                                        <label className="mb-1 font-size-11">Self Employed</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-2">
                                        <label className="mb-1 font-size-11">Length of Service (M)</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-5">
                                        <label className="mb-1 font-size-11">Occupation</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Total Income</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-2">
                                        <label className="mb-1 font-size-11">Currency</label>
                                        <input className="form-control" />
                                    </div>  

                                    <div className="form-group mb-2 col-4">
                                        <label className="mb-1 font-size-11">Employer Name</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Employer Address Type</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Country</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Province</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">District</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Commune</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">Village</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-4">
                                        <label className="mb-1 font-size-11">Street</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-3">
                                        <label className="mb-1 font-size-11">House</label>
                                        <input className="form-control" />
                                    </div>

                                    <div className="form-group mb-2 col-2">
                                        <label className="mb-1 font-size-11">Postal Code</label>
                                        <input className="form-control" />
                                    </div>

                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>

        </form>

    </>;
}
