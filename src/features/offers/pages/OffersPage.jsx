import { useEffect, useMemo, useState } from 'react'

import AppHeader from '../../../components/layout/AppHeader'
import CategoryChips from '../components/CategoryChips'
import HeroSearch from '../components/HeroSearch'
import OfferCard from '../components/OfferCard'
import AppFooter from '../../../components/layout/AppFooter'
import { getCategories, getHeroBanners, getOffers } from '../services/offers.api'


function OffersPage() {
  const [categories, setCategories] = useState([])
  const [offers, setOffers] = useState([])
  const [activeCategoryId, setActiveCategoryId] = useState('all')
  const [searchValue, setSearchValue] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [heroBanners, setHeroBanners] = useState([])

  useEffect(() => {
    async function loadInitialData() {
      try {
        setIsLoading(true)

        const [categoriesData, offersData, heroBannersData] = await Promise.all([
          getCategories(),
          getOffers(),
          getHeroBanners(),
        ])

        setCategories(categoriesData)
        setOffers(offersData)
        setHeroBanners(heroBannersData)
      } catch {
        setErrorMessage('تعذر تحميل العروض حالياً، يرجى المحاولة لاحقاً.')
      } finally {
        setIsLoading(false)
      }
    }

    loadInitialData()
  }, [])

  const filteredOffers = useMemo(() => {
    return offers.filter((offer) => {
      const matchesCategory =
        activeCategoryId === 'all' || offer.categoryId === activeCategoryId

      const query = searchValue.trim().toLowerCase()

      const matchesSearch =
        !query ||
        [
          offer.title,
          offer.partnerName,
          offer.categoryName,
          offer.discountText,
          offer.shortDescription,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query)

      return matchesCategory && matchesSearch
    })
  }, [offers, activeCategoryId, searchValue])

  const featuredOffers = filteredOffers.filter((offer) => offer.isFeatured)
  const regularOffers = filteredOffers.filter((offer) => !offer.isFeatured)

  return (
    <main className="service-shell">
      <AppHeader />
        <HeroSearch
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          banners={heroBanners}
        />

      <div className="service-container">
        <section className="ASFiltersBar">
          <CategoryChips
            categories={categories}
            activeCategoryId={activeCategoryId}
            onCategoryChange={setActiveCategoryId}
          />

          <button type="button" className="ASButton ASButton--secondary">
            تصفية النتائج
          </button>
        </section>

        {isLoading && (
          <section className="page-section">
            <p className="ASTextMuted">جاري تحميل العروض...</p>
          </section>
        )}

        {errorMessage && (
          <section className="page-section">
            <p className="ASErrorText">{errorMessage}</p>
          </section>
        )}

        {!isLoading && !errorMessage && (
          <>
            {featuredOffers.length > 0 && (
              <section className="page-section--compact">
                <div className="ASSectionHeader">
                  <h2>العروض المميزة</h2>
                </div>

                <div className="offers-grid">
                  {featuredOffers.map((offer) => (
                    <OfferCard key={offer.id} offer={offer} />
                  ))}
                </div>
              </section>
            )}

            <section className="page-section">
              <div className="ASSectionHeader">
                <h2>جميع العروض</h2>
                <span>{regularOffers.length} عرض متاح</span>
              </div>

              {regularOffers.length > 0 ? (
                <div className="offers-grid">
                  {regularOffers.map((offer) => (
                    <OfferCard key={offer.id} offer={offer} />
                  ))}
                </div>
              ) : (
              <div className="ASEmptyState">
                <img
                  className="ASEmptyState__icon"
                  src="/media/empty/empty-offers.png"
                  alt=""
                  aria-hidden="true"
                />

                <h3>لا توجد عروض حالياً</h3>
                <p>لم يتم العثور على عروض تطابق بحثك، تصفحوا عروضنا الاخرى وانتظرونا بالمزيد قريبًا.</p>
              </div>
              )}
            </section>
          </>
        )}
      </div>
     <AppFooter />
    </main>
  )
}

export default OffersPage