import { createPageMetadata } from "@/lib/metadata";
import DepthEditor from "./DepthEditor";

export const metadata = createPageMetadata({
 title: "Text Behind Image Maker – Depth Studio",
 description: "Create layered typography with your own photos and transparent foregrounds. Edit text and export PNG images.",
 path: "/text-behind-image",
});

export default function Page() {
 return <main className="site-container py-10"><h1 className="text-3xl font-bold">Text Behind Image Maker</h1><p className="mt-2 mb-6">Create layered typography with Depth Studio.</p><DepthEditor /></main>;
}
