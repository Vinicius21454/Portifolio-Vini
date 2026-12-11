import Header from "../Components/Header";
import Conteudo from "../Components/Conteudo";
import { useState } from "react";

function Home() {
  const [Idioma, setIdioma] = useState("en");

  function AlternarIdioma(){
    setIdioma((atual) => (atual === "en" ? "pt" : "en"));
  }
  return (
    <>
      <Header idioma={Idioma} alternarIdioma={AlternarIdioma}/>
      <Conteudo idioma={Idioma}/>
    </>
  );
}

export default Home;
