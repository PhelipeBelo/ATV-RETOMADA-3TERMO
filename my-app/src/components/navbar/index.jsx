import Link from "next/link";

export default function Navbar() {
    return (<>
            {/* Image and text */}
            <nav className="navbar navbar-light bg-light">
                <Link className="navbar-brand" href="/">
                    <img
                        src="/imagens/icon.png"
                        width={30}
                        height={30}
                        className="d-inline-block align-top"
                        alt=""
                    />
                    Bootstrap
                </Link>
            </nav>
        </>)
}
