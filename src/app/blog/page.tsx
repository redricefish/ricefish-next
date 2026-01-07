import Link from 'next/link';

export const metadata = {
    title: 'Blog - Ricefish.com',
};

export default function BlogIndex() {
    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-zinc-50">
            <div className="max-w-3xl mx-auto px-6 py-20">
                <header className="mb-12">
                    <Link href="/" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 mb-6 inline-block">
                        &larr; Home
                    </Link>
                    <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
                    <p className="mt-4 text-zinc-600 dark:text-zinc-400">
                        開発ログ、アップデート情報、日々の雑記。
                    </p>
                </header>

                <div className="space-y-12">
                    {/* Sample Article Entry */}
                    <article className="group">
                        <Link href="/blog/hello" className="block">
                            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                                <h2 className="text-2xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    リニューアルしました
                                </h2>
                                <span className="text-sm text-zinc-500 shrink-0 mt-1 md:mt-0">
                                    2026-01-07
                                </span>
                            </div>
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                Ricefish.comをNext.jsで作り直しました。この記事はMarkdown (MDX) で書かれています。新しい技術スタックでの開発はとても快適です。
                            </p>
                            <div className="mt-4 text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:underline">
                                Read more &rarr;
                            </div>
                        </Link>
                    </article>

                    {/* Hogiban Pro Entry */}
                    <article className="group">
                        <Link href="/blog/hogiban-pro" className="block">
                            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                                <h2 className="text-2xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    九星方位盤Pro
                                </h2>
                                <span className="text-sm text-zinc-500 shrink-0 mt-1 md:mt-0">
                                    2019-10-15
                                </span>
                            </div>
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                九星気学を元に日々の方位盤を表示するiPad専用アプリの紹介と機能解説。
                            </p>
                            <div className="mt-4 text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:underline">
                                Read more &rarr;
                            </div>
                        </Link>
                    </article>
                </div>
            </div>
        </div>
    );
}
