import { Button } from "./ui/button";

// No real testimonials yet — placeholder data removed until we have real user feedback.
const testimonials: {
	name: string;
	username: string;
	body: string;
	img: string;
}[] = [];

function TestimonialCard({
	img,
	name,
	username,
	body,
}: {
	img: string;
	name: string;
	username: string;
	body: string;
}) {
	return (
		<div className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-card p-6">
			<div className="text-foreground/85 text-sm leading-relaxed">{body}</div>

			<div className="mt-5 flex items-center gap-2">
				<img
					src={img || "/placeholder.svg"}
					alt={name}
					height="40"
					width="40"
					className="h-10 w-10 rounded-full"
				/>
				<div className="flex flex-col">
					<div className="font-medium text-foreground text-sm leading-5 tracking-tight">
						{name}
					</div>
					<div className="text-ink-secondary text-xs leading-5 tracking-tight">
						{username}
					</div>
				</div>
			</div>
		</div>
	);
}

export function TestimonialsSection() {
	return (
		<section id="testimonials" className="relative overflow-hidden py-24">
			<div className="mx-auto max-w-7xl px-6">
				<div className="mx-auto max-w-[540px] text-center">
					<span className="mb-3 block font-mono text-[10px] text-ink-tertiary uppercase tracking-[0.12em]">
						Testimonials
					</span>
					<h2 className="font-display font-semibold text-3xl text-foreground tracking-tight sm:text-4xl">
						What our users say
					</h2>
					<p className="mt-3 text-ink-secondary text-sm">
						From bookmark organization to RSS reading, our users love how
						ReadrSync simplifies their digital life.
					</p>
				</div>

				<div className="my-16 flex max-h-[738px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
					{testimonials.map((testimonial) => (
						<TestimonialCard key={testimonial.username} {...testimonial} />
					))}
				</div>

				{testimonials.length > 0 && (
					<div className="flex justify-center">
						<Button variant="secondary" size="lg">
							<svg
								className="h-4 w-4 text-ink-secondary"
								fill="currentColor"
								viewBox="0 0 24 24"
								aria-label="X logo"
							>
								<path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
							</svg>
							Share your experience
						</Button>
					</div>
				)}
			</div>
		</section>
	);
}
