import "./footer.css"

export default function Footer() {
    return (<>
        <footer className="footer">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6 text-center text-md-start mb-3 mb-md-0 textFooter">
                        <p className="mb-0">© 2025 Mercado digital. Todos os direitos reservados.</p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <div className="social-icons">
                            <a href="https://www.facebook.com/?locale=pt_BR" aria-label="Facebook">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="https://x.com/?lang=pt" aria-label="X">
                                <i className="bi bi-twitter-x"></i>
                            </a>
                            <a href="https://www.instagram.com/" aria-label="Instagram">
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="https://www.linkedin.com/feed/" aria-label="LinkedIn">
                                <i className="bi bi-linkedin"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>


    </>)
}