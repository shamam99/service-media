import { Link } from 'react-router-dom'

function formatDate(dateValue) {
  if (!dateValue) return ''

  return new Intl.DateTimeFormat('ar-SA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(dateValue))
}

function OfferCard({ offer }) {
  return (
    <article className="ASOfferCard">
      <div className="ASOfferCard__header">
        <div className="ASOfferCard__brand">
          <div className="ASOfferCard__logo">
            <img src={offer.logoUrl} alt={offer.partnerName} />
          </div>

          <div className="ASOfferCard__titleGroup">
            <h3 className="ASOfferCard__title">{offer.title}</h3>

            <span
              className={`ASBadge ASBadge--discount ${
                offer.isFeatured ? 'ASBadge--discountFeatured' : ''
              }`}
            >
              {offer.discountText}
            </span>
          </div>
        </div>

        <span className="ASBadge ASBadge--category">{offer.categoryName}</span>
      </div>

      <p className="ASOfferCard__description">{offer.shortDescription}</p>

      <div className="ASOfferCard__meta">
        <span>حتى {formatDate(offer.validTo)}</span>
      </div>

      <Link className="ASButton ASButton--primary ASOfferCard__button" to={`/offer/${offer.id}`}>
        عرض التفاصيل
      </Link>
    </article>
  )
}

export default OfferCard