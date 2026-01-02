type InfoStateProps = {
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

const InfoState = ({
  title,
  description,
  actionLabel,
  onAction,
}: InfoStateProps) => {
  return (
    <div className="status" role="status">
      <div>
        <h3>{title}</h3>
        {description ? <p>{description}</p> : null}
        {actionLabel ? (
          <button type="button" className="button secondary" onClick={onAction}>
            {actionLabel}
          </button>
        ) : null}
      </div>
    </div>
  )
}

export default InfoState
