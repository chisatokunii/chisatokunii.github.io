# Chisato Kunii's Link Tree

ナレーター・國井千聖のリンク集です。

- 公開 URL: https://chisatokunii.github.io/
- 公式サイト(別のサイト): https://chisato-kunii.com/
- 作り: HTML / CSS / JavaScript のみ(フレームワークや外部の読み込みは使っていません)
- 公開: GitHub Pages(main ブランチのルート)

## ファイル構成

```
.
├── index.html            # ページ本体(リンクはここに直接書く)
├── css/style.css         # 見た目とアニメーション
├── js/main.js            # ローディング演出(幕が開く窓)と背景の星
├── images/
│   ├── profile.webp            # プロフィール写真
│   ├── header-night-sky.webp   # 上の夜空
│   ├── app-icons.webp          # アプリのアイコンの絵
│   ├── radio-host.webp         # ラジオの絵
│   ├── microphone.webp         # マイクの絵
│   ├── colorful-shapes.webp    # 下の飾り(リンクにマウスを乗せたときの光にも使う)
│   ├── ogp.jpg                 # SNS で共有されたときの画像(1200x630)
│   ├── favicon.png             # ブラウザのタブのアイコン(48x48)
│   └── apple-touch-icon.png    # スマホのホーム画面のアイコン(180x180)
├── .github/workflows/
│   └── link-check.yml    # リンク切れの定期チェック(毎週月曜)
├── .gitignore
└── README.md
```

## ローディング演出について

ページを開くと、窓の幕が開く演出(約 7 秒)のあとにリンクが表示されます。表示されないことがないように、次の保険があります。

- JavaScript が無効なとき・`js/main.js` を読み込めなかったとき: 演出を出さず、最初からリンクを表示する
- 画像の読み込みが遅いとき: 待つのは最大 4 秒で、過ぎたら演出を始める
- JavaScript が途中で止まったとき: 15 秒後に CSS だけでローディング画面を消す
- OS で「動きを減らす」設定にしている人: 演出を出さず、アニメーションも止める

時間を変えるときは、`js/main.js` の先頭の数字(`WAIT_BEFORE_OPEN` など)を変えます。

## 更新のしかた

### リンクを追加・変更する
1. `index.html` を開き、`link-container` の中のリンクの一覧を探す
2. 既存のリンクを1つコピーして、URL と文字を書き換える
   - 外部サイトへのリンクには `target="_blank" rel="noopener noreferrer"` を付ける
3. ブランチを作ってコミットし、GitHub に push して Pull Request を作る。マージすると、数分で公開ページに反映される

### 画像を差し替える
- `images/` の同じファイル名で上書きする(サイズが変わる場合は、`index.html` の `width` と `height` も直す)
- 写真は webp 形式で、1 枚 200KB 以下を目安にする
- OGP 画像(`images/ogp.jpg`)は 1200x630、300KB 以下にする

### 更新するときの安全上の決まり
- リンクは `https://` で始まる正式な URL を書く(短縮 URL は使わない)
- 外部のスクリプトや埋め込み(アクセス解析、SNS の埋め込み、外部フォントなど)は追加しない。`index.html` の Content-Security-Policy で読み込みを止めている
- `style=` や `onclick=` などを HTML に直接書かない(CSS は `css/`、JS は `js/` に書く)
- 写真は位置情報などのメタデータを消してから置く
- パスワードや API キー、個人の住所・電話番号はコミットしない

### 手元で表示を確認する
```
python3 -m http.server 8000
```
を実行して、ブラウザで http://localhost:8000/ を開く。CSS や JS を変えたあとは、Cmd + Shift + R(Windows は Ctrl + Shift + R)で読み込み直す。

## 公開前の確認リスト

### 表示
- [ ] パソコンの幅で、レイアウトが崩れていない
- [ ] スマホの幅でも崩れていない(ブラウザの幅を縮めるか、開発者ツールのスマホ表示で見る)
- [ ] 幕が開く演出のあと、リンクが表示される
- [ ] 「動きを減らす」設定にすると、演出なしですぐリンクが表示される
  - Mac:システム設定 → アクセシビリティ → ディスプレイ →「視差効果を減らす」
  - Windows:設定 → アクセシビリティ → 視覚効果 →「アニメーション効果」をオフ
- [ ] Tab キーでリンクを選ぶと、白い枠が出る
- [ ] ブラウザの開発者ツールの Console に、赤いエラーが出ていない

### リンク
- [ ] すべてのリンクが正しい行き先で開く
- [ ] 外部リンクが新しいタブで開く
- [ ] URL が `https://` で始まり、短縮 URL を使っていない

### 画像
- [ ] 写真から位置情報などのメタデータが消えている(次のコマンドで何も出なければ OK)
  ```
  magick identify -format '%[EXIF:*]' images/profile.webp
  ```

### 公開後
- [ ] https://chisatokunii.github.io/ に変更が反映されている(push から数分かかる)
- [ ] SNS で URL を共有したとき、OGP 画像とタイトルが出る

## リンク切れの定期チェック

`.github/workflows/link-check.yml` が、毎週月曜 9:00(日本時間)に公開中のページを開き、ページ内のリンク・画像・CSS・JS・OGP の URL が開けるかを確かめます。

- リンク切れ(404・410・つながらない)があると失敗になり、GitHub からメールで知らせが届きます
- 403 などは、SNS が自動の確認を断っていることがあるので、警告だけにしています
- 手動で実行するとき:リポジトリの Actions タブ →「リンク切れの確認」→「Run workflow」
- リポジトリに 60 日間変更がないと、GitHub が定期実行を自動で止めます。止まったら Actions タブから再び有効にしてください
- 安全のため、外部の Action(`uses:`)は使わず、権限もすべて外しています(`permissions: {}`)
