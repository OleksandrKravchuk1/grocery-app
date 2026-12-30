import { AddToCartButton } from "@/src/features/cart/ui/components/AddToCartButton";
import { FavoriteButton } from "@/src/features/favorites/ui/components/FavoriteButton";
import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { Product } from "@/src/types/product";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

type Props = {
  id: number;
  image: string;
  title: string;
  rating: number;
  price: number;
  cardStyle?: StyleProp<ViewStyle>;
  onAddToFavoritesPress?: () => void;
  isFavorite?: boolean;
  /** Called when the card opens its product. */
  onOpen?: () => void;
};

export function ProductCard({ id, image, title, rating, price, cardStyle, onAddToFavoritesPress, isFavorite = false, onOpen }: Props) {
  const { colors: theme } = useAppTheme();
  const router = useRouter();

  const product: Product = { id, image, title, rating, price };
  const formattedPrice = `$${price.toFixed(2)}`;
  const hasRating = rating > 0;

  const handlePress = () => {
    onOpen?.();
    router.push({
      pathname: '/(tabs)/home/product/[id]' as any,
      params: {
        id: id.toString(),
      }
    })
  }

  return (
    <View style={[styles.card, { backgroundColor: theme.cardContainer }, cardStyle]}>
      <View>
        {/* The text below opens the same product, so screen readers skip the photo. */}
        <Pressable
          onPress={handlePress}
          accessible={false}
          style={[styles.imageContainer, { backgroundColor: theme.imageContainer }]}
        >
          <Image source={image || null} style={styles.image} contentFit="contain" transition={150} />
        </Pressable>

        <View style={styles.favoriteButton}>
          <FavoriteButton onAddToFavoritesPress={onAddToFavoritesPress} isFavorite={isFavorite} />
        </View>
      </View>

      <Pressable
        onPress={handlePress}
        style={styles.info}
        accessibilityRole="button"
        accessibilityLabel={`${title}, ${formattedPrice}${hasRating ? `, rated ${rating.toFixed(1)}` : ""}`}
        accessibilityHint="Opens the product"
      >
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
          {title}
        </Text>
        {hasRating ? (
          <View style={styles.rating}>
            <SymbolView
              name={{ ios: "star.fill", android: "star" }}
              size={14}
              tintColor={palette.yellow}
            />
            <Text style={[styles.ratingText, { color: theme.muted }]}>{rating.toFixed(1)}</Text>
          </View>
        ) : null}
      </Pressable>

      <View style={styles.bottomRow}>
        <Pressable onPress={handlePress} accessible={false} style={styles.priceContainer}>
          <Text
            style={[styles.price, { color: theme.text }]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {formattedPrice}
          </Text>
        </Pressable>
        <AddToCartButton product={product} style={styles.addButton} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 175,
    borderRadius: 18,
    padding: 8,
    marginRight: 12,
  },
  imageContainer: {
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  image: {
    width: "86%",
    height: "86%",
  },
  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 6,
    width: 38,
    height: 38,
  },
  info: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    paddingHorizontal: 4,
    paddingTop: 10,
  },
  title: {
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
    // Room for two lines, so that all cards in a row have the same height.
    minHeight: 40,
    fontWeight: "500",
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingLeft: 4,
    paddingTop: 8,
  },
  priceContainer: {
    flex: 1,
    height: 38,
    justifyContent: "center",
  },
  // The button is placed over its parent by default. Here it takes part in the row.
  addButton: {
    position: "relative",
    bottom: 0,
  },
  price: {
    fontSize: 17,
    fontWeight: "700",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    height: 20,
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: "500",
  },
});
