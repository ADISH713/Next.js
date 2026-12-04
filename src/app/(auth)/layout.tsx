export default function AuthLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="border rounded-lg p-10">
                <h1 className="text-2xl font-bold">
                    TORQUE RC Authentication
                </h1>

                {children}
            </div>
        </div>
    );
}