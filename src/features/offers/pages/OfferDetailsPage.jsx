import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Download, Info, Tag } from 'lucide-react'

import AppHeader from '../../../components/layout/AppHeader'
import AppFooter from '../../../components/layout/AppFooter'
import AttachmentCard from '../components/AttachmentCard'
import OfferDetailsHero from '../components/OfferDetailsHero'
import OfferInfoCard from '../components/OfferInfoCard'
import { getOfferById } from '../services/offers.api'

function formatDate(dateValue) {
  if (!dateValue) return '-'

  return new Intl.DateTimeFormat('ar-SA-u-ca-gregory', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(dateValue))
}

function OfferDetailsPage() {
  const { id } = useParams()

  const [offer, setOffer] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function loadOffer() {
      try {
        setIsLoading(true)

        const offerData = await getOfferById(id)

        if (!offerData) {
          setErrorMessage('العرض غير موجود.')
          return
        }

        setOffer(offerData)
      } catch {
        setErrorMessage('تعذر تحميل تفاصيل العرض حالياً.')
      } finally {
        setIsLoading(false)
      }
    }

    loadOffer()
  }, [id])

  const firstAttachment = offer?.attachments?.[0]

  return (
    <main className="service-shell">
      <AppHeader />

      <div className="service-container">
        <div className="ASDetailsTopbar">
          <Link className="ASBackLink" to="/">
            العودة إلى العروض
            <ArrowLeft size={18} />
          </Link>
        </div>

        {isLoading && (
          <section className="page-section">
            <p className="ASTextMuted">جاري تحميل تفاصيل العرض...</p>
          </section>
        )}

        {errorMessage && (
          <section className="page-section">
            <p className="ASErrorText">{errorMessage}</p>
          </section>
        )}

        {!isLoading && !errorMessage && offer && (
          <section className="ASDetailsLayout">
            <aside className="ASDetailsSide">
              <OfferInfoCard title="تفاصيل العرض" icon={<CalendarDays size={22} />}>
                <div className="ASDetailsList">
                  <div className="ASDetailsDateBlock">
                    <CalendarDays size={24} className="ASDetailsList__icon ASDetailsList__icon--calendar" />

                    <div className="ASDetailsDateBlock__content">
                      <p>
                        <span>من:</span>
                        <strong>{formatDate(offer.validFrom)}</strong>
                      </p>

                      <p>
                        <span>إلى:</span>
                        <strong>{formatDate(offer.validTo)}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="ASDetailsCategoryBlock">
                    <Tag size={24} className="ASDetailsList__icon ASDetailsList__icon--tag" />

                    <span className="ASBadge ASBadge--category ASDetailsCategoryBlock__badge">
                      {offer.categoryName}
                    </span>
                  </div>
                </div>
              </OfferInfoCard>

              <OfferInfoCard
                title="كيفية الاستفادة من العرض"
                icon={<Info size={22} />}
                variant="info"
              >
                <p>{offer.usageInstructions}</p>
              </OfferInfoCard>

              {firstAttachment && (
                <a
                  className="ASButton ASButton--primary ASDetailsDownload"
                  href={firstAttachment.url}
                  download
                >
                  تحميل العرض
                  <Download size={18} />
                </a>
              )}
            </aside>

            <div className="ASDetailsMain">
              <OfferDetailsHero offer={offer} />

              <OfferInfoCard title="وصف العرض">
                <p>{offer.description}</p>
              </OfferInfoCard>

              {offer.attachments?.length > 0 && (
                <OfferInfoCard title="المرفقات">
                  <div className="ASAttachmentsList">
                    {offer.attachments.map((attachment) => (
                      <AttachmentCard key={attachment.id} attachment={attachment} />
                    ))}
                  </div>
                </OfferInfoCard>
              )}
            </div>
          </section>
        )}
      </div>

      <AppFooter />
    </main>
  )
}

export default OfferDetailsPage