import type { Ionicons } from "@expo/vector-icons";
import type { Href } from "expo-router";
import type { SFSymbol } from "expo-symbols";
import type { ComponentProps } from "react";

type ProfileMenuEntry = {
  label: string;
  href: Href;
  symbol: SFSymbol;
  icon: ComponentProps<typeof Ionicons>["name"];
};

export const PROFILE_MENU: ProfileMenuEntry[] = [
  { label: "Edit Profile", href: "/profile/edit", symbol: "person", icon: "person-outline" },
  { label: "Orders History", href: "/profile/orders", symbol: "bag", icon: "receipt-outline" },
  { label: "Payment Methods", href: "/profile/payment", symbol: "creditcard", icon: "card-outline" },
  { label: "Settings", href: "/profile/settings", symbol: "gearshape", icon: "settings-outline" },
  { label: "Support", href: "/profile/support", symbol: "questionmark.circle", icon: "help-buoy-outline" },
];