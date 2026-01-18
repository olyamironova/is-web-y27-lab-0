import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import bridge from '@vkontakte/vk-bridge';

bridge.send('VKWebAppInit').catch((err) => console.warn('VK Bridge warning:', err));

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
