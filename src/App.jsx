import { useEffect } from 'react';
import './App.css'
import Home from './pages/Home'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import NewsDetails from './component/NewsDetails';
import BookMarks from './component/Bookmarks';
import History from './component/History';
function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      document.body.classList.remove('dark-mode');
    } else {
      document.body.classList.add('dark-mode');
      if (!savedTheme) localStorage.setItem('theme', 'dark');
    }
  }, []);

  return (
    <>
      <div>
        <Router>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/bookmarks' element={<BookMarks />} />
            <Route path='/news/:id' element={<NewsDetails />} />
            <Route path='/history' element={<History />} />
          </Routes>
        </Router>
      </div>
    </>
  )
}

export default App
