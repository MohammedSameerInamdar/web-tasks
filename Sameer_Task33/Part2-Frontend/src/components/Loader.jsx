import { useEffect, useState } from 'react'

// loading spinner, after a few seconds it explains why the free server is slow
function Loader() {
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="loader" role="status">
      <div className="spinner"></div>
      <p>Loading tasks...</p>
      {slow && (
        <p className="loader-note">
          The server is waking up (free hosting sleeps when it is not used). This can take up to a minute.
        </p>
      )}
    </div>
  )
}

export default Loader
