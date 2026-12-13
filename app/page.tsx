import Link from "next/link";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     
      <Link href="/registroGamer">Re</Link>
      <Link href="/challenges/qr-component-main/index.html">QR</Link>
      <Link href="/challenges/fylo-dark-theme-landing-page-master/index.html">Pag oscuro</Link>
      <Link href="/challenges/clipboard-landing-page-master/index.html">Pagina de portapapeles</Link>
      <Link href="/velocidadEscritura">velocidad</Link>
      <Link href="/appTiempo">Aplicacion de Tiempo</Link>
      <Link href="/acortadorURL">Acortamiendo de URL</Link>
      <Link href="/rock-paper-scissors-master">Piedra papel o tijera</Link>
    </div>
  );
}
