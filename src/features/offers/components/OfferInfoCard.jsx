function OfferInfoCard({ title, children, variant = 'default' }) {
  return (
    <section className={`ASInfoCard ASInfoCard--${variant}`}>
      <div className="ASInfoCard__header">
        <h2>{title}</h2>
      </div>

      <div className="ASInfoCard__body">{children}</div>
    </section>
  )
}

export default OfferInfoCard