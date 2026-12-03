# Rencana Transformasi Web ke Mobile (Role 4 - Karyawan)

## Tujuan
Migrasi fitur web `hrm-web` (Role 4) ke aplikasi mobile React Native (Expo) dengan mempertahankan *workflow* absensi dan sinkronisasi data yang sama.

## Arsitektur & Teknologi
- **Framework:** React Native (Expo).
- **State Management:** Zustand.
- **Navigation:** React Navigation (BottomTabs).
- **API:** Axios dengan Interceptor (mirroring API Web).
- **Mobile Native Features:** 
  - Geolocation (`expo-location`)
  - Kamera (`expo-camera`)
  - File/Canvas (`expo-file-system`, `react-native-view-shot`)
  - Storage (`expo-secure-store`)

## Workflow Absensi (Strikly Follow Web Logic)
1. **Validasi:** 
   - Gunakan `Haversine formula` (copy dari web) untuk hitung jarak < 60m.
   - Waktu wajib sinkron dengan `API_BASE_URL/server-time`.
2. **Kamera:** 
   - Ambil foto -> Canvas Watermark (Nama, Gudang, Jam, Lokasi, Status Jarak).
3. **Submit:**
   - Gunakan `FormData` dengan payload yang identik dengan web (`foto_masuk`/`foto_pulang`, `id_karyawan`, `keterangan`, dll).

## Aturan Developer (Lazy Senior Dev)
- **Stdlib/Native First:** Pakai fitur bawaan Expo sebelum menambah library pihak ketiga.
- **Dry Code:** *Shareable logic* (hitungan jarak, watermark) diletakkan di `src/utils/`.
- **Mirroring:** Struktur endpoint API di mobile harus sama persis dengan web untuk kemudahan maintenance.
- **Input Validation:** Wajib ada validasi di *Client Side* sebelum hit API.

## Langkah Setup
1. `npx create-expo-app@latest hrm-mobile`
2. Konfigurasi `src/api/client.js` (Interceptors).
3. Setup `Zustand` store untuk `Auth`.
4. Implementasi `Absensi Screen` dengan mirroring *logic* dari `src/pages/4/dashboard/masukPage.jsx` & `pulangPage.jsx`.
