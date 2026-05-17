import { BrowserRouter, Routes, Route } from 'react-router-dom'

import OffersPage from '../features/offers/pages/OffersPage'
import OfferDetailsPage from '../features/offers/pages/OfferDetailsPage'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OffersPage />} />
        <Route path="/offer/:id" element={<OfferDetailsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter