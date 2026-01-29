"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function ProdutoDetail() {
    const { id } = useParams()
    const [produto, setProduto] = useState([])

    useEffect(() => {
        if (!id) return;

        fetch(`https://dummyjson.com/products/${id}`)
            .then(response => response.json())
            .then(data => {
                setProduto(data)
            })
            .catch(err => console.error("Erro ao buscar produto:", err))
    }, [id])


    return (
        <div className="container mt-5">
            <div className="card text-center">
                <div className="card-header">
                    <h1 className="card-title">{produto.title}</h1>
                </div>
                <div className="card-body">
                    {produto.images && produto.images.length > 0 ? (
                        <img 
                            style={{ width: "500px", height: "auto", objectFit: "contain" }} 
                            src={produto.images[0]} 
                            className="img-fluid rounded" 
                            alt={produto.title} 
                        />
                    ) : (
                        <img 
                            src={produto.thumbnail} 
                            className="img-fluid" 
                            alt={produto.title} 
                        />
                    )}
                    
                    <div className="mt-3">
                        <p className="card-text">{produto.description}</p>
                        <h3 className="text-success">${produto.price}</h3>
                    </div>
                </div>
                <div className="card-footer text-body-secondary">
                    Categoria: {produto.category} | Estoque: {produto.stock}
                </div>
            </div>
        </div>
    )
}