import Link from "next/link";

export default function Home(){
  return(
    <main className="p-10">
      <h1>TORQUE RC</h1>

      <nav className="flex gap-5">
        <Link href="/products">Products</Link>
        <Link href="/about">About</Link>
      </nav>
    </main>
  )
}