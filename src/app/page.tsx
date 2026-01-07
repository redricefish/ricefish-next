import Link from "next/link";
import { projects } from "@/data/projects";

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
            {projects.map((project) => (
              <div
                key={project.title}
                className="group relative border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
              >
                <div className="aspect-video w-full overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800 mb-4 border border-zinc-100 dark:border-zinc-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      // 画像がない場合のフォールバック（簡易的）
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  className="text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Details &rarr;
                </a>
              </div>
            ))}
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
