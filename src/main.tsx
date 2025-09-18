import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../src/styles/global.css'
import { AppRouter } from './routes/AppRouter';
import { Provider } from 'react-redux';
import { presistor, store } from './store';
import { PersistGate } from 'redux-persist/integration/react';
import './services/axiosAPIConfig'

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
      <PersistGate loading={null} persistor={presistor} >
            <AppRouter/>
      </PersistGate>
  </Provider>
 )
