"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "./produto.css";

export default function ProdutoDetail() {
    const { id } = useParams();
    const router = useRouter();
    const [produto, setProduto] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        fetch(`https://dummyjson.com/products/${id}`)
            .then(response => response.json())
            .then(data => {
                setProduto(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Erro ao buscar produto:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="text-center mt-5"><h3>Carregando detalhes...</h3></div>;
    if (!produto) return <div className="text-center mt-5"><h3>Produto não encontrado.</h3></div>;

    return (
        <div className="mt-4 container py-5">
            <button onClick={() => router.back()} className="mt-5 btn-voltar mb-4">
                <i className="fa fa-arrow-left"></i> Voltar para a loja
            </button>

            <div className="row g-5 bg-white shadow-sm rounded-4 overflow-hidden p-4">
                <div className="col-md-6">
                    <div className="main-image-container">
                        <img 
                            src={produto.images[0]} 
                            className="img-fluid main-product-img" 
                            alt={produto.title} 
                        />
                    </div>
                    <div className="d-flex gap-2 mt-3">
                        {produto.images.slice(0, 4).map((img, index) => (
                            <img key={index} src={img} className="img-thumbnail thumb-small" alt="thumbnail" />
                        ))}
                    </div>
                </div>

                <div className="col-md-6 d-flex flex-column justify-content-center">
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item text-capitalize text-purple">{produto.category}</li>
                            <li className="breadcrumb-item active">{produto.brand}</li>
                        </ol>
                    </nav>

                    <h1 className="display-5 fw-bold text-dark mb-2">{produto.title}</h1>
                    
                    <div className="d-flex align-items-center mb-3">
                        <div className="text-warning me-2">
                            <i className="fa fa-star"></i>
                            <i className="fa fa-star"></i>
                            <i className="fa fa-star"></i>
                            <i className="fa fa-star"></i>
                            <i className="fa fa-star-half-o"></i>
                        </div>
                        <span className="text-muted small">({produto.rating} de avaliação)</span>
                    </div>

                    <p className="lead text-secondary mb-4">
                        {produto.description}
                    </p>

                    <div className="price-section mb-4">
                        <span className="detail-price">${produto.price}</span>
                        <p className="text-muted small mt-1">Em até 12x de ${(produto.price / 12).toFixed(2)} no cartão</p>
                    </div>

                    <div className="stock-info mb-4">
                        <span className={produto.stock > 0 ? "badge bg-success-soft" : "badge bg-danger-soft"}>
                            {produto.stock > 0 ? `Estoque disponível: ${produto.stock} unidades` : "Esgotado"}
                        </span>
                    </div>

                    <div className="d-grid gap-2">
                        <button className="btn-buy-detail">
                            <i className="fa fa-shopping-cart me-2"></i> ADICIONAR AO CARRINHO
                        </button>
                        <button className="btn-wishlist-detail">
                            <i className="fa fa-heart-o me-2"></i> SALVAR NOS FAVORITOS
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}