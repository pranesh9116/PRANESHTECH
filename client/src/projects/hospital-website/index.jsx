import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HospHome from './HospHome';
import HospServices from './HospServices';
import HospFindCare from './HospFindCare';
import HospPortal from './HospPortal';
import HospReports from './HospReports';
import HospLocations from './HospLocations';

export default function HospitalWebsite() {
  return (
    <Routes>
      <Route index element={<HospHome />} />
      <Route path="hosp-home" element={<HospHome />} />
      <Route path="hosp-services" element={<HospServices />} />
      <Route path="hosp-findcare" element={<HospFindCare />} />
      <Route path="hosp-portal" element={<HospPortal />} />
      <Route path="hosp-reports" element={<HospReports />} />
      <Route path="hosp-locations" element={<HospLocations />} />
    </Routes>
  );
}

