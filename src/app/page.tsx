import { HomeExperience } from "@/components/sections/home-experience";
import { JsonLd } from "@/components/ui/json-ld";
import { home } from "@/content/pages";
import { founderNodes, graph, organizationNode, pageNode, websiteNode } from "@/lib/seo";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/", home.seo);

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(organizationNode, ...founderNodes, websiteNode, pageNode("WebPage", "/", home.seo.title))} />

      <HomeExperience />
    </>
  );
}
