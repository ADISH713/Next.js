import Link from "next/link";

export default function AdminLayout({children}:{children:React.ReactNode}) {

  return (
    <div className="flex min-h-screen">
        <aside className="w-60 bg-gray-900 text-white p-5">
            <h2 className="text-xl font-bold">
                Admin Panel
            </h2>

            <nav className="flex flex-col gap-4 mt-5">
                <Link href="/admin">Dashboard</Link>
                <Link href="/admin/orders">Orders</Link>
                <Link href="/admin/users">Users</Link>
            </nav>
        </aside>

        <main className="flex-1 p-5">{children}</main>
    </div>
  );
}
