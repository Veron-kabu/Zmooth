export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <span className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-green"></span>
      <span className="ml-4 text-brand-green">Loading...</span>
    </div>
  )
}
