import "../globals.css";
import RootDocument from "@/components/RootDocument";
import { pageMetadata, viewport } from "@/lib/seo";

export const metadata = pageMetadata("en");
export { viewport };

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
