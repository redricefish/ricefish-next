export interface Project {
    title: string;
    description: string;
    link: string;
    image: string; // 画像パスを必須に変更（ない場合はプレイスホルダーを表示するため）
}

export const projects: Project[] = [
    {
        title: "Color Palette Designer",
        description: "直感的な操作で美しい配色を作成・分析できるデザイナー向けツール。スマホ・フルスクリーン対応。",
        link: "https://www.ricefish.com/color",
        image: "/images/color.png",
    },
    {
        title: "九星方位盤Pro",
        description: "九星気学を元に日々の方位盤を表示するiPad専用アプリ。年盤、月盤、日盤の確認や生年月日登録機能など。",
        link: "/blog/hogiban-pro",
        image: "/images/hogiban.png",
    },
    {
        title: "インコ玉",
        description: "ころころ転がるインコ玉。仲間をつなげて、敵をジャンプでやっつけるキュートなアクションゲーム。",
        link: "https://apps.apple.com/app/id385240071",
        image: "/images/inko.png",
    },
];
