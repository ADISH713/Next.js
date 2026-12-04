import Link from "next/link";

export default function CustomerLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-60 p-5">
                <h1>Customer Panel</h1>

                <nav className="flex flex-col gap-4">
                    <Link href="/customer">Dashboard</Link>
                    <Link href="/customer/orders">Orders</Link>
                    <Link href="/customer/profile">Profile</Link>
                </nav>
            </aside>

            <main className="flex-1 p-5">
                {children}
            </main>
        </div>
    );
}