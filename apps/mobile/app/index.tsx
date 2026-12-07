import { router } from "expo-router";
import { BookMarked } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { appInit } from "@/lib/mobile-init";

export default function Index() {
	const [initialized, setInitialized] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let mounted = true;

		async function init() {
			try {
				await appInit();
				if (mounted) {
					setInitialized(true);
					router.replace("/(tabs)");
				}
			} catch (e) {
				if (mounted) setError(e as Error);
			}
		}

		init();

		return () => {
			mounted = false;
		};
	}, []);

	if (error) {
		return (
			<View
				className="flex-1 items-center justify-center bg-background"
				style={{ flex: 1 }}
			>
				<Text className="text-red-500">Error initializing application:</Text>
				<Text className="text-foreground">{error.message}</Text>
			</View>
		);
	}

	if (!initialized) {
		return (
			<View
				className="flex-1 items-center justify-center bg-background"
				style={{ flex: 1 }}
			>
				<View className="flex flex-col items-center justify-center gap-4">
					<View className="h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
						<BookMarked size={48} className="text-primary" />
					</View>
					<Text className="font-bold text-2xl text-foreground">ReadrSync</Text>
					<Text className="text-muted-foreground text-sm">
						Loading your bookmarks and feeds…
					</Text>
				</View>
			</View>
		);
	}

	return null;
}
