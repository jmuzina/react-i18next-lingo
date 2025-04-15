import './App.css'
import "./i18n.js";

import { useTranslation } from "react-i18next";

function App() {
  const { t } = useTranslation();

  return (
    <div className="App">
      <header className="App-header">
        <h1>{t('page.home.title')}</h1>
        <p>{t('page.home.subtitle')}</p>
      </header>
    </div>
  )
}

export default App
