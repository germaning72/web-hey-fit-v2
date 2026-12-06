// Punto de entrada: inicializa cada módulo de la página.
import { initProducts } from './products.js?v=14';
import { initQuemacel } from './quemacel.js?v=14';
import { initTicker, initHeader, initReveal, initNewsletter, initExtras } from './ui.js?v=14';
import { initLocator } from './locator.js?v=14';
import { initEvents } from './events.js?v=14';

initTicker();
initHeader();
initProducts();
initQuemacel();
initLocator();
initEvents();
initNewsletter();
initExtras();
initReveal();
