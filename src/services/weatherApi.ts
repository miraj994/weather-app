// services/weatherApi.ts

// Bentuk data cuaca yang akan dipakai oleh layar
export interface WeatherData {
  city: string; // nama kota
  country: string; // nama negara
  temperature: number; // suhu dalam °C
  windspeed: number; // kecepatan angin dalam km/j
  weathercode: number; // kode cuaca standar WMO
}

// Bentuk info tampilan (label teks + nama ikon Ionicons)
export interface WeatherInfo {
  label: string;
  icon:
    | "sunny"
    | "partly-sunny"
    | "cloudy"
    | "rainy"
    | "snow"
    | "thunderstorm"
    | "cloud";
}

// Mengambil data cuaca berdasarkan nama kota
export const fetchWeatherByCity = async (
  cityName: string,
): Promise<WeatherData> => {
  // 1. Cari koordinat kota lewat Open-Meteo Geocoding API
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      cityName,
    )}&count=1&language=id&format=json`,
  );
  if (!geoRes.ok) throw new Error("Gagal menghubungi server lokasi.");
  const geoData = await geoRes.json();

  // Kalau kota tidak ada di hasil pencarian, lempar error
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("Kota tidak ditemukan.");
  }
  const location = geoData.results[0];

  // 2. Ambil cuaca terkini berdasarkan latitude & longitude
  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`,
  );
  if (!weatherRes.ok) throw new Error("Gagal mengambil data cuaca.");
  const weatherData = await weatherRes.json();

  // 3. Susun hasil sesuai tipe WeatherData
  return {
    city: location.name,
    country: location.country || "",
    temperature: weatherData.current_weather.temperature,
    windspeed: weatherData.current_weather.windspeed,
    weathercode: weatherData.current_weather.weathercode,
  };
};

// Mengubah kode cuaca WMO menjadi label & ikon
export const getWeatherInfo = (code: number): WeatherInfo => {
  if (code === 0) return { label: "Cerah", icon: "sunny" };
  if (code <= 3) return { label: "Berawan", icon: "partly-sunny" };
  if (code <= 48) return { label: "Berkabut", icon: "cloudy" };
  if (code <= 67) return { label: "Hujan", icon: "rainy" };
  if (code <= 77) return { label: "Salju", icon: "snow" };
  if (code <= 82) return { label: "Hujan Deras", icon: "rainy" };
  if (code <= 86) return { label: "Salju", icon: "snow" };
  if (code <= 99) return { label: "Badai Petir", icon: "thunderstorm" };
  return { label: "Tidak Diketahui", icon: "cloud" };
};
