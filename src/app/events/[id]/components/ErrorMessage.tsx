interface ErrorMessageProps {
  error: string
}

export default function ErrorMessage({ error }: ErrorMessageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-red-600 text-lg mb-2">Error</div>
        <div className="text-slate-700">{error}</div>
      </div>
    </div>
  )
}