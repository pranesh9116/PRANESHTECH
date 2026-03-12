import React from 'react';
import { Routes, Route } from 'react-router-dom';
import REBuy from './REBuy';
import RERent from './RERent';
import RESell from './RESell';
import REPropertyDetails from './REPropertyDetails';
import REMortgage from './REMortgage';
import REProfile from './REProfile';

export default function RealEstate() {
  return (
    <Routes>
      <Route index element={<REBuy />} />
      <Route path="re-buy" element={<REBuy />} />
      <Route path="re-rent" element={<RERent />} />
      <Route path="re-sell" element={<RESell />} />
      <Route path="re-property" element={<REPropertyDetails />} />
      <Route path="re-mortgage" element={<REMortgage />} />
      <Route path="re-profile" element={<REProfile />} />
    </Routes>
  );
}

