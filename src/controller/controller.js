import { fetchWeather } from '../api/api.js';
import { dom } from '../dom/dom.js';
import { renderForecast, renderWeather, showSection } from '../ui/ui.js';

export async function handleSearch(city) {
  if (!city.trim()) return;

  const weather = await fetchWeather('weather', city);
  if (!weather || weather.cod !== 200) {
    showSection(dom.sections.notFound);
    return;
  }

  renderWeather(weather);

  const forecast = await fetchWeather('forecast', city);
  const filtered = forecast.list.filter(item =>
    item.dt_txt.includes('12:00:00')
  );

  renderForecast(filtered);

  showSection(dom.sections.weather);
}
