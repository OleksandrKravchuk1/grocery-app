import { useLocation } from "@/src/features/location/hooks/useLocation";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import { useCart } from "@/src/features/cart/hooks/useCart";
import { getCartItemCount, getCartSubtotal } from "@/src/features/cart/utils/cartItems";
import { useOrderPayment } from "@/src/features/checkout/hooks/useOrderPayment";
import type { DeliveryType } from "@/src/features/checkout/types/checkoutTypes";
import { getCheckoutTotals, toDeliveryText } from "@/src/features/checkout/utils/checkout";
import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";

const chooseAddress = () => router.push("/(modals)/location-picker");

export function useCheckout() {
  const { user } = useAuth();
  const { items } = useCart();
  const { address, coords } = useLocation();
  const { profileDefaults: profile, isLoading } = useProfile();
  const { pay, isPaying } = useOrderPayment();
  const [deliveryType, setDeliveryType] = useState<DeliveryType>("priority");
  const [savedDetails, setSavedDetails] = useState({ address: "", text: "" });

  // An apartment belongs to one address, so another address starts without it.
  const addressDetails = savedDetails.address === address ? savedDetails.text : "";
  const setAddressDetails = (text: string) => setSavedDetails({ address, text });

  const fullName = `${profile.firstName} ${profile.lastName}`.trim();
  const totals = getCheckoutTotals(getCartSubtotal(items), deliveryType);

  const placeOrder = () => {
    if (!user?.id) return;
    if (!coords) {
      Alert.alert("Delivery address", "Choose where to deliver your order.", [
        { text: "Cancel", style: "cancel" },
        { text: "Choose", onPress: chooseAddress },
      ]);
      return;
    }

    void pay(
      {
        userId: user.id,
        items,
        price: totals.total,
        deliveryType,
        deliveryAddress: { text: toDeliveryText(address, addressDetails), ...coords },
      },
      fullName,
    );
  };

  return {
    isSignedIn: !!user?.id,
    isLoading,
    name: fullName || "No name",
    phone: profile.phone || "No phone",
    address: coords ? address : null,
    chooseAddress,
    addressDetails,
    setAddressDetails,
    deliveryType,
    setDeliveryType,
    itemCount: getCartItemCount(items),
    totals,
    placeOrder,
    isPaying,
    canPay: items.length > 0 && !isPaying,
  };
}
