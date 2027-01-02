# The Garden After Us

人間が去ったあと、街は庭になる。

[入口](https://kei460.github.io/the-garden-after-us/) で写真にマウスを重ねるか、Tab キーで選ぶと、同じ場所の100年後を見られます。タッチ画面は写真左上の年で切り替えられます。[自由が丘駅](https://kei460.github.io/the-garden-after-us/jiyugaoka/)、[銀座四丁目交差点](https://kei460.github.io/the-garden-after-us/ginza/)、[日本橋](https://kei460.github.io/the-garden-after-us/nihonbashi/)、[六本木ヒルズ](https://kei460.github.io/the-garden-after-us/roppongi/) は2027年から始まります。

2127年から探索を始める場合は、[自由が丘駅](https://kei460.github.io/the-garden-after-us/jiyugaoka/?year=2127)、[銀座四丁目交差点](https://kei460.github.io/the-garden-after-us/ginza/?year=2127)、[日本橋](https://kei460.github.io/the-garden-after-us/nihonbashi/?year=2127)、[六本木ヒルズ](https://kei460.github.io/the-garden-after-us/roppongi/?year=2127)から場所を選んでください。

## 歩き方

WebGPU 対応の PC ブラウザで、グラフィックアクセラレーションを有効にし、キーボードとマウスでお楽しみください。WASD で歩き、Shift を押すたびに走る・歩くが切り替わります。Shift を離しても選んだ速さを保ち、移動キーを離すと減速して止まります。自由が丘駅では東横線の3・4番線ホームを歩けます。

- ドラッグか矢印キーで見回し、スクロールでズームします。右下の一覧から視点を選べます。
- T で2027年と2127年を往復し、R で今の年代のまま初期位置に戻ります。M で環境音、H で画面表示を切り替えます。初回の音はオンです。自動再生が制限されているときは最初の操作で音が鳴ります。
- 左上の「場所を選び直す」で入口に戻ります。

実在の街をもとにした非公式の創作です。素材ごとに利用条件が異なります。[自由が丘の出典とライセンス](site/jiyugaoka/third-party.txt)、[銀座の出典・改変表示](site/ginza/CREDITS.txt)、[日本橋の出典・改変表示](site/nihonbashi/CREDITS.txt)、[六本木ヒルズの出典・改変表示](site/roppongi/CREDITS.txt)、[六本木ヒルズで使用した Three.js のライセンス](site/roppongi/THREE-LICENSE.txt)、[車両の継承条件](site/ginza/models/cars/heritage.LICENSE.txt)、[歩行者モデルの表示](site/ginza/models/walk/NOTICE.md) を参照してください。入口の写真と共有画像は実際の描画から同一画角で撮影し、縮小・圧縮・組み合わせを行いました。

## Mac で確認する

公開用リポジトリ `the-garden-after-us/` の直下で実行します。配信対象は `site/` だけです。Node.js 24 と npm があれば、公開版の閲覧に開発用のコードや認証は不要です。管理用の Mac では親フォルダから `source .tools/env.sh` を実行して環境を読み込んでから移動できます。

```bash
cd the-garden-after-us
npm run validate
npm test
npm run preview
```

[ローカルの入口](http://127.0.0.1:4173/the-garden-after-us/) を開きます。ポートは `PORT=4174 npm run preview` のように変更できます。終了は Control+C です。

## クレジットを更新する

作品とライセンスのテキストから、JavaScript が無効でも読めるページを生成します。作品の更新・復旧で出典が変わったときや、トップの CSS、クレジットの CSS、生成処理を編集したときは、`npm run credits` を実行してから `npm run validate` で照合します。生成する6件の HTML は `site/credits/` にあり、体裁は同じフォルダの `credits.css` と `tools/credits.mjs` で調整します。

## 作品を更新する

管理者は Git、GitHub CLI、各参照元の読み取り権限も用意します。設定例は [tools/sources.example.json](tools/sources.example.json) です。実際の値は Git 管理外の `../.local/sources.json` に置きます。保存先を変更する場合はすべてのリポジトリの外を `GARDEN_LOCAL` に指定してください。`repo` は公開用リポジトリから見た相対パスか絶対パス、`source` は参照元ルートからビルド起点までの相対パス、`baseline` は最初に照合した完全なコミット SHA です。

```bash
npm run versions
npm run update:jiyugaoka
npm run update:ginza
npm run update:nihonbashi
npm run update:roppongi
npm run update:all
```

更新コマンドは必要な1つを選びます。選定済みの版に固定する場合は次の形です。変数には取得済みの完全な SHA を設定します。

```bash
npm run update:jiyugaoka -- --sha="$STATION_SHA"
npm run update:ginza -- --sha="$CROSSING_SHA"
npm run update:nihonbashi -- --sha="$BRIDGE_SHA"
npm run update:roppongi -- --sha="$ROPPONGI_SHA"
npm run update:all -- --jiyugaoka="$STATION_SHA" --ginza="$CROSSING_SHA" --nihonbashi="$BRIDGE_SHA" --roppongi="$ROPPONGI_SHA"
```

1. 直近の検証済み版、公開用 main、稼働中の Pages デプロイを照合します。`versions` は全リモートブランチを取得し、親子関係と差分の概要を出します。変更内容、統合状況、PR も確認してください。自由が丘は WebGPU 版が対象です。参照先の移行が必要なら `JIYUGAOKA_BRANCH`、`GINZA_BRANCH`、`NIHONBASHI_BRANCH`、`ROPPONGI_BRANCH` または候補の設定ファイルを指す `GARDEN_SOURCES` で一時指定し、検証済みになってから設定を変更します。
2. 更新は指定リモート上のコミットを一時展開し、公開用の導線とエラー案内を組み込み、ロックファイルどおりに `npm ci` と `npm run build` を実行します。既存の dist は利用しません。作品の比較資料と開発専用の表示は除外します。新規素材は出典を確認し、必要に応じて `tools/required.json`、`tools/adapt.mjs`、検査を見直します。
   自由が丘では作品側のカメラ設定を使い、開始時と R キーで復帰したときの構図を入口の画像と照合します。一時コピーに管理者の設定フォルダの `jiyugaoka-evening.patch` を適用し、Chrome で2027年の夕景の間接光を再計算します。差分が適用できなくなった場合は、夕景と2127年の昼光をそれぞれ確認し、差分を更新してください。
   日本橋は `quality/estuary/`、六本木ヒルズは `dist/` から収集します。画面表示中、読み込み中、エラー時の3つの戻り先とファビコンを揃え、六本木ヒルズの地形・湾岸・道路データ、表面素材、出典と Three.js のライセンスを検査します。
3. 一括更新では、全作品の準備と検査がそろうまで配信フォルダを変更しません。更新だけでは push されません。同じ成果物なら再公開も不要です。
4. `npm test`、`npm run validate`、`npm run preview` を実行します。PC、狭い画面、タッチ、Tab、往復フェード、動きを減らす設定、案内の Esc を確認します。トップの通信に作品データが含まれないことを確認します。各作品で起動、直接アクセス、再読込、各作品の開始年、歩行、視点、音、年代の往復、3・4番線の歩行範囲と列車、交差点と交通、日本橋の浅瀬と蓮、Shift 切替、読み込み表示、クレジット、入口への復帰を確認します。非対応時の案内、Console と Network も確認します。
5. 公開の依頼があるときは、差分、容量、素材条件、個人情報、非公開パス、対象外の作品を点検します。公開可能なファイルだけを明示的に stage し、`git diff --cached --stat` と内容を確認して main に commit し、`git push origin main` を実行します。公式 Actions が site のみを検査・配信します。手動実行は main の Pages ワークフローから行えます。

## 配信の照合と記録

`gh run list --workflow pages.yml --commit "$(git rev-parse HEAD)"` で該当の実行 ID を確認します。次の `RUN_ID` にはその値を指定します。

```bash
gh run watch "$RUN_ID" --exit-status
npm run record -- deployed "$RUN_ID"
npm run check:remote
```

`check:remote` は匿名の HTTPS で全配信ファイルを取得し、SHA-256 をローカル版と比較します。その後、未ログインのブラウザから上の操作と変更箇所を再確認します。実際に確認できた内容を `CHECKS` にまとめ、`npm run record -- verified "$CHECKS"` で正常版にします。失敗時は `npm run record -- failed "$REASON"` で記録します。記録に認証情報を含めないでください。

履歴は `../.local/releases.jsonl` に追記されます。`building` は準備中、`prepared` はローカル検査済み、`deployed` は公開済み、`verified` は配信照合と実機確認済み、`failed` は失敗です。1作品だけの更新でも全作品の版を保存します。時刻は UTC です。復旧には Git 履歴とこの記録を使うので、設定と履歴は非公開で保管します。

## 復旧する

最初に実際の配信状態と公開用 main を確認します。既に正常版が配信中なら巻き戻しは不要です。後続の変更や作業中の編集を上書きせず、以前に検証した版の中から該当箇所の内容が異なる直近の版を選びます。

```bash
npm run restore -- jiyugaoka
npm run restore -- ginza
npm run restore -- nihonbashi
npm run restore -- roppongi
npm run restore -- site
```

上から自由が丘のみ、銀座のみ、日本橋のみ、六本木のみ、全配信ファイルの復旧です。2作品・3作品だった時点への復旧は、当時の入口や写真も含めて `site` 単位で行います。必要な1つを実行し、`git diff --stat -- site` とプレビューで試せます。ツールや Git 履歴は保持されます。初回公開などで前の正常版がないときは停止します。

検証前の不具合版から戻すときだけ、公開中の問題のある SHA と HEAD が一致し、後続の更新がないことを確認したうえで `GARDEN_EXPECTED_HEAD="$BAD_SHA" npm run restore -- ginza "$GOOD_SHA"` のように、記録済みの完全な公開 SHA を明示します。復旧範囲を検証して新しいコミットとして配信し、上記と同じ照合と記録を行います。履歴の削除や force push は行いません。

## 作品を追加するとき

`site/index.html` に場所名、英語表記、相対リンク、タッチ用切替を含む article を追加し、`site/media/` に同じカメラの2年代の WebP を置きます。カードの折り返しと操作案内、クレジットを見直します。`site/場所名/` の直下に index.html を置き、ローカル設定と例、`tools/lib.mjs` の keys、ビルド変換、必須ファイル、入力検査、更新スクリプト、復旧テストに対象を追加します。新しい作品の追加前後で既存作品に意図しない変更がないことを確認してください。
