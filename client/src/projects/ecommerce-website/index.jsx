import React from 'react';
import { Routes, Route } from 'react-router-dom';
import EcoHome from './EcoHome';
import EcoProducts from './EcoProducts';
import EcoClothing from './EcoClothing';
import EcoElectronics from './EcoElectronics';
import EcoDryFruits from './EcoDryFruits';
import EcoCheckout from './EcoCheckout';

export default function EcommerceWebsite() {
  return (
    <Routes>
      <Route index element={<EcoHome />} />
      <Route path="eco-home" element={<EcoHome />} />
      <Route path="eco-products" element={<EcoProducts />} />
      <Route path="eco-clothing" element={<EcoClothing />} />
      <Route path="eco-electronics" element={<EcoElectronics />} />
      <Route path="eco-dryfruits" element={<EcoDryFruits />} />
      <Route path="eco-checkout" element={<EcoCheckout />} />
    </Routes>
  );
}

