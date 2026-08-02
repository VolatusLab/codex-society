import { Areas } from "./components/Areas";
import { Convite } from "./components/Convite";
import { Hero } from "./components/Hero";
import { Lema } from "./components/Lema";
import { Manifesto } from "./components/Manifesto";
import { Nav } from "./components/Nav";
import { Rodape } from "./components/Rodape";

export default function Pagina() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Areas />
        <Convite />
        <Lema />
      </main>
      <Rodape />
    </>
  );
}
