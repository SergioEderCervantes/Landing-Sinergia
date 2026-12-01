import PaginaServicio, { metadataServicio } from "../sections/servicio/PaginaServicio";

export const metadata = metadataServicio("branding");

export default function Page() {
  return <PaginaServicio id="branding" />;
}
