import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Hero from "@/components/hero";
import Sobre from "@/components/sobre";
import Contato from "@/components/contato";

export default function Home() {

  return (
    <>

      <Hero/>

      <Sobre/>
      
      <Contato/>

    </>
  );
}

