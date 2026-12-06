import type { Feed } from "@packages/store";
import * as Haptics from "expo-haptics";
import {
	ChevronRight,
	Edit3,
	Plus,
	RefreshCw,
	Rss,
	Trash2,
} from "lucide-react-native";
import React, { useCallback, useMemo, useState } from "react";
import {
	ActivityIndicator,
	Alert,
	FlatList,
	Pressable,
	View,
} from "react-native";
import { useUniwind } from "uniwind";
import { AddFeedModal } from "@/components/rss/add-feed-modal";
import { EditFeedModal } from "@/components/rss/edit-feed-modal";
import { Icon } from "@/components/ui/icon";
import { SafeAreaView } from "@/components/ui/safe-area-view";
import { ScreenHeader } from "@/components/ui/screen-header";
import { Text } from "@/components/ui/text";
import { useFeeds } from "@/hooks/use-feeds";
import { THEME } from "@/lib/theme";

export default function SourcesScreen() {
	const { feeds, articles, addFeed, removeFeed, refreshFeed, updateFeed } =
		useFeeds();
	const { theme } = useUniwind();
	const colors = theme === "dark" ? THEME.dark : THEME.light;

	const [addModalOpen, setAddModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);
	const [selectedFeed, setSelectedFeed] = useState<Feed | null>(null);
	const [refreshingIds, setRefreshingIds] = useState<Set<string>>(new Set());

	// Unread count per feed
	const unreadByFeed = useMemo(() => {
		const map = new Map<string, number>();
		for (const a of articles) {
			if (!a.read) map.set(a.feedId, (map.get(a.feedId) ?? 0) + 1);
		}
		return map;
	}, [articles]);

	const articleCountByFeed = useMemo(() => {
		const map = new Map<string, number>();
		for (const a of articles) {
			map.set(a.feedId, (map.get(a.feedId) ?? 0) + 1);
		}
		return map;
	}, [articles]);

	const openEditModal = useCallback((feed: Feed) => {
		setSelectedFeed(feed);
		setEditModalOpen(true);
	}, []);

	const handleRefresh = useCallback(
		async (feedId: string) => {
			Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
			setRefreshingIds((s) => new Set(s).add(feedId));
			try {
				await refreshFeed(feedId);
			} catch (e) {
				console.error("Refresh failed:", e);
			} finally {
				setRefreshingIds((s) => {
					const next = new Set(s);
					next.delete(feedId);
					return next;
				});
			}
		},
		[refreshFeed],
	);

	const handleDelete = useCallback(
		(id: string) => {
			const feed = feeds.find((f) => f.id === id);
			Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
			Alert.alert(
				"Remove Feed",
				`Remove "${feed?.title ?? "this feed"}"? All its articles will be deleted.`,
				[
					{ text: "Cancel", style: "cancel" },
					{
						text: "Remove",
						style: "destructive",
						onPress: () => removeFeed(id),
					},
				],
			);
		},
		[removeFeed, feeds],
	);

	const handleSaveTitle = useCallback(
		async (id: string, data: { title: string; feedUrl: string }) => {
			try {
				await updateFeed(id, data);
				Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
			} catch (e) {
				console.error("Update feed failed:", e);
				Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
				Alert.alert(
					"Update failed",
					e instanceof Error
						? e.message
						: "Could not save feed changes. Please try again.",
				);
			}
		},
		[updateFeed],
	);

	const renderFeed = useCallback(
		({ item: feed }: { item: Feed }) => {
			const unread = unreadByFeed.get(feed.id) ?? 0;
			const total = articleCountByFeed.get(feed.id) ?? 0;
			const isRefreshing = refreshingIds.has(feed.id);

			return (
				<Pressable
					onPress={() => openEditModal(feed)}
					className="mx-4 mb-3 overflow-hidden rounded-2xl border border-border bg-card active:opacity-90"
				>
					{/* Main row */}
					<View className="flex-row items-center gap-3 px-4 py-4">
						{/* Feed icon */}
						<View className="h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
							<Icon as={Rss} size={18} className="text-primary" />
						</View>

						{/* Title + meta */}
						<View className="min-w-0 flex-1">
							<Text
								className="font-semibold text-base text-foreground"
								numberOfLines={1}
							>
								{feed.title}
							</Text>
							<Text
								className="mt-0.5 text-muted-foreground text-xs"
								numberOfLines={1}
							>
								{feed.feedUrl}
							</Text>
						</View>

						{/* Unread badge */}
						{unread > 0 && (
							<View className="min-w-6 items-center justify-center rounded-full bg-primary px-2 py-0.5">
								<Text className="font-bold text-[11px] text-primary-foreground">
									{unread > 99 ? "99+" : unread}
								</Text>
							</View>
						)}

						<Icon
							as={ChevronRight}
							size={16}
							className="text-muted-foreground"
						/>
					</View>

					{/* Stats + actions bar */}
					<View className="flex-row items-center justify-between border-border/50 border-t bg-muted/30 px-4 py-2">
						<Text className="text-muted-foreground text-xs">
							{total} article{total !== 1 ? "s" : ""}
							{feed.lastFetched
								? ` · ${new Date(feed.lastFetched).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`
								: ""}
						</Text>

						<View className="flex-row items-center gap-1">
							{/* Refresh */}
							<Pressable
								onPress={(e) => {
									e.stopPropagation?.();
									handleRefresh(feed.id);
								}}
								disabled={isRefreshing}
								className="rounded-lg p-2 active:opacity-60"
								hitSlop={8}
							>
								{isRefreshing ? (
									<ActivityIndicator size={15} color={colors.mutedForeground} />
								) : (
									<Icon
										as={RefreshCw}
										size={15}
										className="text-muted-foreground"
									/>
								)}
							</Pressable>

							{/* Edit */}
							<Pressable
								onPress={(e) => {
									e.stopPropagation?.();
									openEditModal(feed);
								}}
								className="rounded-lg p-2 active:opacity-60"
								hitSlop={8}
							>
								<Icon as={Edit3} size={15} className="text-muted-foreground" />
							</Pressable>

							{/* Delete */}
							<Pressable
								onPress={(e) => {
									e.stopPropagation?.();
									handleDelete(feed.id);
								}}
								className="rounded-lg p-2 active:opacity-60"
								hitSlop={8}
							>
								<Icon as={Trash2} size={15} className="text-destructive" />
							</Pressable>
						</View>
					</View>
				</Pressable>
			);
		},
		[
			unreadByFeed,
			articleCountByFeed,
			refreshingIds,
			handleRefresh,
			handleDelete,
			openEditModal,
		],
	);

	return (
		<SafeAreaView className="flex-1 bg-background">
			<ScreenHeader
				title="Sources"
				right={
					<Pressable
						onPress={() => setAddModalOpen(true)}
						className="rounded-xl bg-primary p-2.5 active:opacity-80"
					>
						<Icon as={Plus} size={20} className="text-primary-foreground" />
					</Pressable>
				}
			/>

			{/* Feed list */}
			{feeds.length === 0 ? (
				<View className="flex-1 items-center justify-center gap-4 p-8">
					<View className="h-16 w-16 items-center justify-center rounded-2xl bg-muted">
						<Icon as={Rss} size={28} className="text-muted-foreground" />
					</View>
					<View className="items-center gap-1">
						<Text className="font-semibold text-foreground text-lg">
							No sources yet
						</Text>
						<Text className="text-center text-muted-foreground text-sm">
							Add RSS feeds to start reading articles from your favourite sites
						</Text>
					</View>
					<Pressable
						onPress={() => setAddModalOpen(true)}
						className="mt-2 flex-row items-center gap-2 rounded-xl bg-primary px-5 py-3 active:opacity-80"
					>
						<Icon as={Plus} size={18} className="text-primary-foreground" />
						<Text className="font-semibold text-primary-foreground">
							Add your first feed
						</Text>
					</Pressable>
				</View>
			) : (
				<FlatList
					data={feeds}
					renderItem={renderFeed}
					keyExtractor={(item) => item.id}
					contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
					showsVerticalScrollIndicator={false}
				/>
			)}

			{/* Modals */}
			<AddFeedModal
				open={addModalOpen}
				onOpenChange={setAddModalOpen}
				onAddFeed={(data) => {
					addFeed({
						feedUrl: data.feedUrl,
						title: data.title || "New Feed",
					});
				}}
			/>

			<EditFeedModal
				open={editModalOpen}
				onOpenChange={setEditModalOpen}
				feed={selectedFeed}
				onSave={handleSaveTitle}
				onDelete={handleDelete}
			/>
		</SafeAreaView>
	);
}
