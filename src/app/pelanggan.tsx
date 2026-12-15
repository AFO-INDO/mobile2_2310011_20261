import { getAuthSession } from "@/services/authService";
import {
  deletePelangganApi,
  fetchPelangganApi,
  PelangganData,
} from "@/services/pelangganService";
import { produkStyles } from "@/styles/produkStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function PelangganScreen() {
  const [daftarPelanggan, setDaftarPelanggan] = useState<PelangganData[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async (kataCari: string, isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }

      const res = await fetchPelangganApi(session.token, kataCari);
      setDaftarPelanggan(res.data);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "Gagal memuat data pelanggan.";
      Alert.alert("Terjadi Kesalahan", msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData(search);
    }, [loadData, search]),
  );

  const handleHapus = (item: PelangganData) => {
    Alert.alert(
      "Hapus Pelanggan",
      `Yakin ingin menghapus pelanggan "${item.nama_pelanggan}"?`,
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            try {
              const session = await getAuthSession();
              if (!session?.token) return;
              await deletePelangganApi(session.token, item.id);
              loadData(search);
            } catch (error) {
              const msg =
                error instanceof Error
                  ? error.message
                  : "Gagal menghapus pelanggan.";
              Alert.alert("Hapus Gagal", msg);
            }
          },
        },
      ],
    );
  };

  const renderItem = ({ item }: { item: PelangganData }) => (
    <View style={produkStyles.productCard}>
      <View style={produkStyles.productThumb}>
        <Ionicons name="person-outline" size={30} color="#2563EB" />
      </View>

      <View style={produkStyles.productBody}>
        <View style={produkStyles.topMetaRow}>
          <View style={produkStyles.codeBadge}>
            <Text style={produkStyles.codeBadgeText}>{item.kode_pelanggan}</Text>
          </View>
          {item.no_hp ? (
            <View style={produkStyles.stockBadgeGreen}>
              <Text style={produkStyles.stockTextGreen}>{item.no_hp}</Text>
            </View>
          ) : null}
        </View>

        <Text style={produkStyles.productTitle} numberOfLines={1}>
          {item.nama_pelanggan}
        </Text>
        <Text style={produkStyles.productCategory} numberOfLines={1}>
          {item.email || "Tanpa email"} • {item.alamat || "Alamat belum diisi"}
        </Text>

        <View style={produkStyles.bottomActionRow}>
          <Text style={produkStyles.priceBuy}>
            {item.no_hp ? `WA/Telp: ${item.no_hp}` : "No. HP belum diisi"}
          </Text>
          <View style={produkStyles.actionButtons}>
            <TouchableOpacity
              style={produkStyles.btnEdit}
              onPress={() =>
                router.push({
                  pathname: "/pelanggan-form",
                  params: { id: String(item.id) },
                } as never)
              }
            >
              <Ionicons name="create-outline" size={17} color="#2563EB" />
            </TouchableOpacity>
            <TouchableOpacity
              style={produkStyles.btnDelete}
              onPress={() => handleHapus(item)}
            >
              <Ionicons name="trash-outline" size={17} color="#DC2626" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={produkStyles.container}>
      <View style={produkStyles.headerSection}>
        <View style={produkStyles.kpiRow}>
          <View style={produkStyles.kpiCardBlue}>
            <Text style={produkStyles.kpiLabel}>Total Pelanggan</Text>
            <Text style={produkStyles.kpiValueBlue}>
              {daftarPelanggan.length} Member
            </Text>
          </View>
        </View>

        <View style={produkStyles.searchBox}>
          <Ionicons name="search" size={18} color="#64748B" />
          <TextInput
            style={produkStyles.searchInput}
            placeholder="Cari nama, kode, atau no. HP..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={18} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {loading ? (
        <View style={produkStyles.emptyBox}>
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      ) : (
        <FlatList
          data={daftarPelanggan}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={produkStyles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => loadData(search, true)}
              colors={["#2563EB"]}
            />
          }
          ListEmptyComponent={
            <View style={produkStyles.emptyBox}>
              <Ionicons name="people-outline" size={44} color="#94A3B8" />
              <Text style={produkStyles.emptyTitle}>Belum ada pelanggan</Text>
              <Text style={produkStyles.emptySubtitle}>
                Tekan tombol &quot;+ Tambah&quot; di kanan bawah untuk menambahkan pelanggan.
              </Text>
            </View>
          }
        />
      )}

      <TouchableOpacity
        style={produkStyles.fabButton}
        activeOpacity={0.85}
        onPress={() => router.push("/pelanggan-form" as never)}
      >
        <Ionicons name="add" size={22} color="#FFFFFF" />
        <Text style={produkStyles.fabText}>Tambah</Text>
      </TouchableOpacity>
    </View>
  );
}
