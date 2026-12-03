
export default function PageAcquisitionListing() {
  return <>

    <div className="row">

        <div className="col-lg-12">
            <div className="card">

                <div className="card-body border-bottom">
                    <div className="d-flex align-items-center">
                        <h5 className="mb-0 card-title flex-grow-1">Acquisition Info</h5>
                        <div className="flex-shrink-0 d-flex gap-2">
                            <a className="btn btn-soft-primary" href="/acquisitions/edit">New Acquisition</a>
                            <a className="btn btn-soft-light" href="/acquisitions"><i className="mdi mdi-refresh"></i></a>
                            <a className="font-size-11 btn btn-soft-light" href="#" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" data-bs-toggle="offcanvas" role="button">
                                <i className="mdi mdi-filter-outline align-middle"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="card-body">
                    <table className="table align-middle dt-responsive nowrap w-100 table-check" id="job-list">
                        <thead>
                            <tr>
                                <th scope="col" className="font-size-12 py-2 col-3">Full Name</th>
                                <th scope="col" className="font-size-12 py-2 col-2">Date of Birth</th>
                                <th scope="col" className="font-size-12 py-2 col-3">Document Info</th>
                                <th scope="col" className="font-size-12 py-2 col-3">Contact Info</th>
                                <th scope="col" className="font-size-12 py-2 col-1 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="font-size-12 py-1">Ly Meying លីមីអុីង</td>
                                <td className="font-size-12 py-1">2026-10-27</td>
                                <td className="font-size-12 py-1">National ID: 123456789</td>
                                <td className="font-size-12 py-1">Phone: 123-456-7890</td>
                                <td className="font-size-12 py-1 text-center">
                                    <div className="btn-group">
                                        <a aria-expanded="false" aria-haspopup="true" className="btn-sm btn btn-soft-primary" data-bs-toggle="dropdown" role="button">
                                            <i className="mdi mdi-file-cog-outline"></i>
                                        </a>
                                        <div className="dropdown-menu">
                                            <a className="dropdown-item font-size-11" href="/acquisitions/view">View</a>
                                            <a className="dropdown-item font-size-11" href="/acquisitions/edit">Edit</a>
                                            <a className="dropdown-item font-size-11" href="/loan-requests/edit">Loan Request</a>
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

    <div aria-labelledby="offcanvasRightLabel" className="offcanvas offcanvas-end" id="offcanvasRight" tabIndex={-1}>

        <div className="offcanvas-header">
            <h5 id="offcanvasRightLabel">Filter Records</h5>
            <button aria-label="Close" className="btn-close text-reset" data-bs-dismiss="offcanvas" type="button"></button>
        </div>

        <div className="offcanvas-body">
            <form action="/loan-requests" method="get" className="d-flex flex-column h-100">
            
                <div className="form-group mb-3">
                    <label className="mb-0 font-size-11">Filter By Info</label>
                    <input className="form-control" placeholder="Search for ..." />
                </div>
                <div className="form-group mb-3">
                    <label className="mb-0 font-size-11">Filter Branch</label>
                    <select className="form-select">
                        <option value="">All Branches</option>
                        <option value="E">Enable</option>
                        <option value="D">Disabled</option>
                    </select>
                </div>
                <div className="form-group mb-3">
                    <label className="mb-0 font-size-11">Filter Document Type</label>
                    <select className="form-select">
                        <option value="">All Document Types</option>
                        <option value="E">Enable</option>
                        <option value="D">Disabled</option>
                    </select>
                </div>
                <div className="form-group mb-3">
                    <label className="mb-1 font-size-11">Filter By Info</label>
                    <input className="form-control" placeholder="Search for ..." />
                </div>

                <div className="form-group mt-auto mb-0 pt-3">
                    <label className="mb-1 font-size-11">&nbsp;</label>
                    <button className="btn btn-soft-light w-100" onClick={() => (window as any).filterData?.()} type="submit">
                        <i className="mdi mdi-filter-outline align-middle"></i>Filter
                    </button>
                </div>

            </form>
        </div>

    </div>

  </>;
}
