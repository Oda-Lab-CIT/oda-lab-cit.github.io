# 小田研究室 ホームページ

千葉工業大学 小田研究室の研究室ホームページ（GitHub Pages）．
ビルド不要の静的 HTML なので，HTML ファイルを直接編集して push（または GitHub 上で編集）すれば数分で反映されます．

## ファイル構成

| ファイル | 内容 |
| --- | --- |
| `index.html` / `en/index.html` | ホーム（研究テーマ・最新ニュース） |
| `research.html` / `en/research.html` | 研究紹介 |
| `members.html` / `en/members.html` | メンバー |
| `publications.html` / `en/publications.html` | 業績・ニュース |
| `assets/css/style.css` | デザイン（色は週報サイトと共通） |

日本語ページと英語ページは同じファイル名で対応しています．片方を更新したら，もう片方も更新してください．

## よくある更新

- **ニュースを追加**：`index.html` と `publications.html` の `<ul class="news">` の先頭に `<li><time>2027.04</time><span>本文</span></li>` を追加（英語版も）．
- **業績を追加**：`publications.html` の該当年度の `<ol class="pubs">` に `<li>` を追加．新しい年度は `<h3 class="year">` ごと追加．
- **メニュー（左上の三本線）の項目を変更**：全ページの `<nav class="sidebar">` 内の `<a>` を同じように編集．
- **CSS/JS を変えたら**：全ページの `style.css?v=9` / `menu.js?v=9` の数字を1つ上げる（ブラウザのキャッシュ対策）．
- **メンバーを更新**：`members.html` の `<div class="member">` を追加・削除．卒業生へ移す場合は掲載可否を本人に確認．

## 要確認のプレースホルダ

`<span class="todo">…</span>` で囲まれた部分は未確定の仮テキストです（画面上ではオレンジの点線で表示）．
確定したら span を外して本文に置き換えてください．残りは `grep -rn 'class="todo"' .` で確認できます．

## 掲載上の注意

個人情報（連絡先・顔写真など）や未公開の研究データは，本人・小田先生の了承なしに掲載しないでください．

## ローカルで確認

```bash
python3 -m http.server 8000
```

ブラウザで http://localhost:8000/ を開きます．

## 検索エンジン対策

**現在はテスト運用中のため，全ページに `<meta name="robots" content="noindex, nofollow">` を入れて検索に載らないようにしています．** 小田先生の了承後，この行を全ページから削除し，`robots.txt` の `Sitemap:` 行のコメントを外してください．

- `sitemap.xml` と `robots.txt` で Google にページ一覧を伝えています．ページを追加したら `sitemap.xml` にも追記してください．
- 各ページの `<title>` と `<meta name="description">` に「千葉工業大学」「小田研究室」「低温プラズマ科学研究室」を含めています．
- Google Search Console（https://search.google.com/search-console ）にサイトを登録すると，検索への登録状況を確認できます．
