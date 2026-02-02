import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Hero from "@/components/hero";
import Sobre from "@/components/sobre";
import Contato from "@/components/contato";

export default async function Home() {

  const data = await (await fetch("https://dummyjson.com/products")).json()
  const produtos = data.products
  console.log(produtos)

  return (
    <>

      <Hero/>

      <Sobre/>
      
      <Contato/>

    </>
  );
}

