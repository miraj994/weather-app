# Cek Cuaca

Aplikasi cuaca sederhana yang dibuat dengan **React Native Expo** dan **TypeScript**.
Pengguna bisa mencari kota mana pun di dunia dan melihat suhu, kondisi cuaca,
serta kecepatan angin saat ini. Data diambil dari [Open-Meteo API](https://open-meteo.com/)
yang gratis dan tidak memerlukan API key.

## Fitur

- Pencarian cuaca berdasarkan nama kota (dalam negeri maupun luar negeri)
- Menampilkan suhu, kondisi cuaca (dengan ikon), dan kecepatan angin
- Indikator loading saat data dimuat
- Pesan error jika kota tidak ditemukan atau koneksi gagal

## Tampilan Aplikasi

### Kota default (Bandung)
<img width="1220" height="2712" alt="WhatsApp Image 2026-12-07 at 16 12 38" src="https://github.com/user-attachments/assets/fa83d4ea-4101-4339-8da4-6554e88c3193" />

### Kota lain di Indonesia (Surabaya)
<img width="576" height="1280" alt="WhatsApp Image 2026-12-07 at 16 12 36" src="https://github.com/user-attachments/assets/c76cf718-ca1f-4181-a1c9-d994ab122412" />

### Kota internasional (Madrid)
<img width="576" height="1280" alt="WhatsApp Image 2026-12-07 at 16 12 37" src="https://github.com/user-attachments/assets/798d168e-f218-4595-8396-8f8d4b14fb35" />

### Kota tidak ditemukan
<img width="576" height="1280" alt="WhatsApp Image 2026-12-07 at 16 12 38 (1)" src="https://github.com/user-attachments/assets/def57930-fe50-4431-9701-ba59f3b9b9b1" />


## Unduh Aplikasi (Android)

[Unduh APK (GitHub Releases)](https://github.com/miraj994/weather-app/releases/download/v1.0.0/cek-cuaca.apk)

Setelah diunduh, buka file APK di HP dan izinkan **instal dari sumber tidak dikenal**
jika diminta.


## Teknologi

- React Native + Expo (Expo Router)
- TypeScript
- Open-Meteo Geocoding API dan Forecast API
- EAS Build untuk membuat APK

## Cara Menjalankan

1. Clone repository
   ```bash
   git clone https://github.com/miraj994/weather-app.git
   cd weather-app
   ```
2. Install dependensi
   ```bash
   npm install
   ```
3. Jalankan server pengembangan
   ```bash
   npx expo start
   ```
4. Scan QR code dengan aplikasi **Expo Go** di HP.

## Struktur Proyek

```
src/
├── app/
│   ├── _layout.tsx      # Layout utama Expo Router
│   └── index.tsx        # Layar utama (pencarian & tampilan cuaca)
└── services/
    └── weatherApi.ts    # Pemanggilan API dan pemetaan kode cuaca
```

## Pembuat

Miraj Jamal Sidik ([@miraj994](https://github.com/miraj994))
