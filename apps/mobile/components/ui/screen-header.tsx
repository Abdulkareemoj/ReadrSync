import { useRouter } from "expo-router";
import { ArrowLeft, Search, X } from "lucide-react-native";
import type { ReactNode } from "react";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

/**
 * The geometry every screen header shares: a fixed-height row so the title and
 * its underline sit at the same place whether or not the screen has action
 * buttons (a 42dp button would otherwise make the row 18dp taller). Screens
 * with a custom header (the detail pages) spread this onto their own row
 * instead of restating it.
 */
export const SCREEN_HEADER_ROW =
	"h-14 flex-row items-center border-border border-b px-4";

/**
 * The one mobile header pattern: a compact border-bottom row — back chevron
 * when the screen is pushed, title left, at most one action right. Rendered
 * as a direct child of the screen's SafeAreaView (never inside a ScrollView,
 * or it picks up the scroll container's padding and drifts down the screen).
 *
 * Pass `search` to get the expand-in-place search input: the search button
 * swaps the title for a text input and calls back on every keystroke.
 */
export function ScreenHeader({
	title,
	back = true,
	right,
	search,
}: {
	title?: string;
	back?: boolean;
	right?: ReactNode;
	search?: { value: string; onChange: (q: string) => void };
}) {
	const router = useRouter();
	const [editing, setEditing] = useState(false);

	return (
		<View className={cn(SCREEN_HEADER_ROW, "gap-2")}>
			{back && (
				<Pressable
					onPress={() => router.back()}
					className="rounded-xl border border-border bg-card p-2.5 active:opacity-80"
					hitSlop={8}
				>
					<Icon as={ArrowLeft} size={20} className="text-foreground" />
				</Pressable>
			)}
			{search && editing ? (
				<Input
					value={search.value}
					onChangeText={search.onChange}
					placeholder={`Search ${title ?? ""}...`.trim()}
					autoFocus
					className="h-9 flex-1"
				/>
			) : (
				title && (
					<Text
						className="font-semibold text-foreground text-lg"
						numberOfLines={1}
					>
						{title}
					</Text>
				)
			)}
			<View className="flex-1" />
			{search && (
				<Pressable
					onPress={() => {
						if (editing) search.onChange("");
						setEditing((prev) => !prev);
					}}
					className="rounded-xl border border-border bg-card p-2.5 active:opacity-80"
					hitSlop={8}
				>
					{editing ? (
						<Icon as={X} size={20} className="text-foreground" />
					) : (
						<Icon as={Search} size={20} className="text-muted-foreground" />
					)}
				</Pressable>
			)}
			{right}
		</View>
	);
}
