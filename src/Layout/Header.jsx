
import { useState } from "react";
import companyLogo from '../assets/pepagora-logo.svg';

function Header() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <nav class="navbar navbar-expand-lg bg-white sticky-top">
                <div class="container">
                    <a class="navbar-brand fw-bold fs-2" href="#"><img src={ companyLogo } alt="" width={180} /></a>
                    <div class="collapse navbar-collapse">
                        <ul class="navbar-nav mx-auto">
                            <li class="nav-item"><a class="nav-link" href="#">Home</a></li>
                            <li class="nav-item"><a class="nav-link" href="#">About us <i class="bi bi-chevron-down icon-size"></i></a></li>
                            <li class="nav-item"><a class="nav-link" href="#">Products <i class="bi bi-chevron-down icon-size"></i></a></li>
                            <li class="nav-item"><a class="nav-link active" href="#">Contact</a></li>
                            
                        </ul>
                        <div className="border border-1pt-2"><span className="border border-1 border-light d-flex gap-2 justify-content-center align-items-center rounded mx-2 px-2"><i class="bi bi-globe2"></i> EN <i class="bi bi-chevron-down"></i></span></div>
                        <div className="border border-1 px-3 mx-2 rounded"><i class="bi bi-search mx-2"></i><input type="text" className="border-0 outline-none" placeholder="Search for Products" /></div>
                        <button class="btn btn-dark">Request Quote</button>
                    </div>
                </div>
            </nav>

            <div className={`mobile-header ${open ? "active" : ""}`}>
                <div className="d-flex justify-content-between align-items-center px-3 py-2">
                    <h6 className="m-0">Menu Items</h6>
                    <button onClick={() => setOpen(!open)}>☰</button>
                </div>

                <div className="mobile-menu ">
                    <a href="#" className="text-light text-decoration-none">Home</a>
                    <a href="#" className="text-light text-decoration-none">About us</a>
                    <a href="#" className="text-light text-decoration-none">Products</a>
                    <a href="#" className="text-light text-decoration-none">Contact</a>
                </div>
            </div>
        </>
    );
}

export default Header