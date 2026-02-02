import "./hero.css"

export default function Hero() {
    
    const backgroundStyle = {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/imagens/banner.jpg')`
    }

    return (<>
        <header className="hero-section d-flex align-items-center" style={backgroundStyle}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8 text-center text-white">
                        
                        <h1 className="display-3 fw-bold mb-3">
                            Inovação Digital
                        </h1>
                        <p className="lead mb-5">
                            Encontre os melhores produtos digitais para transformar o seu dia a dia com tecnologia de ponta.
                        </p>

                        <div className="d-flex flex-column flex-md-row justify-content-center gap-3">
                            <a href="/produtos" className="btn btn-primary btn-lg px-4 py-2 fw-bold">
                                Ver Produtos
                            </a>
                            <a href="#sobre" className="btn btn-outline-light btn-lg px-4 py-2">
                                Sobre Nós
                            </a>
                            <a href="#contato" className="btn btn-outline-light btn-lg px-4 py-2">
                                Contato
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    </>)
}