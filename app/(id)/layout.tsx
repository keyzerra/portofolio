import "../globals.css";
import RootDocument from "@/components/RootDocument";
import { pageMetadata, viewport } from "@/lib/seo";

export const metadata = pageMetadata("id");
export { viewport };

export default function IdLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="id">{children}</RootDocument>;
}
