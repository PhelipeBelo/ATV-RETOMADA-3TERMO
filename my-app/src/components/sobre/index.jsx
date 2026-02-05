import "./sobre.css"

export default function Sobre() {
    return (<>
        <section className="py-5 mt-5" id="sobre">
        <div className="container .sobreFundo">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <img
                src="/imagens/carrinho.jpg"
                className="img-fluid rounded shadow"
                alt="About Us"
              />
            </div>
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4 sobretitulo mt-5">Nosso Mercado Digital</h2>
              <p className="lead text-muted mb-4 sobretexto">
                Somos apaixonados por curadoria de produtos, trazendo desde eletrônicos de ponta até cosméticos exclusivos diretamente para a sua casa.
              </p>
              <p className="mb-4 sobretexto ">
                Desde 2020, conectamos as melhores marcas do mundo aos nossos clientes com logística ágil e garantia de qualidade em cada item do nosso catálogo.
              </p>
              <div className="row text-center">
                <div className="col-4">
                  <h4 className="fw-bold  sobredetalhe">100+</h4>
                  <small className="text-muted sobretexto">Produtos</small>
                </div>
                <div className="col-4">
                  <h4 className="fw-bold  sobredetalhe">5k+</h4>
                  <small className="text-muted sobretexto">Clientes Felizes</small>
                </div>
                <div className="col-4">
                  <h4 className="fw-bold  sobredetalhe">24/7</h4>
                  <small className="text-muted sobretexto">Suporte</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


    </>)
}