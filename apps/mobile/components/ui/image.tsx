import { Image as ExpoImage } from "expo-image";
import { withUniwind } from "uniwind";

/**
 * expo-image's Image with `className` support.
 *
 * uniwind only binds `className` to components imported from "react-native", so
 * the library's own Image silently drops it. Sizing normally lives in the class
 * string (`h-52 w-full`), which means an unwrapped image renders at zero size.
 * Always import Image from here instead of "expo-image".
 *
 * @example
 * ```tsx
 * <Image source={{ uri }} className="h-52 w-full" contentFit="cover" />
 * ```
 */
export const Image = withUniwind(ExpoImage);
