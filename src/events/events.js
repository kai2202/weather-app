import { dom } from '../dom/dom.js';
import { handleSearch } from '../controller/controller.js';

function handleSubmit() {
  const city = dom.input.value.trim();
  handleSearch(city);
  dom.input.value = '';
}

export function initEvents() {
  dom.btn.addEventListener('click', handleSubmit);
  dom.input.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleSubmit();
  });
}
