import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'

function HeroSearch({ searchValue, onSearchChange, banners = [] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const activeBanner = banners[activeIndex] || banners[0]

  useEffect(() => {
    if (banners.length <= 1) return undefined

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) =>
        currentIndex === banners.length - 1 ? 0 : currentIndex + 1
      )
    }, 6000)

    return () => window.clearInterval(intervalId)
  }, [banners.length])

  if (!activeBanner) {
    return null
  }

  return (
    <section className="ASHero" aria-label="مقدمة خدمة المزايا والعروض">
      <div className="ASHero__media" aria-hidden="true">
        <img
          className="ASHero__image"
          src={activeBanner.imageUrl}
          alt=""
        />
        <div className="ASHero__overlay" />
      </div>

      <div className="ASHero__content">
        <h1 className="ASHero__title">{activeBanner.title}</h1>

        <p className="ASHero__subtitle">{activeBanner.subtitle}</p>

        <div className="ASSearch">
          <Search size={20} className="ASSearch__icon" />
          <input
            className="ASSearch__input"
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="ابحث عن عرض أو جهة أو تصنيف..."
            aria-label="البحث في العروض"
          />
        </div>

        {banners.length > 1 && (
          <div className="ASHero__dots" aria-label="شرائح المقدمة">
            {banners.map((banner, index) => (
              <button
                key={banner.id}
                type="button"
                className={`ASHero__dot ${
                  index === activeIndex ? 'ASHero__dot--active' : ''
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`عرض الشريحة ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default HeroSearch