export const metadata = {
    title: '九星方位盤Pro',
    publishDate: '2019-10-15',
};

export default function Page() {
    return (
        <article className="prose dark:prose-invert max-w-none">
            <a href="/blog" className="no-underline text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 mb-8 inline-block">
                &larr; Back to Blog
            </a>

            <h1 className="text-3xl font-bold mb-6">九星方位盤Pro (iPad専用アプリ)</h1>

            <p className="mb-8 leading-relaxed">
                九星気学を元に日々の方位盤を表示するiPad専用アプリです。
                皆様のご意見を参考により細かく九星を調べることを出来るようにしました。
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">主な機能</h2>

            <h3 className="text-xl font-medium mb-3 mt-6">1. 各種方位盤の表示</h3>
            <p className="mb-4">
                本命星、月命星、日命星それぞれの年盤、月盤、日盤が表示出来ます。
                生年月日入力画面の星マーク部分（本命星、月命星、日命星）をタッチすると、それぞれを切り替えることが可能です。
            </p>

            <h3 className="text-xl font-medium mb-3 mt-6">2. 生年月日登録と運勢確認</h3>
            <p className="mb-4">
                生年月日、占う日を設定します。「登録」ボタンをタッチすると生年月日を登録する画面が出ます。「名簿」ボタンで登録した生年月日を選択できます。
                九星の位置から年運、月運、日運、☆の数で運勢を表示します（☆5で最高）。
            </p>

            <h3 className="text-xl font-medium mb-3 mt-6">3. 拡大・地図連携機能</h3>
            <p className="mb-4">
                方位盤をタッチすると拡大します。拡大すると「地図ボタン」と「登録位置ボタン」が表示されます。
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>地図ボタン</strong>: 地図表示へ切り替わります。</li>
                <li><strong>登録位置ボタン</strong>: 過去に登録した位置のメニューが出ます。</li>
            </ul>

            <h3 className="text-xl font-medium mb-3 mt-6">4. 吉方位・凶方位の表示</h3>
            <p className="mb-4">
                日盤をタッチすると拡大します。参考までに吉方位を黄色、凶方位を赤で表示しています。
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">ダウンロード</h2>
            <p>
                現在は配信を停止しているか、リンクが見つかりません。（※要確認）
            </p>
        </article>
    );
}
