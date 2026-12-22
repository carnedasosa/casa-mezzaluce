import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/manrope/wght.css';
import './styles/main.css';
import { createApp } from './app.js';
import { playIntro } from './components/loader.js';

playIntro();
createApp(document.getElementById('app'));
