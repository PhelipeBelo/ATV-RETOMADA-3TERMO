import "./footer.css"

export default function Footer() {
    return (<>
        <footer className="footer">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                        <p className="mb-0">© 2024 Your Company Name. All rights reserved.</p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <div className="social-icons">
                            <a href="#" aria-label="Facebook">
                                <i class="bi bi-facebook"></i>
                            </a>
                            <a href="#" aria-label="X">
                                <i class="bi bi-twitter-x"></i>
                            </a>
                            <a href="#" aria-label="Instagram">
                                <i class="bi bi-instagram"></i>
                            </a>
                            <a href="#" aria-label="LinkedIn">
                                <i class="bi bi-linkedin"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>


    </>)
}