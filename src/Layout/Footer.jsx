
import companyLogo from '../assets/pepagora-logo.svg';
function Footer() {
    return (
        <>
            <section className="cta">
                <div className="container d-flex justify-content-between align-items-center flex-wrap">
                    <div>
                        <h3>Ready to Optimize Your Operations?</h3>
                        <p>Get the latest insights on conveyor technology and product updates.</p>
                    </div>
                    <button className="btn btn-light">Request a Quote</button>
                </div>
            </section>


            <footer className="footer">
                <div className="container-fluid">
                    <div className="row">

                        <div className="col-md-3 d-flex justify-content-around">

                            <div className="d-flex flex-column justify-content-center flex-wrap" id="foot-sec">
                                <img src={ companyLogo } alt="" width={180} className='pb-2' />
                                <p className="para w-100" >Leading manufacturer and exporter of modular belts,sla and conveyor components. Serving industries worldwide innovative material handling solutions.</p>
                                <div className="d-flex flex-column">
                                    <p className="fw-bold">Spectra Plast Pvt. Ltd.</p>
                                    <div className="d-flex flex-row gap-3">
                                        <i class="bi bi-geo-alt"></i>
                                        <p className="para-1 w-50">No. 1A, Buddha 4th Street, Ramakrishnapuram, Ganapathy, Coimbatore - 641006, India</p>
                                    </div>
                                    <div className="d-flex flex-row gap-3">
                                        <i class="bi bi-telephone"></i>
                                        <p className="para d-flex flex-row gap-1">+91 ***** ****0 <span className="view-now d-flex"><i class="bi bi-lock"></i> View Number</span></p>
                                    </div>
                                    <div className="d-flex flex-row gap-3">
                                        <i class="bi bi-envelope"></i>
                                        <p className="para">Email@company.com</p>
                                    </div>
                                    <div className="d-flex flex-row gap-2">
                                        <p>Share</p>
                                        <div className="d-flex gap-2">
                                            <i class="bi bi-facebook"></i>
                                            <i class="bi bi-linkedin"></i>
                                            <i class="bi bi-youtube"></i>
                                            <i class="bi bi-instagram"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="d-flex gap-2">
                                    <button className="button-now d-flex gap-2 align-items-center"><i class="bi bi-chat-left-dots"></i> <span className="pb-1">Send Message</span></button>
                                    <button className="button-now d-flex gap-2 align-items-center"><i class="bi bi-envelope"></i> <span className="pb-1">Send Email</span></button>
                                </div>
                            </div>


                        </div>

                        {/* <div className="col-md-9 d-flex justify-content-center gap-5 flex-wrap">

                             <div className="">
                                <h6>Company</h6>
                                <div className="d-flex flex-column flex-wrap">
                                    <a href="#">About Us</a>
                                    <a href="#">Infrastructure</a>
                                    <a href="#">Quality Assurance</a>
                                    <a href="#">Team</a>
                                    <a href="#">Contact us</a>
                                </div>
                            </div>

                            <div className="">
                                <h6>Products</h6>

                                <div className="d-flex flex-column flex-wrap">
                                    <div className="">
                                        <p>Group 2</p>
                                        <a href="#">Mini Vertical Band Sealing Machine </a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                    </div>
                                    <div className="">
                                        <p>Group 3</p>
                                        <a href="#">Mini Vertical Band Sealing Machine </a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <div className="d-flex flex-column flex-wrap">
                                    <div className="">
                                        <p>Group 1</p>
                                        <a href="#">Mini Vertical Band Sealing Machine </a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                    </div>

                                    <div className="mt-2">
                                        <p>Group 3</p>
                                        <a href="#">Mini Vertical Band Sealing Machine </a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">

                                <div className="d-flex flex-column flex-wrap">
                                    <div className="">
                                        <p>Group 1</p>
                                        <a href="#">Mini Vertical Band Sealing Machine </a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                    </div>
                                    <div className="">
                                        <p>Group 1</p>
                                        <a href="#">Mini Vertical Band Sealing Machine </a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                    </div>

                                    <div className="">
                                        <p>Group 3</p>
                                        <a href="#">Mini Vertical Band Sealing Machine </a>
                                        <a href="#">Horizontal Band Sealer - Stainless</a>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                        <div class="col-md-9">
                            <div class="row footer-groups">


                                <div class="col-md-3 footer-group">
                                    <h6>Company</h6>
                                    <a href="#">About Us</a>
                                    <a href="#">Infrastructure</a>
                                    <a href="#">Quality Assurance</a>
                                    <a href="#">Team</a>
                                    <a href="#">Contact us</a>
                                </div>


                                <div class="col-md-3 footer-group">
                                    <h6>Products</h6>

                                    <p class="group-title">Group 2</p>
                                    <a href="#">Mini Vertical Band Sealing Machine</a>
                                    <a href="#">Horizontal Band Sealer - Stainless</a>

                                    <p class="group-title mt-3">Group 3</p>
                                    <a href="#">Mini Vertical Band Sealing Machine</a>
                                    <a href="#">Horizontal Band Sealer - Stainless</a>
                                </div>


                                <div class="col-md-3 footer-group">
                                    <p class="group-title">Group 1</p>
                                    <a href="#">Mini Vertical Band Sealing Machine</a>
                                    <a href="#">Horizontal Band Sealer - Stainless</a>
                                    <a href="#">Horizontal Band Sealer - Stainless</a>

                                    <p class="group-title mt-3">Group 3</p>
                                    <a href="#">Mini Vertical Band Sealing Machine</a>
                                    <a href="#">Horizontal Band Sealer - Stainless</a>
                                </div>

                                <div class="col-md-3 footer-group">
                                    <p class="group-title">Group 1</p>
                                    <a href="#">Mini Vertical Band Sealing Machine</a>
                                    <a href="#">Horizontal Band Sealer - Stainless</a>
                                    <a href="#">Horizontal Band Sealer - Stainless</a>

                                    <p class="group-title mt-3">Group 3</p>
                                    <a href="#">Mini Vertical Band Sealing Machine</a>
                                    <a href="#">Horizontal Band Sealer - Stainless</a>
                                </div>

                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom text-center">
                        <div className="d-flex justify-content-between" id="foot-top">
                            <div className="d-flex w-100 align-items-center" id="foot-bottom">
                                © 2025 Spectra Plast. All Rights Reserved <span className="border border-1 border-light d-flex gap-2 justify-content-center align-items-center rounded mx-2 px-2"><i class="bi bi-globe2"></i> EN <i class="bi bi-chevron-down"></i></span>
                            </div>
                            <div className="w-100" id="copyrights">
                                © 2025 by Business Name. All Rights Reserved Privacy Policy| Terms of Use.
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer