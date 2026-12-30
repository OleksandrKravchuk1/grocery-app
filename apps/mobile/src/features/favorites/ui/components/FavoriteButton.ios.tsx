import { CircleIconButton } from "@/src/components/ui/button/CircleIconButton.ios";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useFavoritePress } from "@/src/features/favorites/hooks/useFavoritePress";
import { StyleSheet } from "react-native";

type Props = {
  onAddToFavoritesPress?: () => void;
  isFavorite?: boolean;
};

export function FavoriteButton({ onAddToFavoritesPress, isFavorite }: Props) {
  const { colors: theme } = useAppTheme();
  const handlePress = useFavoritePress(onAddToFavoritesPress);

  return (
    <CircleIconButton
      systemName={isFavorite ? "heart.fill" : "heart"}
      size={38}
      iconSize={18}
      color={isFavorite ? theme.favouriteActive : theme.text}
      label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      hint="Toggles this product in your favorites"
      onPress={handlePress}
      style={styles.button}
    />
  );
}

const styles = StyleSheet.create({
  // The same place as in the Android version.
  button: {
    position: "absolute",
    right: 0,
    top: -4,
  },
});
