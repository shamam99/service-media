import { ArrowLeft } from 'lucide-react'

const PORTAL_URL = 'https://ars.gov.sa/'
const LOGO_URL = '/media/brand/OffersLogo.png'

function AppHeader() {
  return (
    <header className="ASHeader">
      <div className="ASHeader__container">
        <div className="ASHeader__brand">
          <img className="ASHeader__logoImage" src={LOGO_URL} alt="شعار المزايا والعروض" />

          <div>
            <h1 className="ASHeader__title">المزايا والعروض</h1>
            <p className="ASHeader__subtitle">أمانة منطقة عسير</p>
          </div>
        </div>

        <a
          className="ASHeader__portalLink"
          href={PORTAL_URL}
          target="_blank"
          rel="noreferrer"
        >
          العودة للبوابة
          <ArrowLeft size={18} />
        </a>
      </div>
    </header>
  )
}

export default AppHeader