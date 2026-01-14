

function Contact() {
    return (
        <>
            <section className="py-5">
                <div className="container">
                    <div className="row g-5">

                        {/* LEFT */}
                        <div className="col-md-6">
                            <h3>Get in touch</h3>
                            <p>Drop us a line and we’ll get back to you soon.</p>

                            <h6 className="mt-4">Address</h6>
                            <p>
                                Company Name <br />
                                2nd Floor, 13 Old No.246, 13th Cross Rd, <br />
                                Wilson Garden, Bengaluru <br />
                                Karnataka 560027, India
                            </p>

                            <h6>Phone</h6>
                            <p>
                                +91 *********
                                <button className="btn btn-sm btn-outline-secondary ms-2">
                                   <i class="bi bi-lock"></i> View Number
                                </button>
                            </p>

                            <div className="mt-3">
                                <button className="btn btn-light me-2 fw-bold"><i class="bi bi-telephone mx-2"></i> Call Us</button>
                                <button className="btn btn-light me-2 fw-bold"><i class="bi bi-chat-left-dots mx-2"></i> Send Message</button>
                                <button className="btn btn-light fw-bold"><i class="bi bi-envelope mx-2"></i> Send Email</button>
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className="col-md-6">
                            <div className="contact-form-card">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <input className="form-control" placeholder="Your name*" />
                                    </div>
                                    <div className="col-md-6">
                                        <input className="form-control" placeholder="Email*" />
                                    </div>
                                    <div className="col-md-6">
                                        <input className="form-control" placeholder="Phone" />
                                    </div>
                                    <div className="col-md-6">
                                        <input className="form-control" placeholder="Company" />
                                    </div>
                                    <div className="col-12">
                                        <input className="form-control" placeholder="Location" />
                                    </div>
                                    <div className="col-12">
                                        <textarea className="form-control" rows="4" placeholder="Description"></textarea>
                                    </div>
                                    <div className="col-12 text-end">
                                        <div className="d-flex justify-content-between">
                                            <p className="text-muted text-justify para-2" >By clicking on "Submit" buttonyou accept the Privacy Policy and Processing of personal data</p>
                                            <button className="btn btn-dark">Submit →</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default Contact