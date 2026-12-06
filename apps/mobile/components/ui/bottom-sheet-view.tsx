import { BottomSheetView as RNBottomSheetView } from "@gorhom/bottom-sheet";
import { withUniwind } from "uniwind";

/**
 * `@gorhom/bottom-sheet`'s BottomSheetView with `className` support.
 *
 * uniwind only binds `className` to components imported from "react-native",
 * so the library's own view silently drops it (content loses its padding).
 * Always import BottomSheetView from here instead of "@gorhom/bottom-sheet".
 *
 * @example
 * ```tsx
 * <BottomSheetView className="flex-1 px-5 pb-6">...</BottomSheetView>
 * ```
 */
export const BottomSheetView = withUniwind(RNBottomSheetView);
