export const metadata = {
    title: 'リニューアルしました',
    publishDate: '2026-01-07',
};

export default function Page() {
    return (
        <article className="prose dark:prose-invert max-w-none">
            <a href="/blog" className="no-underline text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 mb-8 inline-block">
                &larr; Back to Blog
            </a>

            <h1 className="text-3xl font-bold mb-6">リニューアルしました</h1>

            <p className="mb-8 leading-relaxed">
                Ricefish.comへようこそ。このサイトは <strong>Next.js (App Router)</strong> と <strong>Tailwind CSS</strong> を使ってリニューアルされました。
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">なぜリニューアルしたのか</h2>

            <p className="mb-4">
                以前のサイトは少し古くなっていたため、最新のWeb技術を使ってパフォーマンスとデザインを改善したいと考えました。
                新しいサイトでは以下の点にこだわっています：
            </p>

            <ul className="list-disc pl-6 mb-8 space-y-2">
                <li><strong>高速なページロード</strong>: Next.jsのパワーで爆速です。</li>
                <li><strong>ダークモード対応</strong>: OSの設定に合わせて自動で切り替わります。</li>
                <li><strong>シンプルなデザイン</strong>: コンテンツ（アプリ紹介）が主役のデザインにしました。</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">技術スタック</h2>

            <ul className="list-disc pl-6 mb-8 space-y-2">
                <li><a href="https://nextjs.org/" className="text-blue-600 hover:underline">Next.js</a></li>
                <li><a href="https://tailwindcss.com/" className="text-blue-600 hover:underline">Tailwind CSS</a></li>
                <li><a href="https://vercel.com/" className="text-blue-600 hover:underline">Vercel</a></li>
            </ul>

            <p>
                これから過去の記事も少しずつ移行しつつ、新しいアプリ開発の情報を発信していきます。
            </p>
        </article>
    );
}
