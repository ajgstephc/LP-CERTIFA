import { readFileSync } from "node:fs";
import path from "node:path";
import MobileMenu from "@/components/MobileMenu";

// Le contenu de la landing page est généré à partir de la maquette Certifa
// et lu une seule fois, au moment du build (page entièrement statique).
const landingHtml = readFileSync(
  path.join(process.cwd(), "content", "landing.html"),
  "utf8"
);

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: landingHtml }} />
      <MobileMenu />
    </>
  );
}
