import { useTeaora } from '../context/TeaoraContext'

export function Toast() {
  const { toast } = useTeaora()
  return (
    <div className={`toast${toast ? ' show' : ''}`} id="toast" role="status" aria-live="polite">
      {toast ?? ''}
    </div>
  )
}