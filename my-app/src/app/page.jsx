import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default async function Home() {

  const data = await (await fetch("https://dummyjson.com/products")).json()
  const produtos = data.products
  console.log(produtos)

  return (
    <>
      <div className="d-flex gap-5 flex-wrap align-items-center justify-content-center">
        {produtos.map((produto, index) => {
          return (
            <div
              key={produto.id}
              className="card rounded-pill text-center overflow-hidden border-0 shadow m-5"
              style={{ maxWidth: "18rem" }}
            >
              <img
                src={produto.images[0]}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body bg-dark text-white">
                <h5 className="card-title fw-bold">{produto.title}</h5>
                <Link href={`/produtos/${produto.id}`} className="btn btn-light px-3 rounded-pill">
                  Buy Now
                </Link>
                <p className="mt-3">{produto.price}</p>
              </div>
            </div>
          )
        })}
      </div>
    </>
  );
}

