import { Input } from "@/components/ui/input";

export default function YouTubeSection() {
	return (
		<section>
			<div className="rounded-xl border border-border p-4">
				<Input type="password" disabled placeholder="AIzaSy..." />
				<p className="mt-2 text-muted-foreground text-xs">
					Not yet implemented. The app resolves YouTube handles automatically
					without an API key.
				</p>
			</div>
		</section>
	);
}
