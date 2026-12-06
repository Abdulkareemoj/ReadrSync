import Row from "./Row";

export default function AboutSection() {
	return (
		<section>
			<div>
				<Row label="Version">
					<span className="text-muted-foreground text-sm">1.0.0</span>
				</Row>
				<Row label="Build" last>
					<span className="text-muted-foreground text-sm">2024.04.12</span>
				</Row>
			</div>
		</section>
	);
}
