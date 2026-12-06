import { Label } from "@/components/ui/label";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

type Props = {
	id: string;
	value: string;
	label: string;
	icon: React.ElementType;
};

export default function ThemeOption({ id, value, label, icon: Icon }: Props) {
	const isDark = value === "dark";

	return (
		<div className="relative flex w-full flex-col gap-3 rounded-xl border border-input p-3 shadow-xs outline-none transition-colors has-data-checked:border-foreground has-data-checked:ring-1 has-data-checked:ring-foreground hover:border-foreground/40">
			<Label htmlFor={id} className="cursor-pointer">
				<div
					className={cn(
						"relative h-16 w-full overflow-hidden rounded-lg",
						value === "system"
							? "bg-gradient-to-br from-[oklch(0.92_0.01_260)] to-[oklch(0.18_0.02_260)]"
							: isDark
								? "bg-[oklch(0.16_0.015_260)]"
								: "bg-[oklch(0.94_0.005_260)]",
					)}
				>
					<div
						className={cn(
							"absolute top-2.5 left-2.5 h-1.5 w-7 rounded-full",
							isDark || value === "system" ? "bg-white/20" : "bg-black/15",
						)}
					/>
					<div className="absolute top-5.5 left-2.5 flex flex-col gap-1">
						<div
							className={cn(
								"h-1 w-10 rounded-full",
								isDark || value === "system" ? "bg-white/15" : "bg-black/10",
							)}
						/>
						<div
							className={cn(
								"h-1 w-7 rounded-full",
								isDark || value === "system" ? "bg-white/15" : "bg-black/10",
							)}
						/>
					</div>
				</div>
			</Label>
			<div className="flex items-center justify-between gap-2">
				<Label htmlFor={id} className="cursor-pointer gap-1.5 text-xs">
					<Icon className="size-3.5 text-muted-foreground" />
					{label}
				</Label>
				<RadioGroupItem
					value={value}
					id={id}
					aria-label={`${label} theme`}
					className="size-4"
				/>
			</div>
		</div>
	);
}
