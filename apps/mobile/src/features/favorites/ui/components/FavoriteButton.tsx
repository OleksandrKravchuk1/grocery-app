import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useFavoritePress } from "@/src/features/favorites/hooks/useFavoritePress";
import { FontAwesome } from "@expo/vector-icons";
import { Pressable, StyleSheet } from "react-native";

type Props = {
  onAddToFavoritesPress?: () => void;
  isFavorite?: boolean;
};

export function FavoriteButton({ onAddToFavoritesPress, isFavorite }: Props) {
  const { colors: theme } = useAppTheme();
  const handlePress = useFavoritePress(onAddToFavoritesPress);

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.favoriteButton, { backgroundColor: theme.button }]}
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? "Remove from favorites" : "Add to favorites"}
      accessibilityHint="Toggles this product in your favorites"
      accessibilityState={{ selected: isFavorite }}
    >
      <FontAwesome
        name={isFavorite ? "heart" : "heart-o"}
        size={20}
        color={isFavorite ? theme.favouriteActive : theme.text}
        accessible={false}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  favoriteButton: {
    position: "absolute",
    right: 0,
    top: -4,
    width: 38,
    height: 38,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: palette.black,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2
    },
    elevation: 2
  },
});