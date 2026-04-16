import { dom } from '../dom/dom.js';
import { formatDate, getWeatherIcon } from '../utils/utils.js';

export function renderWeather(data) {
  const {
    name,
    main: { temp, humidity },
    weather: [{ id, main }],
    wind: { speed }
  } = data;

  dom.country.textContent = name;
  dom.temp.textContent = `${Math.round(temp)} °C`;
  dom.condition.textContent = main;
  dom.humidity.textContent = `${humidity}%`;
  dom.wind.textContent = `${speed} m/s`;
  dom.date.textContent = new Date().toLocaleDateString();

  dom.img.src = `assets/weather/${getWeatherIcon(id)}`;
}

export function renderForecast(list) {
  dom.forecast.innerHTML = '';

  list.forEach(item => {
    const {
      dt_txt,
      main: { temp },
      weather: [{ id }]
    } = item;

    const html = `
      <div class="forecast-item">
        <h5>${formatDate(dt_txt)}</h5>
        <img src="assets/weather/${getWeatherIcon(id)}">
        <h5>${Math.round(temp)} °C</h5>
      </div>
    `;

    dom.forecast.insertAdjacentHTML('beforeend', html);
  });
}

export function showSection(section) {
  Object.values(dom.sections).forEach(s => (s.style.display = 'none'));
  section.style.display = 'flex';
}
