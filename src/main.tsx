import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import './index.css';
import Main from './pages/Main.tsx';
import Blog from './pages/Blog.tsx';
import Home from './pages/Home.tsx';
import { RefProvider } from './contexts/RefProvider.tsx';
import BlogPost from './pages/BlogPost.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <RefProvider>
        <Routes>
          <Route path='/' element={<Main />}>
            <Route path='/' element={<Home />} />
            <Route path='/blog' element={<Blog />} />
            <Route path='/blog/:slug' element={<BlogPost />} />
          </Route>
        </Routes>
      </RefProvider>
    </BrowserRouter>
  </StrictMode>,
);
