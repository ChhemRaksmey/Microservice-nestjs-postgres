
export default function PageAcquisitionRequestListing() {
  return <>
    <div className="row">

        <div className="col-lg-12">
            <div className="card">

                <div className="card-body border-bottom">
                    <div className="d-flex align-items-center">
                        <h5 className="mb-0 card-title flex-grow-1">Loan Request</h5>
                        <div className="flex-shrink-0 d-flex gap-2">
                            <a className="font-size-11 btn btn-soft-primary" href="/loan-requests/edit">New Loan Request</a>
                            <a className="font-size-11 btn btn-soft-light" href="/loan-requests"><i className="mdi mdi-refresh"></i></a>
                        </div>
                    </div>
                </div>

                <div className="card-body border-bottom">
                    <form action="/loan-requests" method="get" className="row g-3 justify-content-center">
                        <div className="col-lg-3">
                            <label className="mb-0 font-size-11">Filter By Info</label>
                            <input className="form-control" placeholder="Search for ..." />
                        </div>
                        <div className="col-lg-3">
                            <label className="mb-0 font-size-11">Filter Branch</label>
                            <select className="form-select">
                                <option value="">All Branches</option>
                                <option value="BRANCH.1">Branch Name 1</option>
                                <option value="BRANCH.2">Branch Name 2</option>
                                <option value="BRANCH.3">Branch Name 3</option>
                            </select>
                        </div>
                        <div className="col-lg-3">
                            <label className="mb-0 font-size-11">Filter Products</label>
                            <select className="form-select">
                                <option value="">All Products</option>
                                <option value="PRODUCT.1">Product Name 1</option>
                                <option value="PRODUCT.2">Product Name 2</option>
                                <option value="PRODUCT.3">Product Name 3</option>
                                <option value="PRODUCT.4">Product Name 4</option>
                                <option value="PRODUCT.5">Product Name 5</option>
                            </select>
                        </div>
                        <div className="col-lg-2">
                            <label className="mb-0 font-size-11">Filter Status</label>
                            <select className="form-select">
                                <option value="">All Statuses</option>
                                <option value="Submitted">Submitted</option>
                                <option value="Reviewing">Reviewing</option>
                                <option value="Reviewed">Reviewed</option>
                                <option value="Approving">Approving</option>
                                <option value="Approved">Approved</option>
                            </select>
                        </div>
                        <div className="col-lg-1">
                            <label className="mb-0 font-size-11">&nbsp;</label>
                            <button className="btn btn-soft-light w-100" onClick={() => (window as any).filterData?.()} type="submit">
                                <i className="mdi mdi-filter-outline align-middle"></i>Filter
                            </button>
                        </div>
                    </form>
                </div>

                <div className="card-body border-bottom">
                    <table className="table align-middle dt-responsive nowrap w-100 table-check" id="job-list">
                        <thead>
                            <tr>
                                <th scope="col" className="pt-2 pb-1 font-size-11 text-center">Date Requested</th>
                                <th scope="col" className="pt-2 pb-1 font-size-11 col-3">Full Name</th>
                                <th scope="col" className="pt-2 pb-1 font-size-11 col-3">Loan Product</th>
                                <th scope="col" className="pt-2 pb-1 font-size-11 text-end">Amount Request</th>
                                <th scope="col" className="pt-2 pb-1 font-size-11 text-center">System Checked</th>
                                <th scope="col" className="pt-2 pb-1 font-size-11 col-1 text-center">Status</th>
                                <th scope="col" className="pt-2 pb-1 font-size-11 col-1 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="pt-2 pb-1 font-size-11 text-center">2026-10-27 13:46</td>
                                <td className="pt-2 pb-1 font-size-11">Ly Meying លីមីអុីង</td>
                                <td className="pt-2 pb-1 font-size-11">Motor Loan Long Term - 48 Months</td>
                                <td className="pt-2 pb-1 font-size-11 text-end">3,000.00$</td>
                                <td className="pt-2 pb-1 font-size-11 text-center">
                                    <span className="py-1 ms-1 badge badge-soft-secondary">CBC</span>
                                    <span className="py-1 ms-1 badge badge-soft-secondary">AML</span>
                                    <span className="py-1 ms-1 badge badge-soft-secondary">Blacklist</span>
                                </td>
                                <td className="pt-2 pb-1 font-size-11 text-center"><span className="py-1 badge badge-soft-primary">Reviewed</span></td>
                                <td className="pt-2 pb-1 font-size-11 text-center">
                                    <div className="btn-group">
                                        <a aria-expanded="false" aria-haspopup="true" className="" data-bs-toggle="dropdown" role="button">
                                            <i className="font-size-12 mdi mdi-file-cog-outline"></i>
                                        </a>
                                        <div className="dropdown-menu">
                                            <a className="dropdown-item font-size-11" href="/loan-requests/view">View Request</a>
                                            <a className="dropdown-item font-size-11" href="/loan-requests/edit">Process Request</a>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

            </div>
        </div>

    </div>
  </>;
}
