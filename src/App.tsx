import Header from './components/Header';
import Favorites from './pages/Favorites';
import Search from './pages/Search';
import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import { ToastContainer } from 'react-toastify';
import { FavoritesProvider } from './context/FavoritesContext';

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}


function App() {

  return (
    <>
       <BrowserRouter>
        <FavoritesProvider>
          <Routes>
          {/* Parent route contains the layout */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Search />} />
            <Route path="/favorites" element={<Favorites />} />
          </Route>

        </Routes>
        <ToastContainer />
        </FavoritesProvider>
    </BrowserRouter>
    </>
  )
}

export default App
