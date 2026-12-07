import { Monitor, Moon, Sun } from "lucide-react";
import { useId } from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FONT_SIZES, THEMES } from "./constants";
import ThemeOption from "./ThemeOption";

type Props = {
	theme: string;
	readerFontSize: string;
	onThemeChange: (value: string) => void;
	onFontSizeChange: (value: string) => void;
};

export default function AppearanceSection({
	theme,
	readerFontSize,
	onThemeChange,
	onFontSizeChange,
}: Props) {
	const id = useId();
	const themeIcons = { Sun, Moon, Monitor } as const;

	return (
		<section>
			<div className="flex flex-col gap-8">
				<fieldset>
					<legend className="mb-3 font-medium text-sm">Theme</legend>
					<RadioGroup
						value={theme}
						onValueChange={onThemeChange}
						className="grid grid-cols-3 gap-3"
					>
						{THEMES.map((t) => (
							<ThemeOption
								key={t.value}
								id={`${id}-theme-${t.value}`}
								value={t.value}
								label={t.label}
								icon={themeIcons[t.icon as keyof typeof themeIcons]}
							/>
						))}
					</RadioGroup>
				</fieldset>

				<fieldset>
					<legend className="mb-3 font-medium text-sm">
						Reading font size
					</legend>
					<RadioGroup
						value={readerFontSize}
						onValueChange={onFontSizeChange}
						className="grid w-full max-w-md grid-cols-3 gap-3"
					>
						{FONT_SIZES.map((fs) => {
							const optionId = `${id}-font-${fs.value}`;
							return (
								<div
									key={fs.value}
									className="relative flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-xl border border-input p-4 shadow-xs outline-none transition-colors hover:border-foreground/40 has-data-checked:border-foreground has-data-checked:ring-1 has-data-checked:ring-foreground"
								>
									<span
										className="font-medium text-foreground leading-none"
										style={{ fontSize: fs.px }}
									>
										{fs.sample}
									</span>
									<Label
										htmlFor={optionId}
										className="cursor-pointer justify-center font-normal text-muted-foreground text-xs after:absolute after:inset-0"
									>
										{fs.label}
									</Label>
									<RadioGroupItem
										value={fs.value}
										id={optionId}
										aria-label={`${fs.label} font size`}
										className="sr-only"
									/>
								</div>
							);
						})}
					</RadioGroup>
				</fieldset>
			</div>
		</section>
	);
}
