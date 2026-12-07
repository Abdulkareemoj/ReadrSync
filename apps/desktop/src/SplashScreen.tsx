import { BookMarked } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../../web/src/lib/utils";

export function SplashScreen({ onReady }: { onReady: () => void }) {
	const [progress, setProgress] = useState(0);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let cancelled = false;
		let timer: ReturnType<typeof setTimeout> | null = null;

		async function init() {
			try {
				// Dynamic import to avoid loading heavy deps until splash is visible
				const { initializeTauriAgents } = await import("./db");
				const { initializeReaderStore } = await import("@packages/store");
				const { wireWebFetchArticleContent } = await import(
					"../../web/src/lib/article-content"
				);

				if (cancelled) return;
				setProgress(25);

				const agents = await initializeTauriAgents();
				if (cancelled) return;
				setProgress(50);

				const store = initializeReaderStore(agents);
				wireWebFetchArticleContent(store);
				if (cancelled) return;
				setProgress(75);

				await store.getState().loadInitialData();
				if (cancelled) return;
				setProgress(100);

				// Small delay so user sees 100% briefly
				timer = setTimeout(() => {
					if (!cancelled) onReady();
				}, 300);
			} catch (e) {
				if (!cancelled) setError(e as Error);
			}
		}

		init();

		return () => {
			cancelled = true;
			if (timer) clearTimeout(timer);
		};
	}, [onReady]);

	return (
		<div className="flex h-screen w-screen flex-col items-center justify-center bg-background">
			<div className="flex flex-col items-center gap-6">
				<div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
					<BookMarked className="h-10 w-10 text-primary" />
				</div>
				<div className="flex flex-col items-center gap-2">
					<h1 className="font-bold text-2xl text-foreground">ReadrSync</h1>
					<p className="text-muted-foreground text-sm">
						Loading your bookmarks and feeds…
					</p>
				</div>
				<div className="h-1 w-48 overflow-hidden rounded-full bg-muted">
					<div
						className={cn(
							"h-full rounded-full bg-primary transition-all duration-300",
							progress === 100 ? "bg-green-500" : "",
						)}
						style={{ width: `${progress}%` }}
					/>
				</div>
				{error && (
					<p className="max-w-xs text-center text-destructive text-sm">
						{error.message}
					</p>
				)}
			</div>
		</div>
	);
}
