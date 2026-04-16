export const dom = {
  input: document.querySelector('.city-input'),
  btn: document.querySelector('.search-btn'),
  temp: document.querySelector('.temp-txt'),
  condition: document.querySelector('.condition-txt'),
  humidity: document.querySelector('.humidity-value-txt'),
  wind: document.querySelector('.wind-value-txt'),
  country: document.querySelector('.country-txt'),
  date: document.querySelector('.current-date-txt'),
  img: document.querySelector('.weather-summary-img'),
  forecast: document.querySelector('.forecast-items-container'),
  sections: {
    weather: document.querySelector('.weather-info'),
    notFound: document.querySelector('.not-found'),
    search: document.querySelector('.search-city')
  }
};
