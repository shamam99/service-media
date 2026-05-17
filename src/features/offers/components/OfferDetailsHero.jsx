function OfferDetailsHero({ offer }) {
  return (
    <section className="ASDetailsHero">
      <div className="ASDetailsHero__logo">
        <img src={offer.logoUrl} alt={offer.partnerName} />
      </div>

      <div className="ASDetailsHero__content">

        <h1 className="ASDetailsHero__title">{offer.title}</h1>

        <span
          className={`ASBadge ASBadge--discount ${
            offer.isFeatured ? 'ASBadge--discountFeatured' : ''
          }`}
        >
          {offer.discountText}
        </span>
      </div>
    </section>
  )
}

export default OfferDetailsHero