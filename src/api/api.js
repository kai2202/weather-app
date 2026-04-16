import { API_KEY, BASE_URL } from '../config/config.js';

export async function fetchWeather(endpoint, city) {
  try {
    const res = await fetch(
      `${BASE_URL}/${endpoint}?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) throw new Error('API Error');

    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}
