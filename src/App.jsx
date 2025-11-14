import s from './App.module.scss'
import './App.scss'
import { MainPage } from './components/pages/mainPage/MainPage.js';
import { ConfigProvider, theme } from 'antd';
import { BrowserRouter } from "react-router";

function App() {

  return (
    <div className={s.mainContainer}>
      <BrowserRouter>
        <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
          <MainPage />
        </ConfigProvider>
      </BrowserRouter>
    </div>
  )
}

export default App
