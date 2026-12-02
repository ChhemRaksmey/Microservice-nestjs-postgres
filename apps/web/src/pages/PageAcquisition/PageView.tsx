
export default function PageAcquisitionView() {
    return <>
        <div className="card">

            <div className="card-body border-bottom">
                <div className="d-flex align-items-center">
                    <h5 className="mb-0 card-title flex-grow-1">Acquisition Info</h5>
                    <div className="flex-shrink-0 d-flex gap-2">
                        <a className="btn btn-soft-light" href="/acquisitions">Cancel</a>
                    </div>
                </div>
            </div>

            <div className="card-body py-1">
                
                <ul className="nav nav-tabs nav-tabs-custom" role="tablist">
                    <li className="nav-item" role="presentation">
                        <a className="nav-link active" data-bs-toggle="tab" href="#tabMaster" role="tab" aria-selected="true">
                            <span className="d-none d-sm-block">Master</span>
                        </a>
                    </li>
                    <li className="nav-item" role="presentation">
                        <a className="nav-link" data-bs-toggle="tab" href="#tabAuditLogs" role="tab" aria-selected="false" tabIndex={-1}>
                            <span className="d-none d-sm-block">Audit Logs</span>
                        </a>
                    </li>
                </ul>

                <div className="tab-content p-3 text-muted">
                    
                    <div className="tab-pane active" id="tabMaster" role="tabpanel">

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

                            <div className="form-group mb-2 col-6">
                                <label className="mb-1 font-size-11">Current Address</label>
                                <input className="form-control" disabled />
                            </div>

                            <div className="form-group mb-2 col-6">
                                <label className="mb-1 font-size-11">Current Address (Other)</label>
                                <input className="form-control" disabled />
                            </div>

                            <div className="form-group mb-2 col-6">
                                <label className="mb-1 font-size-11">Address of Birth</label>
                                <input className="form-control" disabled />
                            </div>

                            <div className="form-group mb-2 col-6">
                                <label className="mb-1 font-size-11">Address of Birth (Other)</label>
                                <input className="form-control" disabled />
                            </div>

                        </div>

                    </div>

                    <div className="tab-pane" id="tabAuditLogs" role="tabpanel"></div>

                </div>

            </div>

        </div>
    </>;
}
