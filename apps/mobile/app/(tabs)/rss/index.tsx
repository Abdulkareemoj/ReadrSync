import BottomSheet from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import { BookMarked, Check, Filter, Rss, Search, X } from "lucide-react-native";
import React, {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { FlatList, Pressable, RefreshControl, View } from "react-native";
import { useUniwind } from "uniwind";
import { AddFeedModal } from "@/components/rss/add-feed-modal";
import { RssArticleCardMobile } from "@/components/rss/rss-article-card-mobile";
import { BottomSheetView } from "@/components/ui/bottom-sheet-view";
import { Icon } from "@/components/ui/icon";
import { SafeAreaView } from "@/components/ui/safe-area-view";
import { ScreenHeader } from "@/components/ui/screen-header";
import { Text } from "@/components/ui/text";
import { useFeeds } from "@/hooks/use-feeds";
import { THEME } from "@/lib/theme";

export default function RssScreen() {
	const router = useRouter();
	const bottomSheetRef = useRef<BottomSheet>(null);
	const snapPoints = useMemo(() => ["55%", "78%"], []);
	// Sheet chrome takes plain colours (a "hsl(var(--x))" string is not parseable here)
	const { theme } = useUniwind();
	const colors = theme === "dark" ? THEME.dark : THEME.light;
	const {
		feeds,
		articles,
		addFeed,
		toggleArticleRead,
		toggleArticleLike,
		toggleArticleSave,
		refreshFeed,
	} = useFeeds();

	const [sortBy, setSortBy] = useState<
		"Latest" | "Oldest" | "Unread" | "Liked" | "Source"
	>("Latest");
	const [showBottomSheet, setShowBottomSheet] = useState(false);
	const [showAddFeedModal, setShowAddFeedModal] = useState(false);
	const [refreshing, setRefreshing] = useState(false);

	const handleSheetChanges = useCallback((index: number) => {
		if (index === -1) {
			setShowBottomSheet(false);
		}
	}, []);

	const onRefresh = useCallback(async () => {
		setRefreshing(true);
		try {
			// Refresh all feeds individually to handle failures gracefully
			const refreshPromises = feeds.map(async (feed) => {
				try {
					await refreshFeed(feed.id);
				} catch (error) {
					console.error(
						`Failed to refresh feed ${feed.title || feed.id}:`,
						error,
					);
					// Continue with other feeds even if this one fails
				}
			});
			await Promise.all(refreshPromises);
		} catch (error) {
			console.error("Failed to refresh feeds:", error);
		} finally {
			setRefreshing(false);
		}
	}, [feeds, refreshFeed]);

	useEffect(() => {
		if (showBottomSheet) {
			requestAnimationFrame(() => {
				bottomSheetRef.current?.snapToIndex(0);
			});
		} else {
			bottomSheetRef.current?.close();
		}
	}, [showBottomSheet]);

	// Sort articles based on selected option
	const sortedArticles = useMemo(() => {
		const sorted = [...articles];

		switch (sortBy) {
			case "Latest":
				return sorted.sort(
					(a, b) =>
						new Date(b.pubDate || 0).getTime() -
						new Date(a.pubDate || 0).getTime(),
				);
			case "Oldest":
				return sorted.sort(
					(a, b) =>
						new Date(a.pubDate || 0).getTime() -
						new Date(b.pubDate || 0).getTime(),
				);
			case "Unread":
				return sorted.sort((a, b) => {
					// Unread articles first, then by date
					if (a.read !== b.read) {
						return a.read ? 1 : -1;
					}
					return (
						new Date(b.pubDate || 0).getTime() -
						new Date(a.pubDate || 0).getTime()
					);
				});
			case "Liked":
				return sorted.sort((a, b) => {
					// Liked articles first, then by date
					if (a.liked !== b.liked) {
						return b.liked ? 1 : -1;
					}
					return (
						new Date(b.pubDate || 0).getTime() -
						new Date(a.pubDate || 0).getTime()
					);
				});
			case "Source":
				return sorted.sort((a, b) => {
					const feedA = feeds.find((f) => f.id === a.feedId);
					const feedB = feeds.find((f) => f.id === b.feedId);
					const titleA = feedA?.title || "Unknown Feed";
					const titleB = feedB?.title || "Unknown Feed";

					// Sort by feed title first, then by date
					if (titleA !== titleB) {
						return titleA.localeCompare(titleB);
					}
					return (
						new Date(b.pubDate || 0).getTime() -
						new Date(a.pubDate || 0).getTime()
					);
				});
			default:
				return sorted;
		}
	}, [articles, sortBy, feeds]);

	const getFeedTitle = (feedId: string) => {
		return feeds.find((f) => f.id === feedId)?.title || "Unknown Feed";
	};

	const handleArticlePress = useCallback(
		(articleId: string) => {
			router.push(`/rss/${articleId}`);
		},
		[router],
	);

	return (
		<SafeAreaView className="flex-1 bg-background" edges={["top"]}>
			<ScreenHeader
				title="RSS"
				back={false}
				right={
					<Pressable
						onPress={() => router.push("/search")}
						className="rounded-xl border border-border bg-card p-2.5 active:opacity-80"
						hitSlop={8}
					>
						<Icon as={Search} size={20} className="text-muted-foreground" />
					</Pressable>
				}
			/>
			<View className="flex-row items-center justify-between px-4 pb-3">
				<Text className="font-medium text-foreground">
					{sortedArticles.length} articles
				</Text>
				<View className="flex-row items-center gap-2">
					<Pressable
						onPress={() => router.push("/rss/sources")}
						className="flex-row items-center gap-2 rounded-xl bg-secondary px-3 py-2 active:opacity-80"
					>
						<Icon
							as={BookMarked}
							size={16}
							className="text-secondary-foreground"
						/>
						<Text className="font-medium text-secondary-foreground text-sm">
							Sources
						</Text>
					</Pressable>
					<Pressable
						onPress={() => setShowBottomSheet(true)}
						className="flex-row items-center gap-2 rounded-xl bg-secondary px-3 py-2 active:opacity-80"
					>
						<Icon as={Filter} size={16} className="text-secondary-foreground" />
						<Text className="font-medium text-secondary-foreground text-sm">
							{sortBy}
						</Text>
					</Pressable>
				</View>
			</View>
			{sortedArticles.length > 0 ? (
				<FlatList
					data={sortedArticles}
					renderItem={({ item }) => (
						<RssArticleCardMobile
							article={item}
							feedTitle={getFeedTitle(item.feedId)}
							onToggleRead={toggleArticleRead}
							onToggleLike={toggleArticleLike}
							onToggleSave={toggleArticleSave}
							onPress={() => handleArticlePress(item.id)}
						/>
					)}
					keyExtractor={(item) => item.id}
					contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
					showsVerticalScrollIndicator={false}
					refreshControl={
						<RefreshControl
							refreshing={refreshing}
							onRefresh={onRefresh}
							tintColor="#6b7280"
						/>
					}
				/>
			) : (
				<View className="flex-1 items-center justify-center p-8">
					<Icon as={Rss} size={48} className="mb-4 text-muted-foreground" />
					<Text className="mb-2 font-semibold text-lg text-muted-foreground">
						No Articles Found
					</Text>
					<Text className="text-center text-muted-foreground text-sm">
						Subscribe to an RSS feed to start reading articles.
					</Text>
					<View className="p-4">
						<Pressable
							onPress={() => setShowAddFeedModal(true)}
							className="rounded-xl bg-primary px-4 py-3 active:opacity-70"
						>
							<Text className="text-center font-medium text-primary-foreground">
								Add Feed
							</Text>
						</Pressable>
					</View>
				</View>
			)}

			<BottomSheet
				ref={bottomSheetRef}
				index={-1}
				snapPoints={snapPoints}
				enablePanDownToClose
				onChange={handleSheetChanges}
				backgroundStyle={{ backgroundColor: colors.background }}
				handleIndicatorStyle={{
					backgroundColor: colors.mutedForeground,
				}}
			>
				<BottomSheetView className="flex-1 px-5 pb-6">
					<View className="mb-5 flex-row items-center justify-between">
						<Text className="font-semibold text-foreground text-xl">
							RSS Controls
						</Text>
						<Pressable
							onPress={() => setShowBottomSheet(false)}
							className="rounded-full bg-accent p-2 active:opacity-80"
						>
							<Icon as={X} size={20} className="text-muted-foreground" />
						</Pressable>
					</View>

					<View className="mb-6 gap-2">
						<Text className="mb-1 font-medium text-foreground">
							Sort Articles
						</Text>
						{(
							[
								{ key: "Latest", label: "Newest First" },
								{ key: "Oldest", label: "Oldest First" },
								{ key: "Unread", label: "Unread First" },
								{ key: "Liked", label: "Liked First" },
								{ key: "Source", label: "By Source" },
							] as const
						).map((option) => (
							<Pressable
								key={option.key}
								onPress={() => {
									setSortBy(option.key);
									setShowBottomSheet(false);
								}}
								className={`flex-row items-center justify-between rounded-xl border px-4 py-3 active:opacity-80 ${
									sortBy === option.key
										? "border-primary/30 bg-primary/10"
										: "border-border bg-muted/40"
								}`}
							>
								<Text className="font-medium text-foreground">
									{option.label}
								</Text>
								{sortBy === option.key ? (
									<Icon as={Check} size={18} className="text-primary" />
								) : null}
							</Pressable>
						))}
					</View>

					<View>
						<Text className="mb-3 font-medium text-foreground">
							Add New Feed
						</Text>
						<Pressable
							onPress={() => {
								setShowBottomSheet(false);
								setShowAddFeedModal(true);
							}}
							className="rounded-xl bg-primary px-4 py-3 active:opacity-70"
						>
							<Text className="text-center font-medium text-primary-foreground">
								Add Feed
							</Text>
						</Pressable>
					</View>
				</BottomSheetView>
			</BottomSheet>

			<AddFeedModal
				open={showAddFeedModal}
				onOpenChange={setShowAddFeedModal}
				onAddFeed={(data) => {
					console.log("[RssPage] Adding feed:", data);
					addFeed({
						feedUrl: data.feedUrl,
						title: data.title || "New Feed",
					});
				}}
			/>
		</SafeAreaView>
	);
}
