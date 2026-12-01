import {BrowserRouter,Routes,Route,Navigate,} from 'react-router'

import { LanguageProvider } from './components/LanguageContext.jsx'
import Home from './pages/Home.jsx'
import CreativeStudio from './pages/CreativeStudio.jsx'
import MotionLab from './pages/MotionLab.jsx'

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/creative-studio" element={<CreativeStudio />} />
          <Route path="/motion-lab" element={<MotionLab />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
