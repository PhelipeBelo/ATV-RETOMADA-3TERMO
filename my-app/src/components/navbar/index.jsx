export default function Navbar() {
    return (<>
            {/* Image and text */}
            <nav className="navbar navbar-light bg-light">
                <a className="navbar-brand" href="#">
                    <img
                        src="/imagens/icon.png"
                        width={30}
                        height={30}
                        className="d-inline-block align-top"
                        alt=""
                    />
                    Bootstrap
                </a>
            </nav>
        </>)
}
