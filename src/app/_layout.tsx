import { StoreProvider } from "@/context/StoreContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <StoreProvider>
      <Stack>
        {/* Layar pembuka & autentikasi menggunakan tampilan full-screen modern */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        {/* Grup Bottom Navigation (5 Tab) setelah berhasil login */}
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="produk-form"
          options={{
            title: "FORM DATA PRODUK",
            headerStyle: { backgroundColor: "#F5F0E6" },
            headerTintColor: "#000000",
            headerTitleStyle: { fontWeight: "900" },
            headerShadowVisible: false,
          }}
        />
        <Stack.Screen
          name="pelanggan"
          options={{
            title: "DATA PELANGGAN",
            headerStyle: { backgroundColor: "#F5F0E6" },
            headerTintColor: "#000000",
            headerTitleStyle: { fontWeight: "900" },
            headerShadowVisible: false,
          }}
        />
        <Stack.Screen
          name="pelanggan-form"
          options={{
            title: "FORM DATA PELANGGAN",
            headerStyle: { backgroundColor: "#F5F0E6" },
            headerTintColor: "#000000",
            headerTitleStyle: { fontWeight: "900" },
            headerShadowVisible: false,
          }}
        />
        <Stack.Screen
          name="supplier"
          options={{
            title: "DATA SUPPLIER",
            headerStyle: { backgroundColor: "#F5F0E6" },
            headerTintColor: "#000000",
            headerTitleStyle: { fontWeight: "900" },
            headerShadowVisible: false,
          }}
        />
        <Stack.Screen
          name="supplier-form"
          options={{
            title: "FORM DATA SUPPLIER",
            headerStyle: { backgroundColor: "#F5F0E6" },
            headerTintColor: "#000000",
            headerTitleStyle: { fontWeight: "900" },
            headerShadowVisible: false,
          }}
        />
        <Stack.Screen
          name="barang-masuk"
          options={{
            title: "TRANSAKSI BARANG MASUK",
            headerStyle: { backgroundColor: "#F5F0E6" },
            headerTintColor: "#000000",
            headerTitleStyle: { fontWeight: "900" },
            headerShadowVisible: false,
          }}
        />
        <Stack.Screen
          name="barang-masuk-form"
          options={{
            title: "CATAT BARANG MASUK",
            headerStyle: { backgroundColor: "#F5F0E6" },
            headerTintColor: "#000000",
            headerTitleStyle: { fontWeight: "900" },
            headerShadowVisible: false,
          }}
        />
        <Stack.Screen
          name="barang-masuk-detail"
          options={{
            title: "DETAIL FAKTUR MASUK",
            headerStyle: { backgroundColor: "#F5F0E6" },
            headerTintColor: "#000000",
            headerTitleStyle: { fontWeight: "900" },
            headerShadowVisible: false,
          }}
        />
      </Stack>
    </StoreProvider>
  );
}
