import { ErrorView } from "@/src/components/feedback/ErrorView";
import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useCategory } from "@/src/features/category/hooks/useCategory";
import { CategoryButton } from "@/src/features/category/ui/components/CategoryButton";
import { useRouter } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";

export function CategoriesList() {
  const { categories, isLoading, error } = useCategory();

  const router = useRouter();
  const { colors: theme } = useAppTheme();

  const handleOnPress = (categoryId: string, categoryName: string) => {
    router.push({
      pathname: "/(tabs)/home/[categoryId]",
      params: {
        categoryId: categoryId,
        title: categoryName,
      },
    })
  }

  if (isLoading) return <LoadingView accessibilityLabel="Loading categories" />;
  if (error) return <ErrorView message="Failed to load categories" />;

  return (
    <FlatList
      data={categories}
      keyExtractor={item => item.id.toString()}
      horizontal={true}
      contentContainerStyle={styles.list}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <CategoryButton
            category={item}
            onPress={() => handleOnPress(item.id.toString(), item.name)}
          />

          <Text style={[styles.text, { color: theme.text }]}
            numberOfLines={1}>
            {item.name}
          </Text>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    // The list cuts off what is outside it, such as the shadow of a glass button.
    paddingVertical: 8,
  },
  item: {
    width: 88,
    alignItems: "center",
    marginRight: 12,
  },
  text: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "400",
    textAlign: "center",
  },
});
