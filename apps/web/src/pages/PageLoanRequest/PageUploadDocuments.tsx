import { useState } from 'react';
import { useDropzone } from 'react-dropzone';

export default function PageAcquisitionRequestUploadDocuments() {
    const [files, setFiles] = useState<File[]>([]);
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop: (acceptedFiles) => {
            setFiles((currentFiles) => [...currentFiles, ...acceptedFiles]);
        },
    });

    return <>

        <div className="card">

            <div className="card-body py-3 border-bottom">
                <div className="d-flex align-items-center">
                    <h5 className="mb-0 card-title flex-grow-1">Loan Request</h5>
                    <div className="flex-shrink-0 d-flex gap-2">
                        <a className="font-size-11 btn btn-soft-danger" href="/loan-requests">Cancel</a>
                        <a className="font-size-11 btn btn-soft-danger" href="/loan-requests">Delete</a>
                        <a className="font-size-11 btn btn-soft-primary" href="/loan-requests/check-cbc">Submit</a>
                        <a className="font-size-11 btn btn-soft-light" href="/loan-requests">Back</a>
                    </div>
                </div>
            </div>

            <div className="card-body pt-0">
                <div className="position-relative m-4 pb-2">
                    <div className="progress" style={{ height:"2px" }}>
                        <div aria-valuemax={100} aria-valuemin={0} className="progress-bar" role="progressbar" style={{ width: "25%" }}></div>
                    </div>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-primary top-0 start-0">1</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-25">2</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-50">3</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-75">4</button>
                    <button style={{ width: "2rem", height: "2rem" }} type="button" className="position-absolute translate-middle btn btn-sm rounded-pill btn-secondary top-0 start-100">5</button>
                </div>
                <div className="position-relative mx-4">
                    <span className="font-size-9 translate-middle position-absolute top-0 start-0 text-primary">Loan Request</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-25">Document Upload</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-50">Check CBC</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-75">Reviewing</span>
                    <span className="font-size-9 translate-middle position-absolute top-0 start-100">Completed</span>
                </div>
            </div>

        </div>

        <div className="row">
            <div className="col-12">
                <div className="card">
                    <div className="card-body">

                        <h4 className="card-title">Upload Documents</h4>
                        <p className="card-title-desc">Drag and drop files here, or click to browse.</p>
                        
                        <div>
                            <div
                                {...getRootProps({
                                    className: `border border-2 rounded p-4 text-center ${isDragActive ? 'border-primary bg-light' : 'border-secondary'}`,
                                })}
                                style={{ cursor: 'pointer' }}
                            >
                                <input {...getInputProps()} />
                                <div className="mb-3">
                                    <i className="display-4 text-muted bx bxs-cloud-upload"></i>
                                </div>
                                <h4>{isDragActive ? 'Drop files here' : 'Click or drag files here to select.'}</h4>
                            </div>
                            {files.length > 0 && (
                                <ul className="list-unstyled mt-3 mb-0">
                                    {files.map((file, index) => (
                                        <li className="border rounded p-2 mb-2 d-flex align-items-center justify-content-between" key={`${file.name}-${file.lastModified}-${index}`}>
                                            <div>
                                                <div className="fw-medium">{file.name}</div>
                                                <small className="text-muted">
                                                    {file.size < 1024 * 1024
                                                        ? `${(file.size / 1024).toFixed(1)} KB`
                                                        : `${(file.size / (1024 * 1024)).toFixed(1)} MB`}
                                                </small>
                                            </div>
                                            <button
                                                aria-label={`Remove ${file.name}`}
                                                className="btn btn-sm btn-danger"
                                                onClick={() => setFiles((currentFiles) => currentFiles.filter((_, fileIndex) => fileIndex !== index))}
                                                type="button"
                                            >
                                                Remove
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="text-center mt-4 text-muted">
                            Files are selected in the browser only; server upload is not configured.
                        </div>

                    </div>
                </div>
            </div>
        </div>

    </>;
}
