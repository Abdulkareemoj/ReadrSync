import type { Article, Feed } from "@packages/store";
import { Rss } from "lucide-react-native";
import { ScrollView, View } from "react-native";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import HomeArticleCard from "./HomeArticleCard";

type Props = {
	articlesByFeed: { feed: Feed; articles: Article[] }[];
};

export default function FromYourFeedsSection({ articlesByFeed }: Props) {
	const hasArticles = articlesByFeed.some((f) => f.articles.length > 0);
	if (!hasArticles) return null;

	return (
		<View className="mt-7">
			<View className="mb-3 flex-row items-center justify-between">
				<Text className="font-semibold text-lg">From Your Feeds</Text>
				<Icon as={Rss} size={18} className="text-purple-500" />
			</View>
			{articlesByFeed.map(
				({ feed, articles }) =>
					articles.length > 0 && (
						<View key={feed.id} className="mb-4">
							<Text className="mb-2 font-semibold text-sm">{feed.title}</Text>
							<ScrollView
								horizontal
								showsHorizontalScrollIndicator={false}
								contentContainerStyle={{ gap: 12 }}
							>
								{articles.map((article) => (
									<HomeArticleCard
										key={article.id}
										article={article}
										feed={feed}
									/>
								))}
							</ScrollView>
						</View>
					),
			)}
		</View>
	);
}
