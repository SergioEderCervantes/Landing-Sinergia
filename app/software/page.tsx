import PaginaServicio, { metadataServicio } from "../sections/servicio/PaginaServicio";

export const metadata = metadataServicio("software");

export default function Page() {
  return <PaginaServicio id="software" />;
}
