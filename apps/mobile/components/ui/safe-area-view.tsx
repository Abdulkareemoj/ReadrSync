import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

/**
 * `react-native-safe-area-context`'s SafeAreaView with `className` support.
 *
 * uniwind only binds `className` to components imported from "react-native",
 * so the library's own SafeAreaView silently drops it: no `flex-1`, no
 * background, and the screen collapses to its content height (everything in a
 * `flex-1` body below it gets zero height). The props type still accepts
 * `className` because SafeAreaViewProps extends ViewProps, so TypeScript
 * cannot catch it. Always import SafeAreaView from here.
 *
 * @example
 * ```tsx
 * <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
 * ```
 */
export const SafeAreaView = withUniwind(RNSafeAreaView);
