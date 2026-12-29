/** Entry point: hands the feature data to <cw-app>. */
import { categories } from './data/categories.js';
import { features } from './data/index.js';
import './components/cw-app.js';

const app = document.querySelector('cw-app');
app?.setData(categories, features);
