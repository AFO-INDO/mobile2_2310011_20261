import { getAuthSession } from "@/services/authService";
import {
  createSupplierApi,
  fetchDetailSupplierApi,
  updateSupplierApi,
} from "@/services/supplierService";
import { produkStyles } from "@/styles/produkStyles";
import { showNotification } from "@/utils/alert";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SupplierFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEdit = Boolean(id);
  const supplierId = Number(id);

  const [loadingInit, setLoadingInit] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  const [kodeSupplier, setKodeSupplier] = useState("");
  const [namaSupplier, setNamaSupplier] = useState("");
  const [namaKontak, setNamaKontak] = useState("");
  const [noHp, setNoHp] = useState("");
  const [email, setEmail] = useState("");
  const [alamat, setAlamat] = useState("");

  useEffect(() => {
    if (!isEdit || !supplierId) return;

    const loadDetail = async () => {
      try {
        const session = await getAuthSession();
        if (!session?.token) {
          router.replace("/login");
          return;
        }
        const detail = await fetchDetailSupplierApi(session.token, supplierId);
        const s = detail.data;
        setKodeSupplier(s.kode_supplier);
        setNamaSupplier(s.nama_supplier);
        setNamaKontak(s.nama_kontak || "");
        setNoHp(s.no_hp);
        setEmail(s.email || "");
        setAlamat(s.alamat || "");
      } catch (error) {
        const msg =
          error instanceof Error
            ? error.message
            : "Gagal memuat detail supplier.";
        showNotification("Error", msg);
      } finally {
        setLoadingInit(false);
      }
    };

    loadDetail();
  }, [isEdit, supplierId]);

  const handleSimpan = async () => {
    if (!kodeSupplier.trim() || !namaSupplier.trim() || !noHp.trim()) {
      showNotification(
        "Input Belum Lengkap",
        "Kode supplier, nama supplier, dan nomor HP wajib diisi.",
      );
      return;
    }

    setSaving(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }

      const payload = {
        kode_supplier: kodeSupplier.trim(),
        nama_supplier: namaSupplier.trim(),
        nama_kontak: namaKontak.trim() || undefined,
        no_hp: noHp.trim(),
        email: email.trim() || undefined,
        alamat: alamat.trim() || undefined,
      };

      const res = isEdit
        ? await updateSupplierApi(session.token, supplierId, payload)
        : await createSupplierApi(session.token, payload);

      showNotification("Berhasil", res.message, () => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.replace("/supplier");
        }
      });
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "Gagal menyimpan supplier.";
      showNotification("Simpan Gagal", msg);
    } finally {
      setSaving(false);
    }
  };

  if (loadingInit) {
    return (
      <View
        style={[
          produkStyles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={produkStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Stack.Screen
        options={{
          title: isEdit ? "Edit Data Supplier" : "Tambah Supplier Baru",
        }}
      />

      <ScrollView
        contentContainerStyle={produkStyles.formScroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={produkStyles.formCard}>
          <Text style={produkStyles.cardSectionTitle}>Informasi Supplier</Text>

          <View>
            <Text style={produkStyles.label}>Kode Supplier *</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: SUP-001"
              placeholderTextColor="#94A3B8"
              autoCapitalize="characters"
              value={kodeSupplier}
              onChangeText={setKodeSupplier}
            />
          </View>

          <View>
            <Text style={produkStyles.label}>Nama Perusahaan / Supplier *</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: PT Sumber Makmur Jaya"
              placeholderTextColor="#94A3B8"
              value={namaSupplier}
              onChangeText={setNamaSupplier}
            />
          </View>

          <View>
            <Text style={produkStyles.label}>Nama Kontak / Sales PIC (Opsional)</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: Andi Wijaya"
              placeholderTextColor="#94A3B8"
              value={namaKontak}
              onChangeText={setNamaKontak}
            />
          </View>

          <View>
            <Text style={produkStyles.label}>No. HP / WhatsApp *</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: 081298765432"
              placeholderTextColor="#94A3B8"
              keyboardType="phone-pad"
              value={noHp}
              onChangeText={setNoHp}
            />
          </View>

          <View>
            <Text style={produkStyles.label}>Email Resmi (Opsional)</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: sales@sumbermakmur.co.id"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View>
            <Text style={produkStyles.label}>Alamat Kantor / Gudang (Opsional)</Text>
            <TextInput
              style={produkStyles.textAreaBox}
              placeholder="Alamat lengkap kantor atau gudang..."
              placeholderTextColor="#94A3B8"
              multiline
              value={alamat}
              onChangeText={setAlamat}
            />
          </View>
        </View>

        <TouchableOpacity
          style={[
            produkStyles.submitButton,
            saving && produkStyles.submitButtonDisabled,
          ]}
          activeOpacity={0.85}
          disabled={saving}
          onPress={handleSimpan}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Ionicons name="save-outline" size={20} color="#000000" />
              <Text style={produkStyles.submitButtonText}>
                {isEdit ? "Simpan Perubahan Supplier" : "Simpan Data Supplier"}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
