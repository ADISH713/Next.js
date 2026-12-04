export default function AdminTemplate({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="border p-5">
            {children}
        </div>
    );
}