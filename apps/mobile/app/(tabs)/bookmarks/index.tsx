import type { Bookmark } from "@packages/store";
import { router, useLocalSearchParams } from "expo-router";
import { BookmarkIcon, LayoutGrid, List, Menu } from "lucide-react-native";
import React, { useCallback, useMemo, useState } from "react";
import { FlatList, Linking, Pressable, View } from "react-native";
import { AddBookmarkModal } from "@/components/bookmarks/add-bookmark-modal";
import BookmarkCard from "@/components/bookmarks/bookmark-card";
import { EditBookmarkModal } from "@/components/bookmarks/edit-bookmark-modal";
import { CollectionsBottomSheet } from "@/components/collections-bottom-sheet";
import { Icon } from "@/components/ui/icon";
import { SafeAreaView } from "@/components/ui/safe-area-view";
import { ScreenHeader } from "@/components/ui/screen-header";
import { Text } from "@/components/ui/text";
import { useBookmarks } from "@/hooks/use-bookmarks";

type ViewMode = "list" | "grid";

export default function Bookmarks() {
	const { collectionId = "all" } = useLocalSearchParams();
	const [searchQuery, setSearchQuery] = useState("");
	const [viewMode, setViewMode] = useState<ViewMode>("list");
	const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null);
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const {
		bookmarks,
		toggleLike,
		toggleSave,
		removeBookmark,
		addBookmark,
		updateBookmark,
	} = useBookmarks(collectionId as string);

	const search =
		(Array.isArray(searchQuery)
			? searchQuery[0]
			: searchQuery
		)?.toLowerCase() || "";

	const filteredBookmarks = useMemo(
		() =>
			bookmarks.filter((bookmark: Bookmark) => {
				const titleMatch = bookmark.title.toLowerCase().includes(search);
				const urlMatch = bookmark.url?.toLowerCase().includes(search) || false;
				const tagMatch =
					bookmark.tags?.some((tag: string) =>
						tag.toLowerCase().includes(search),
					) || false;
				return titleMatch || urlMatch || tagMatch;
			}),
		[bookmarks, search],
	);

	const handleBookmarkPress = (url: string) => {
		Linking.openURL(url);
	};

	const handleEdit = (bookmark: Bookmark) => {
		setEditingBookmark(bookmark);
	};

	const handleCollectionChange = (id: string) => {
		router.setParams({ collectionId: id });
	};

	const renderBookmarkItem = useCallback(
		({ item }: { item: Bookmark }) => (
			<View className={viewMode === "grid" ? "flex-1" : ""}>
				<BookmarkCard
					id={item.id}
					title={item.title}
					url={item.url}
					favicon={item.favicon ?? undefined}
					tags={item.tags}
					liked={item.liked}
					saved={item.saved}
					onLike={() => toggleLike(item.id)}
					onSave={() => toggleSave(item.id)}
					onDelete={() => removeBookmark(item.id)}
					onOpenExternal={() => handleBookmarkPress(item.url)}
					onEdit={() => handleEdit(item)}
				/>
			</View>
		),
		[
			handleBookmarkPress,
			handleEdit,
			removeBookmark,
			toggleLike,
			toggleSave,
			viewMode,
		],
	);

	const keyExtractor = useCallback((item: Bookmark) => item.id, []);

	return (
		<SafeAreaView className="flex-1 bg-background" edges={["top"]}>
			<ScreenHeader
				title="Bookmarks"
				back={false}
				search={{ value: searchQuery, onChange: setSearchQuery }}
			/>
			<View className="flex-row items-center justify-between px-4 pt-3 pb-2">
				<Pressable
					onPress={() => setIsSidebarOpen(true)}
					className="rounded-xl border border-border bg-card p-2.5 active:opacity-80"
				>
					<Icon as={Menu} size={20} className="text-primary" />
				</Pressable>

				<View className="flex-row rounded-xl border border-border bg-card p-1">
					<Pressable
						onPress={() => setViewMode("list")}
						className={`rounded-lg px-3 py-2 ${
							viewMode === "list" ? "bg-secondary" : "bg-transparent"
						}`}
					>
						<Icon as={List} size={20} className="text-foreground" />
					</Pressable>
					<Pressable
						onPress={() => setViewMode("grid")}
						className={`ml-1 rounded-lg px-3 py-2 ${
							viewMode === "grid" ? "bg-secondary" : "bg-transparent"
						}`}
					>
						<Icon as={LayoutGrid} size={20} className="text-foreground" />
					</Pressable>
				</View>
			</View>

			{filteredBookmarks.length > 0 ? (
				<FlatList
					data={filteredBookmarks}
					renderItem={renderBookmarkItem}
					keyExtractor={keyExtractor}
					key={viewMode}
					numColumns={viewMode === "grid" ? 2 : 1}
					contentContainerStyle={{
						paddingHorizontal: 16,
						paddingBottom: 20,
					}}
					columnWrapperStyle={viewMode === "grid" ? { gap: 12 } : undefined}
					showsVerticalScrollIndicator={false}
				/>
			) : (
				<View className="flex-1 items-center justify-center">
					<Icon
						as={BookmarkIcon}
						size={48}
						className="mb-4 text-muted-foreground"
					/>
					<Text className="mb-2 font-semibold text-lg text-muted-foreground">
						No bookmarks found
					</Text>
					<Text className="text-muted-foreground text-sm">
						{searchQuery
							? "Try adjusting your search query"
							: "No bookmarks available"}
					</Text>
					<View className="p-4">
						<AddBookmarkModal
							onAddBookmark={(data) => {
								addBookmark({
									url: data.url,
									title: data.title,
									collectionId: data.collectionId,
									tags: data.tags ?? [],
								});
							}}
						/>
					</View>
				</View>
			)}

			<EditBookmarkModal
				bookmark={editingBookmark}
				isOpen={!!editingBookmark}
				onClose={() => setEditingBookmark(null)}
			/>

			<CollectionsBottomSheet
				isOpen={isSidebarOpen}
				onClose={() => setIsSidebarOpen(false)}
				activeTab={(collectionId as string) || "all"}
				onTabChange={handleCollectionChange}
			/>
		</SafeAreaView>
	);
}
