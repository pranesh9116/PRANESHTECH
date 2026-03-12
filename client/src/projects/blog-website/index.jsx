import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

/* ── Screens ── */
import BlogHome from './BlogHome';
import Lifestyle from './Lifestyle';
import BlogPost from './BlogPost';
import Archives from './Archives';
import TechToday from './TechToday';
import Culture from './Culture';
import WorldNews from './WorldNews';
import BlogLogin from './BlogLogin';

export default function BlogWebsite() {
  return (
    <Routes>
      <Route index element={<BlogHome />} />
      <Route path="home" element={<BlogHome />} />
      <Route path="lifestyle" element={<Lifestyle />} />
      <Route path="blog-post" element={<BlogPost />} />
      <Route path="archives" element={<Archives />} />
      <Route path="tech-today" element={<TechToday />} />
      <Route path="culture" element={<Culture />} />
      <Route path="world-news" element={<WorldNews />} />
      <Route path="login" element={<BlogLogin />} />
    </Routes>
  );
}
