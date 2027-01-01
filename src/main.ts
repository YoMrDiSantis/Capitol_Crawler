import { mount } from 'svelte';
import App from './App.svelte';
import './app.css';
import './dc-large.css';
import './phone.css';

mount(App, { target: document.getElementById('app')! });
