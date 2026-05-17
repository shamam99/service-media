import { Download, Eye, FileText } from 'lucide-react'

function AttachmentCard({ attachment }) {
  return (
    <div className="ASAttachmentCard">
      <div className="ASAttachmentCard__file">
        <span className="ASAttachmentCard__icon">
          <FileText size={22} />
        </span>

        <div>
          <h3>{attachment.fileName}</h3>
          <p>{attachment.size}</p>
        </div>
      </div>

      <div className="ASAttachmentCard__actions">

        <a
          className="ASButton ASButton--primary"
          href={attachment.url}
          download
        >
          تحميل
          <Download size={16} />
        </a>
        <a
          className="ASButton ASButton--secondary"
          href={attachment.url}
          target="_blank"
          rel="noreferrer"
        >
          عرض
          <Eye size={16} />
        </a>
      </div>
    </div>
  )
}

export default AttachmentCard