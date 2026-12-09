# ROADMAP（上から順に。週1の自動更新で1つずつ進める）

各項目の（）内は、Googleの検索候補（suggestqueries.google.com、2026-11-26取得）で実際に出た語。記事のタイトルと見出しにその語を入れる。

1. ガイド：Claude Codeは無料で使える？（「claude code 無料」「claude code 無料で使う方法」「claude code 無料枠」「claude code 無料プラン」「claude code 無料 制限」、2026-12-10取得）… 公式の料金ページで、Claude Code を使えるプランと無料プランで使えるかを確認した事実だけ書く。SNSで話題の「他社の無料AIにつなぎ替えて使う」方法は、実際に答えるのはClaudeではないこと・入力が外部サービスを経由することを、仕組みとして説明する（特定のリポジトリを勧めない・名指しで批判しない）
2. ガイド：Claude Codeの設定ファイルの場所と一覧（「claude code 設定ファイル 場所」「claude code 設定ファイル 一覧」「claude code 設定 おすすめ」）… settings.json のスコープ
3. ガイド：プロンプトキャッシュとは・Claudeでの料金（「プロンプトキャッシュとは」「プロンプトキャッシュ claude」「プロンプトキャッシュ 時間」）… 5分・1時間、書き込み割増を含めた計算例
4. ガイド：Claude APIの無料枠と始め方（「claude api 料金 無料 枠」「claude api キー 使い方」）… 公式に無料枠の記載がなければ「ない」と書かず、確認できた事実だけ
5. 計算機：キャッシュ書き込み（5分1.25倍・1時間2倍）を任意で入れられるようにする
6. CLAUDE.md作成ツール：`.claude/rules/` の paths 付きルールファイルも作れるようにする

## 完了
- 計算機にGeminiの料金を追加（4 Carbon・4 Neon・4 Hydrogen・3.8 Flash・3.5 Flash-Lite、2026-12-03）。3.8 Flashは2027-01-01に値上げ予定なので、その週の照合で単価を更新する
- ガイド：Claude Codeの使用量・料金の確認方法（「claude code 使用量 確認」「claude code 料金確認」「claude code プラン確認」、2026-11-30）
- ガイド：Claude APIとClaude Codeの料金の違い（2026-11-26）
- ガイド：CLAUDE.mdとAGENTS.md・スキル・rulesの違い（「claude.md agents.md」「claude.md skills 違い」、2026-11-26）
- ガイド末尾に筆者のnote記事へのリンク（tools/note_links.py、deploy.sh で毎回更新）

## 守ること
- 料金・仕様は必ず公式ページで確認し、出典URLと確認日を載せる。確認できないものは載せない
- 新しい記事の題材は、Googleの検索候補で実際に出る語から選ぶ（取得コマンドは 自動更新手順.md）
- 公開前に `node tests/check.mjs` がすべてOK、公開後に `node tests/live.cjs` で本番確認
