import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RstHome from './RstHome';
import RstMenu from './RstMenu';
import RstReservations from './RstReservations';
import RstOrdering from './RstOrdering';
import RstContact from './RstContact';
import RstLogin from './RstLogin';

export default function Restaurant() {
  return (
    <Routes>
      <Route index element={<RstHome />} />
      <Route path="rst-home" element={<RstHome />} />
      <Route path="rst-menu" element={<RstMenu />} />
      <Route path="rst-reservations" element={<RstReservations />} />
      <Route path="rst-ordering" element={<RstOrdering />} />
      <Route path="rst-contact" element={<RstContact />} />
      <Route path="rst-login" element={<RstLogin />} />
    </Routes>
  );
}

