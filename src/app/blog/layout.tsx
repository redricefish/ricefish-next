export default function BlogLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-zinc-50">
            <div className="max-w-3xl mx-auto px-6 py-20">
                {children}
            </div>
        </div>
    );
}
