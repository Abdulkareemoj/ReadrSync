import { createFileRoute } from "@tanstack/react-router";
import { FAQSection } from "@/components/faq-section";
import { FeaturesSection } from "@/components/features";
import Hero from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { PromoBand } from "@/components/promo-band";

export const Route = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: "ReadrSync, your links and feeds on every device" },
			{
				name: "description",
				content:
					"Save links, follow RSS and Atom feeds, and read offline with full-text search. Local-first, no account required. Optional Google Drive sync. Free during beta.",
			},
			{
				property: "og:title",
				content: "ReadrSync, your links and feeds on every device",
			},
			{
				property: "og:description",
				content:
					"Save links, follow RSS and Atom feeds, and read offline. Local-first, no account required. Optional Google Drive sync. Free during beta.",
			},
			{ property: "og:type", content: "website" },
			{ name: "twitter:card", content: "summary_large_image" },
		],
	}),
	component: App,
});

function App() {
	return (
		<main>
			<Hero />
			<HowItWorks />
			<FeaturesSection />
			<PromoBand />
			<FAQSection />
		</main>
	);
}
