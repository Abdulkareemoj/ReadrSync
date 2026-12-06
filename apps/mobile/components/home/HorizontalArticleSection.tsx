import type { Article, Feed } from "@packages/store";
import type { LucideIcon } from "lucide-react-native";
import { ScrollView, View } from "react-native";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import HomeArticleCard from "./HomeArticleCard";

type Props = {
	title: string;
	icon: LucideIcon;
	iconClass?: string;
	articles: Article[];
	feeds: Feed[];
};

export default function HorizontalArticleSection({
	title,
	icon,
	iconClass,
	articles,
	feeds,
}: Props) {
	if (articles.length === 0) return null;

	return (
		<View className="mt-7">
			<View className="mb-3 flex-row items-center justify-between">
				<Text className="font-semibold text-lg">{title}</Text>
				<Icon as={icon} size={18} className={iconClass} />
			</View>
			<ScrollView
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={{ gap: 12 }}
			>
				{articles.map((article) => (
					<HomeArticleCard
						key={article.id}
						article={article}
						feed={feeds.find((f) => f.id === article.feedId)}
					/>
				))}
			</ScrollView>
		</View>
	);
}
