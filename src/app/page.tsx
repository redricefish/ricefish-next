import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-zinc-50">
      <main className="max-w-4xl mx-auto px-6 py-20">
        <header className="mb-20">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
            Ricefish.com
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
            アプリ開発とデザインのポートフォリオ。
            <br />
            モバイルアプリやツール、日々の開発ログを公開しています。
          </p>
        </header>

        <section className="mb-20">
          <h2 className="text-2xl font-semibold mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-2">
            Apps & Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project Card: Color Palette Designer */}
            <div className="group relative border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
              <h3 className="text-lg font-bold mb-2">Color Palette Designer</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">
                直感的な操作で美しい配色を作成・分析できるデザイナー向けツール。
              </p>
              <div className="text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:underline">
                View Details &rarr;
              </div>
            </div>

            {/* Project Card: Kyusei Hogiban Pro */}
            <div className="group relative border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
              <h3 className="text-lg font-bold mb-2">九星方位盤Pro</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">
                日々の吉方位・凶方位をひと目で確認できる、高機能な方位盤アプリ。
              </p>
              <div className="text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:underline">
                View Details &rarr;
              </div>
            </div>

            {/* Project Card: Inko Tama */}
            <div className="group relative border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
              <h3 className="text-lg font-bold mb-2">インコ玉</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">
                かわいいインコたちと戯れる癒やしのカジュアルゲーム。
              </p>
              <div className="text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:underline">
                View Details &rarr;
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-2">
            Blog
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6">
            開発の裏話やアップデート情報、技術的なメモなど。
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
          >
            ブログを読む
          </Link>
        </section>
      </main>
    </div>
  );
}
