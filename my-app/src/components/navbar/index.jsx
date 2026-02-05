import "./navbar.css"
import Link from "next/link";

export default function Navbar() {
    return (<>
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm fixed-top">
            <div className="container">
                <a className="navbar-brand logo" href="/">
                    <i className="bi bi-cart"></i>
                    Mercado Digital
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav1"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarNav1">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link active" href="/">
                                Inicio
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/produtos">
                                Produtos
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>

    </>)
}
