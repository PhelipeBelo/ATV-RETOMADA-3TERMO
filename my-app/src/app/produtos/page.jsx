"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "./produtos.css"; 
import "swiper/css";
import "swiper/css/navigation";

export default function Home() {
  const [allProducts, setAllProducts] = useState([]);
  const [categorias, setCategorias] = useState({});
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=194");
        const data = await res.json();
        if (data?.products) {
          setAllProducts(data.products);
          agruparProdutos(data.products);
        }
      } catch (error) { console.error(error); } 
      finally { setLoading(false); }
    }
    fetchData();
  }, []);

  useEffect(() => {
    const filtered = allProducts.filter((p) => {
      const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = selectedCategory === "all" || p.category === selectedCategory;
      return matchSearch && matchCategory;
    });
    agruparProdutos(filtered);
  }, [searchTerm, selectedCategory, allProducts]);

  const agruparProdutos = (lista) => {
    const agrupado = lista.reduce((acc, produto) => {
      const cat = produto.category;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(produto);
      return acc;
    }, {});
    setCategorias(agrupado);
  };

  const listaDeCategoriasUnicas = [...new Set(allProducts.map(p => p.category))];

  if (loading) return <div className="text-center mt-5"><h3>Carregando Loja...</h3></div>;

  return (
    <div className="mt-3 container-fluid py-5 bg-light min-vh-100">
      
      <div className="container mb-4">
        <div className="banner-frame">
          <img src="/imagens/banner.png" alt="Banner" className="img-fluid w-100" />
        </div>
      </div>

      {/* SEÇÃO DE FILTROS BONITONA */}
      <div className="container mb-5">
        <div className="filter-section">
          <div className="search-container">
            <input 
              type="text" 
              placeholder="O que você está procurando hoje?" 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="category-filter-container">
            <span className="filter-label">Filtrar por:</span>
            <button 
              className={`category-pill ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              Tudo
            </button>
            {listaDeCategoriasUnicas.map(cat => (
              <button 
                key={cat} 
                className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {Object.keys(categorias).length > 0 ? (
        Object.keys(categorias).map((categoria) => (
          <div key={categoria} className="mb-5 container">
            <h2 className="text-capitalize border-bottom pb-3 mb-4 fw-bold text-secondary">
              {categoria.replace('-', ' ')}
            </h2>
            
            <Swiper
              spaceBetween={25}
              slidesPerView={1}
              navigation={true}
              modules={[Navigation]}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1440: { slidesPerView: 4 },
              }}
            >
              {categorias[categoria].map((produto) => (
                <SwiperSlide key={produto.id} className="py-3">
                  <div className="card-product-custom">
                    <div className="image-container">
                      <div className="wishlist-container">
                        <span className="wishlist"><i className="fa fa-heart-o"></i></span>
                      </div>
                      <img src={produto.images[0]} className="thumbnail-image" alt={produto.title} />
                    </div>
                    <div className="card-body-content">
                      <h5 className="dress-name">{produto.title}</h5>
                      <div className="d-flex align-items-center mb-2">
                        <i className="fa fa-star text-warning"></i>
                        <span className="ms-2 fw-bold text-muted" style={{ fontSize: '12px' }}>{produto.rating}</span>
                      </div>
                      <div className="price-container">
                        <span className="product-price">${produto.price}</span>
                      </div>
                    </div>
                    <Link href={`/produtos/${produto.id}`} className="btn-buy-now">COMPRAR AGORA</Link>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ))
      ) : (
        <div className="container text-center py-5">
          <h3 className="text-muted">Ops! Não encontramos nada com esse nome. 🔍</h3>
        </div>
      )}
    </div>
  );
}