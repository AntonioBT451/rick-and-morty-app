import { Navigate, Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import FavoritePage from './pages/FavoritePage';

function App() {
  return (
    <>
      <Routes>
        <Route path='/homePage' element={<HomePage />} />
        <Route path='/favorites' element={<FavoritePage />} />

        <Route path='*' element={<Navigate to='/homepage' replace/>} />
      </Routes>
    </>
  )
}

export default App;
