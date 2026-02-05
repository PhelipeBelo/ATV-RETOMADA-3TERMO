import "./contato.css"

export default function Contato() {
    return (<>
        <section id="contato" className="py-5">
            <div className="container px-4 px-lg-5">
                <div className="row gx-4 gx-lg-5 justify-content-center">
                    <div className="col-lg-8 col-xl-6 text-center">
                        <h2 className="mt-0">Fale com a gente!</h2>
                        <hr className="divider" />
                        <p className="text-muted mb-5">
                            Esta com algum problema? Envie-nos uma mensagem e responderemos o mais rápido possível!
                        </p>
                    </div>
                </div>
                <div className="row gx-4 gx-lg-5 justify-content-center mb-5">
                    <div className="col-lg-6">
                        <form>
                            <div className="form-floating mb-3">
                                <input
                                    className="form-control"
                                    id="name"
                                    type="text"
                                    placeholder="Enter your name..."
                                    required=""
                                />
                                <label htmlFor="name">Nome completo</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input
                                    className="form-control"
                                    id="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    required=""
                                />
                                <label htmlFor="email">Email</label>
                            </div>
                            <div className="form-floating mb-3">
                                <textarea
                                    className="form-control"
                                    id="message"
                                    type="text"
                                    placeholder="Enter your message here..."
                                    style={{ height: "10rem" }}
                                    required=""
                                    defaultValue={""}
                                />
                                <label htmlFor="message">Descreva seu problema</label>
                            </div>
                            <div className="d-grid">
                                <button className="btn bntMeu btn-xl" type="submit">
                                    Enviar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>

    </>)
}