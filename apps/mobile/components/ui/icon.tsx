import type { LucideIcon, LucideProps } from "lucide-react-native";
import { withUniwind } from "uniwind";
import { cn } from "@/lib/utils";

type IconProps = LucideProps & {
	as: LucideIcon;
};

function IconImpl({ as: IconComponent, ...props }: IconProps) {
	return <IconComponent {...props} />;
}

const StyledIcon = withUniwind(IconImpl, {
	// Props of the underlying SVG rather than of `style`: the SVG only reads
	// its colour and size from its own props.
	size: {
		fromClassName: "className",
		styleProperty: "width",
	},
	color: {
		fromClassName: "className",
		styleProperty: "color",
	},
	// Everything else the class string carries (margins, opacity, positioning).
	style: {
		fromClassName: "className",
	},
});

/**
 * A wrapper component for Lucide icons with Uniwind `className` support via `withUniwind`.
 *
 * This component allows you to render any Lucide icon while applying utility classes
 * using `uniwind`. It avoids the need to wrap or configure each icon individually.
 *
 * @component
 * @example
 * ```tsx
 * import { ArrowRight } from 'lucide-react-native';
 * import { Icon } from '@/registry/components/ui/icon';
 *
 * <Icon as={ArrowRight} className="text-red-500 size-4" />
 * ```
 *
 * @param {LucideIcon} as - The Lucide icon component to render.
 * @param {string} className - Utility classes to style the icon using Uniwind.
 * @param {number} size - Icon size (overrides the size class).
 * @param {...LucideProps} ...props - Additional Lucide icon props passed to the "as" icon.
 */
function Icon({
	as: IconComponent,
	className,
	size,
	style,
	...props
}: IconProps) {
	return (
		<StyledIcon
			as={IconComponent}
			className={cn("size-5 text-foreground", className)}
			size={size}
			// The class string is mapped to `style` as well, so pin the size there
			// too when one is given: an explicit `size` always wins.
			style={
				size === undefined ? style : [{ width: size, height: size }, style]
			}
			{...props}
		/>
	);
}

export { Icon };
