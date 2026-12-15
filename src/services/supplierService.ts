import { API_ENDPOINTS } from "@/config/api";

export interface SupplierData {
  id: number;
  kode_supplier: string;
  nama_supplier: string;
  nama_kontak: string | null;
  no_hp: string;
  email: string | null;
  alamat: string | null;
}

export interface SupplierFormPayload {
  kode_supplier: string;
  nama_supplier: string;
  nama_kontak?: string;
  no_hp: string;
  email?: string;
  alamat?: string;
}

async function handleSupplierResponse<T>(response: Response): Promise<T> {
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

export async function fetchSupplierApi(
  token: string,
  search = "",
): Promise<{ success: boolean; data: SupplierData[] }> {
  const params = new URLSearchParams();
  if (search.trim()) params.append("search", search.trim());

  const query = params.toString();
  const url = query
    ? `${API_ENDPOINTS.SUPPLIER}?${query}`
    : API_ENDPOINTS.SUPPLIER;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return await handleSupplierResponse(response);
}

export async function fetchDetailSupplierApi(
  token: string,
  id: number,
): Promise<{ success: boolean; data: SupplierData }> {
  const response = await fetch(`${API_ENDPOINTS.SUPPLIER}/${id}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return await handleSupplierResponse(response);
}

export async function createSupplierApi(
  token: string,
  payload: SupplierFormPayload,
): Promise<{ success: boolean; message: string; data: SupplierData }> {
  const response = await fetch(API_ENDPOINTS.SUPPLIER, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return await handleSupplierResponse(response);
}

export async function updateSupplierApi(
  token: string,
  id: number,
  payload: SupplierFormPayload,
): Promise<{ success: boolean; message: string; data: SupplierData }> {
  const response = await fetch(`${API_ENDPOINTS.SUPPLIER}/${id}`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return await handleSupplierResponse(response);
}

export async function deleteSupplierApi(
  token: string,
  id: number,
): Promise<{ success: boolean; message: string }> {
  const response = await fetch(`${API_ENDPOINTS.SUPPLIER}/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return await handleSupplierResponse(response);
}
