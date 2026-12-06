import { Stack } from "expo-router";
import { View } from "react-native";
import { SafeAreaView } from "@/components/ui/safe-area-view";
import { ScreenHeader } from "@/components/ui/screen-header";
import { Text } from "@/components/ui/text";

export default function NotFoundScreen() {
	return (
		<SafeAreaView className="flex-1 bg-background" edges={["top"]}>
			<Stack.Screen options={{ headerShown: false }} />
			<ScreenHeader title="Oops!" back={false} />
			<View className="flex-1 items-center justify-center p-6">
				<View className="items-center">
					<Text className="mb-4 text-6xl">🤔</Text>
					<Text className="mb-2 text-center font-bold text-2xl text-foreground">
						Page Not Found
					</Text>
					<Text className="mb-8 max-w-sm text-center text-muted-foreground">
						Sorry, the page you're looking for doesn't exist.
					</Text>
					{/* <Link href="/" asChild> */}
					<Text className="rounded-lg bg-primary/10 px-6 py-3 font-medium text-primary">
						Go to Home
					</Text>
					{/* </Link> */}
				</View>
			</View>
		</SafeAreaView>
	);
}
