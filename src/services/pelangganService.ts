import { API_ENDPOINTS } from "@/config/api";

export interface PelangganData {
  id: number;
  kode_pelanggan: string;
  nama_pelanggan: string;
  no_hp: string | null;
  email: string | null;
  alamat: string | null;
}

export interface PelangganFormPayload {
  kode_pelanggan: string;
  nama_pelanggan: string;
  no_hp?: string;
  email?: string;
  alamat?: string;
}

async function handlePelangganResponse<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (data?.errors) {
      const firstKey = Object.keys(data.errors)[0];
      const firstMsg = data.errors[firstKey]?.[0];
      if (firstMsg) throw new Error(firstMsg);
    }
    throw new Error(
      data?.message || `Permintaan gagal (HTTP ${response.status}).`,
    );
  }

  return data as T;
}

export async function fetchPelangganApi(
  token: string,
  search = "",
): Promise<{ success: boolean; data: PelangganData[] }> {
  const params = new URLSearchParams();
  if (search.trim()) params.append("search", search.trim());

  const query = params.toString();
  const url = query
    ? `${API_ENDPOINTS.PELANGGAN}?${query}`
    : API_ENDPOINTS.PELANGGAN;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return await handlePelangganResponse(response);
}

export async function fetchDetailPelangganApi(
  token: string,
  id: number,
): Promise<{ success: boolean; data: PelangganData }> {
  const response = await fetch(`${API_ENDPOINTS.PELANGGAN}/${id}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return await handlePelangganResponse(response);
}

export async function createPelangganApi(
  token: string,
  payload: PelangganFormPayload,
): Promise<{ success: boolean; message: string; data: PelangganData }> {
  const response = await fetch(API_ENDPOINTS.PELANGGAN, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return await handlePelangganResponse(response);
}

export async function updatePelangganApi(
  token: string,
  id: number,
  payload: PelangganFormPayload,
): Promise<{ success: boolean; message: string; data: PelangganData }> {
  const response = await fetch(`${API_ENDPOINTS.PELANGGAN}/${id}`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return await handlePelangganResponse(response);
}

export async function deletePelangganApi(
  token: string,
  id: number,
): Promise<{ success: boolean; message: string }> {
  const response = await fetch(`${API_ENDPOINTS.PELANGGAN}/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return await handlePelangganResponse(response);
}
