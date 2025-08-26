import { redirect } from "next/navigation"

export default function Home() {
  // Default entry: go to login and let role routing take over after auth
  redirect("/login")
}
