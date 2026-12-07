import { useCallback, useEffect, useRef, useState } from "react";
import { MediaLightbox } from "@/components/media-lightbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const slides = [
	{
		label:
			"Product shot, ReadrSync on desktop, RSS reader with article images in dark mode",
		mediaSrc: "/screens/desktop-rss-dark.png",
	},
	{
		label:
			"Product shot, bookmark library on desktop with collections, tags and full-text search",
		mediaSrc: "/screens/desktop-bookmarks-dark.png",
	},
	{
		label:
			"Product shot, ReadrSync on Android, saved links and feeds in your pocket",
		mediaSrc: "/screens/mobile-rss-light.png",
	},
];

const INTERVAL = 6000;

export default function Hero() {
	const [index, setIndex] = useState(0);
	const timer = useRef<ReturnType<typeof setInterval> | null>(null);

	const start = useCallback(() => {
		if (timer.current) clearInterval(timer.current);
		timer.current = setInterval(() => {
			setIndex((i) => (i + 1) % slides.length);
		}, INTERVAL);
	}, []);

	useEffect(() => {
		start();
		return () => {
			if (timer.current) clearInterval(timer.current);
		};
	}, [start]);

	const go = useCallback(
		(next: number) => {
			setIndex(((next % slides.length) + slides.length) % slides.length);
			start();
		},
		[start],
	);

	return (
		<section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background px-6 pt-28 pb-16">
			<div className="flex flex-col items-center text-center">
				<h1 className="text-foreground text-hero">
					Your links and feeds, on every device
				</h1>
				<p className="mt-2 text-muted-foreground text-promo">
					Local-first, no account required.
				</p>
				<p className="mt-4 max-w-[620px] text-[15px] text-graphite leading-[22px]">
					Save any page with auto-fetched title, description, and favicon.
					Subscribe to RSS and Atom feeds, including YouTube channels. Read
					offline with full-text search. Your data stays in SQLite on your
					device unless you choose Google Drive sync.
				</p>

				<div className="mt-8 flex w-full max-w-[420px] flex-col items-center gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
					<a href="/web" className="w-full sm:w-auto">
						<Button size="cta">Open the web app</Button>
					</a>
					<a href="#how-it-works" className="w-full sm:w-auto">
						<Button variant="secondary" size="cta">
							See how it works
						</Button>
					</a>
				</div>
			</div>

			<div className="mt-12 w-full max-w-[1100px]">
				<div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-light-ash sm:aspect-[16/9]">
					{slides.map((slide, i) => (
						<div
							key={slide.label}
							aria-hidden={i !== index}
							className={cn(
								"absolute inset-0 transition-tesla",
								i === index ? "opacity-100" : "opacity-0",
							)}
						>
							<MediaLightbox
								label={slide.label}
								src={slide.mediaSrc}
								className="h-full w-full"
							/>
						</div>
					))}
				</div>

				<div className="mt-4 flex items-center justify-center gap-2">
					{slides.map((slide, i) => (
						<Button
							key={slide.label}
							variant="ghost"
							size="icon"
							onClick={() => go(i)}
							aria-label={`Show slide ${i + 1}`}
							aria-current={i === index}
							className={cn(
								"h-1.5 rounded-sm transition-tesla",
								i === index
									? "w-8 bg-foreground"
									: "w-4 bg-pale-silver hover:bg-silver-fog",
							)}
						/>
					))}
				</div>
			</div>
		</section>
	);
}
