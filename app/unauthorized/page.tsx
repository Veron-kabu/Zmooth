"use client"

import Link from "next/link"

export default function UnauthorizedPage() {
  return (
    <main className="min-h-screen grid place-items-center p-6 text-center">
      <div className="max-w-md space-y-4">
        <h1 className="text-2xl font-semibold text-red-500">Unauthorized</h1>
        <p className="text-sm text-white/70">
          You don&apos;t have permission to access this page. Please sign in with the correct role.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/login" className="px-4 py-2 rounded bg-brand-green text-brand-black font-medium">
            Go to Login
          </Link>
          <Link href="/" className="px-4 py-2 rounded border border-white/20">
            Home
          </Link>
        </div>
      </div>
    </main>
  )
}
