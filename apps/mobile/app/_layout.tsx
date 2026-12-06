import "@/global.css";

import { PortalHost } from "@rn-primitives/portal";
import { Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import type React from "react";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useUniwind } from "uniwind";
import { appInit, getInitStatus } from "@/lib/mobile-init";
import { NAV_THEME } from "@/lib/theme";

export function ErrorBoundary({
	error,
	retry,
}: {
	error: Error;
	retry: () => Promise<void>;
}) {
	useEffect(() => {
		console.error("[Mobile route error]", error);
	}, [error]);

	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				gap: 12,
				padding: 24,
				backgroundColor: "#fff",
			}}
		>
			<Text style={{ fontSize: 20, fontWeight: "700", color: "#111" }}>
				This screen failed to load
			</Text>
			<Text selectable style={{ color: "#333" }}>
				{error.stack ?? error.message}
			</Text>
			<Pressable
				onPress={retry}
				style={{
					alignSelf: "flex-start",
					borderRadius: 8,
					backgroundColor: "#222",
					paddingHorizontal: 16,
					paddingVertical: 10,
				}}
			>
				<Text style={{ color: "#fff", fontWeight: "600" }}>Try again</Text>
			</Pressable>
		</View>
	);
}

// Custom component to provide initialized store via context
function StoreProvider({ children }: { children: React.ReactNode }) {
	const [isInitialized, setIsInitialized] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	// Simple initialization without complex patterns
	useEffect(() => {
		let mounted = true;

		async function init() {
			try {
				await appInit();
				if (mounted) setIsInitialized(true);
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
			<View className="flex-1 items-center justify-center bg-background">
				<Text className="text-red-500">Error initializing application:</Text>
				<Text className="text-foreground">{error.message}</Text>
			</View>
		);
	}

	if (!isInitialized) {
		return (
			<View className="flex-1 items-center justify-center bg-background">
				<Text className="text-foreground">Loading application data...</Text>
			</View>
		);
	}

	// Initialization is complete, render children
	return <>{children}</>;
}

export default function RootLayout() {
	const { theme } = useUniwind();

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<ThemeProvider value={NAV_THEME[(theme as "light" | "dark") ?? "light"]}>
				<StatusBar style={theme === "dark" ? "light" : "dark"} />
				<StoreProvider>
					<Stack>
						<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
						<Stack.Screen name="search" options={{ headerShown: false }} />
					</Stack>
					<PortalHost />
					<PortalHost name="modal-host" />
				</StoreProvider>
			</ThemeProvider>
		</GestureHandlerRootView>
	);
}
