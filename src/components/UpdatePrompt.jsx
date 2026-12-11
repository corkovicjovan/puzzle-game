import { useRegisterSW } from 'virtual:pwa-register/react'

function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onOfflineReady() {
      console.log('App ready for offline use')
    },
  })

  const handleUpdate = () => {
    updateServiceWorker()
  }

  const handleDismiss = () => {
    setNeedRefresh(false)
  }

  if (!needRefresh) return null

  return (
    <div className="update-prompt">
      <div className="update-content">
        <span className="update-icon">✨</span>
        <div className="update-text">
          <strong>Update Available!</strong>
          <p>A new version is ready.</p>
        </div>
        <button className="update-btn" onClick={handleUpdate}>
          Update
        </button>
        <button className="update-dismiss" onClick={handleDismiss} aria-label="Dismiss">
          ×
        </button>
      </div>
    </div>
  )
}

export default UpdatePrompt
