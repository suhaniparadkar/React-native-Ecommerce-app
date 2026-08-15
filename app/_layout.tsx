import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { CartProvider } from "../context/CartContext";
import { WishlistProvider } from "../context/WishlistContext";

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <WishlistProvider>
  <CartProvider>
    <ThemeProvider
      value={
        colorScheme === "dark"
          ? DarkTheme
          : DefaultTheme
      }
    >
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="product/[id]"
          options={{
            title: "Product Details",
          }}
        />
      </Stack>
    </ThemeProvider>
  </CartProvider>
</WishlistProvider>
)
}
