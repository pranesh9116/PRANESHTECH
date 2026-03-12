import React from 'react';
import { Routes, Route } from 'react-router-dom';
import BeautyHomePage from './BeautyHomePage';
import SkincareCollection from './SkincareCollection';
import MakeupCollection from './MakeupCollection';
import FragranceCollection from './FragranceCollection';
import BeautyCart from './BeautyCart';
import BeautyProfile from './BeautyProfile';
import BeautyJournal from './BeautyJournal';


export default function BeautyWebsite() {
  return (
    <Routes>
      <Route index element={<BeautyHomePage />} />
      <Route path="beauty-home" element={<BeautyHomePage />} />
      <Route path="skincare" element={<SkincareCollection />} />
      <Route path="makeup" element={<MakeupCollection />} />
      <Route path="fragrance" element={<FragranceCollection />} />
      <Route path="beauty-cart" element={<BeautyCart />} />
      <Route path="beauty-profile" element={<BeautyProfile />} />
      <Route path="beauty-journal" element={<BeautyJournal />} />
    </Routes>
  );
}
