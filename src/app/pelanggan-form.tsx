import { getAuthSession } from "@/services/authService";
import {
  createPelangganApi,
  fetchDetailPelangganApi,
  updatePelangganApi,
} from "@/services/pelangganService";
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

export default function PelangganFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEdit = Boolean(id);
  const pelangganId = Number(id);

  const [loadingInit, setLoadingInit] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  const [kodePelanggan, setKodePelanggan] = useState("");
  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [noHp, setNoHp] = useState("");
  const [email, setEmail] = useState("");
  const [alamat, setAlamat] = useState("");

  useEffect(() => {
    if (!isEdit || !pelangganId) return;

    const loadDetail = async () => {
      try {
        const session = await getAuthSession();
        if (!session?.token) {
          router.replace("/login");
          return;
        }
        const detail = await fetchDetailPelangganApi(session.token, pelangganId);
        const p = detail.data;
        setKodePelanggan(p.kode_pelanggan);
        setNamaPelanggan(p.nama_pelanggan);
        setNoHp(p.no_hp || "");
        setEmail(p.email || "");
        setAlamat(p.alamat || "");
      } catch (error) {
        const msg =
          error instanceof Error
            ? error.message
            : "Gagal memuat detail pelanggan.";
        showNotification("Error", msg);
      } finally {
        setLoadingInit(false);
      }
    };

    loadDetail();
  }, [isEdit, pelangganId]);

  const handleSimpan = async () => {
    if (!kodePelanggan.trim() || !namaPelanggan.trim()) {
      showNotification(
        "Input Belum Lengkap",
        "Kode pelanggan dan nama pelanggan wajib diisi.",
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
        kode_pelanggan: kodePelanggan.trim(),
        nama_pelanggan: namaPelanggan.trim(),
        no_hp: noHp.trim() || undefined,
        email: email.trim() || undefined,
        alamat: alamat.trim() || undefined,
      };

      const res = isEdit
        ? await updatePelangganApi(session.token, pelangganId, payload)
        : await createPelangganApi(session.token, payload);

      showNotification("Berhasil", res.message, () => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.replace("/pelanggan");
        }
      });
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "Gagal menyimpan pelanggan.";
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
          title: isEdit ? "Edit Data Pelanggan" : "Tambah Pelanggan Baru",
        }}
      />

      <ScrollView
        contentContainerStyle={produkStyles.formScroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={produkStyles.formCard}>
          <Text style={produkStyles.cardSectionTitle}>Informasi Pelanggan</Text>

          <View>
            <Text style={produkStyles.label}>Kode Pelanggan *</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: PLG-001"
              placeholderTextColor="#94A3B8"
              autoCapitalize="characters"
              value={kodePelanggan}
              onChangeText={setKodePelanggan}
            />
          </View>

          <View>
            <Text style={produkStyles.label}>Nama Pelanggan *</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: Budi Santoso"
              placeholderTextColor="#94A3B8"
              value={namaPelanggan}
              onChangeText={setNamaPelanggan}
            />
          </View>

          <View>
            <Text style={produkStyles.label}>No. HP / WhatsApp (Opsional)</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: 081234567890"
              placeholderTextColor="#94A3B8"
              keyboardType="phone-pad"
              value={noHp}
              onChangeText={setNoHp}
            />
          </View>

          <View>
            <Text style={produkStyles.label}>Email (Opsional)</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: budi@email.com"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View>
            <Text style={produkStyles.label}>Alamat (Opsional)</Text>
            <TextInput
              style={produkStyles.textAreaBox}
              placeholder="Alamat lengkap pelanggan..."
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
                {isEdit ? "Simpan Perubahan Pelanggan" : "Simpan Data Pelanggan"}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
