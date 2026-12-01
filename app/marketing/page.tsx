import PaginaServicio, { metadataServicio } from "../sections/servicio/PaginaServicio";

export const metadata = metadataServicio("marketing");

export default function Page() {
  return <PaginaServicio id="marketing" />;
}
