import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.css';
import PersonProvider from './UseCon.jsx';
import { Provider } from 'react-redux';
import { store } from './redux/Store.jsx';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <PersonProvider>
    <>
    <App />
    </>
  </PersonProvider>,
  </Provider>
)
