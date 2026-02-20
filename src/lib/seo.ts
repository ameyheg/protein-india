import type { Metadata } from "next";

interface SEOProps {
    title?: string;
    description?: string;
    image?: string;
    noIndex?: boolean;
}

export function constructMetadata({
    title = "ProteinForIndia | The Indian Protein Awareness Movement",
    description = "Creating mass awareness about the protein deficiency crisis in India and empowering every Indian to eat sufficient protein daily.",
    image = "/og-image.jpg",
    noIndex = false,
}: SEOProps = {}): Metadata {
    return {
        title,
        description,
        openGraph: {
            title,
            description,
            images: [
                {
                    url: image,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
            creator: "@proteinforindia",
        },
        icons: "/favicon.ico",
        metadataBase: new URL("https://proteinforindia.com"), // Placeholder URL
        ...(noIndex && {
            robots: {
                index: false,
                follow: false,
            },
        }),
    };
}
