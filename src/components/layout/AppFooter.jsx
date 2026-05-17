const FOOTER_IMAGE = '/media/footer/jacaranda-footer.png'

function AppFooter() {
  return (
    <footer className="ASFooter">
      <div className="ASFooter__decoration" aria-hidden="true">
        <img className="ASFooter__image" src={FOOTER_IMAGE} alt="" />
      </div>

      <div className="ASFooter__container">
        <p className="ASFooter__text">
          جميع الحقوق محفوظة لأمانة منطقة عسير © 2026
        </p>
      </div>
    </footer>
  )
}

export default AppFooter