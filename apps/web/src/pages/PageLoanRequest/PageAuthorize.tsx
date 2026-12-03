
export default function PageLoanRequestAuthorize() {
    return <>

        <div className="card mb-3">

            <div className="card-body py-3 border-bottom">
                <div className="d-flex align-items-center">
                    <h5 className="mb-0 card-title flex-grow-1">Loan Request</h5>
                    <div className="flex-shrink-0 d-flex gap-2">
                        <a className="font-size-11 btn btn-soft-warning" href="/loan-requests/review">Return</a>
                        <a className="font-size-11 btn btn-soft-danger" href="/loan-danger">Cancel</a>
                        <a className="font-size-11 btn btn-soft-danger" href="/loan-danger">Reject</a>
                        <a className="font-size-11 btn btn-soft-primary" href="/loan-requests/view">Approve</a>
                        <a className="font-size-11 btn btn-soft-light" href="/loan-requests">Back</a>
                    </div>
                </div>
            </div>

            <div className="card-body pt-0">
                <div className="position-relative m-4 pb-2">
                    <div className="progress" style={{ height:"2px" }}>
                        <div aria-valuemax={100} aria-valuemin={0} className="progress-bar" role="progressbar" style={{ width: "100%" }}></div>
                    </div>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-0">1</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-25">2</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-50">3</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-75">4</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-100">5</button>
                </div>
                <div className="position-relative mx-4">
                    <span className="font-size-9 translate-middle position-absolute top-0 start-0 text-primary">Loan Request</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-25 text-primary">Document Upload</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-50 text-primary">Check CBC</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-75 text-primary">Reviewing</span>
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

            <div className="col-12">
                <div className="card mb-3">
                    <div className="card-body border-bottom py-2">
                        <span className="mb-0 text-muted font-size-12">CBC Enquiry Summaries (<a href="http://" target="_blank" rel="noopener noreferrer">PCam033-26001000001</a>)</span>
                    </div>
                    <div className="card-body py-2">
                        <table className="table table-borderless">
                            <thead>
                                <tr>
                                    <th className="pt-0 pb-1 font-size-11">Full Name</th>
                                    <th className="pt-0 pb-1 font-size-11 text-center">Birth Date</th>
                                    <th className="pt-0 pb-1 font-size-11 text-center">Nationality</th>
                                    <th className="pt-0 pb-1 font-size-11">Current Address</th>
                                    <th className="pt-0 pb-1 font-size-11">Occupation</th>
                                    <th className="pt-0 pb-1 font-size-11 text-center">Total Income</th>
                                    <th className="pt-0 pb-1 font-size-11 text-center">CBC Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Ly Meying លីមីអីង <i className="mdi mdi-gender-female text-primary"></i></td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center">2002 Feb 26</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center">Cambodia</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Sangkat Nirouth, Phnom Penh</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Backend Software Developer</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center">100.00 $</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center"><span className="text-success">AA - 750</span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Ly Meying លីមីអីង <i className="mdi mdi-gender-male text-danger"></i></td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center">2002 Feb 26</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center">Cambodia</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Sangkat Nirouth, Phnom Penh</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Backend Software Developer</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center">100.00 $</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center"><span className="text-success">AA - 750</span></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Ly Meying លីមីអីង <i className="mdi mdi-gender-female text-primary"></i></td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center">2002 Feb 26</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center">Cambodia</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Sangkat Nirouth, Phnom Penh</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Backend Software Developer</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center">100.00 $</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11 text-center"><span className="text-success">AA - 750</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="col-7">
                <div className="card mb-3">
                    <div className="card-body border-bottom py-2">
                        <span className="mb-0 text-muted font-size-12">Process Activities Logs</span>
                    </div>
                    <div className="card-body py-2">
                        <table className="table table-borderless">
                            <thead>
                                <tr>
                                    <th className="pt-0 pb-1 font-size-11">Action Date</th>
                                    <th className="pt-0 pb-1 font-size-11">Action Name</th>
                                    <th className="pt-0 pb-1 font-size-11">User Name</th>
                                    <th className="pt-0 pb-1 font-size-11">Remark</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="pt-0 pb-1 text-primary font-size-11">2026 Dec 03 16:57</td>
                                    <td className="pt-0 pb-1 text-primary font-size-11">Reviewd</td>
                                    <td className="pt-0 pb-1 text-primary font-size-11">Chhem Raksmey</td>
                                    <td className="pt-0 pb-1 text-primary font-size-11"></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">2026 Dec 03 16:57</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Check CBC</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Chhem Raksmey</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11"></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">2026 Dec 03 16:57</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Upload Documents</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Chhem Raksmey</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11"></td>
                                </tr>
                                <tr>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">2026 Dec 03 16:57</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Submit Request</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Chhem Raksmey</td>
                                    <td className="pt-0 pb-1 text-secondary font-size-11">Customer Want to get motor today</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="col-5">
                <div className="card mb-3">
                    <div className="card-body border-bottom py-2">
                        <span className="mb-0 text-muted font-size-12">Submit Remark</span>
                    </div>
                    <div className="card-body py-2">
                        <textarea className="form-control" id="textarea" maxLength={225} placeholder="leaves your message or remark before submit action or return back to someone" rows={4}></textarea>
                    </div>
                </div>
            </div>

        </div>
        
    </>;
}
