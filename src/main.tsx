import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CARD_PATH } from './lib/cardUrl'
import { CardPage } from './pages/CardPage'
import { QrPage } from './pages/QrPage'
import './styles/index.css'

const isCard = window.location.pathname.replace(/\/$/, '') === CARD_PATH

createRoot(document.getElementById('root')!).render(
  <StrictMode>{isCard ? <CardPage /> : <QrPage />}</StrictMode>,
)
