# masa-portfolio

- React + Vite + TypeScript + CSS + Lucide を維持し、依存追加は必要な場合のみ承認を得る。
- 今回はユーザー指定により main を直接更新する。変更は小さくまとめ、PRを作成しない。
- npm ci、npm run lint、npm test、npm run build を確認する。GitHub Pages の公開前に CI が検証する。
- npm audit --audit-level=high を確認し、重大な問題は原因を調査する。強制更新はしない。
- 外部リンクは HTTPS、認証情報なし、新規タブには noopener noreferrer。秘密情報をコミットしない。
- セマンティックHTML、キーボード操作、コントラスト、ライト・ダーク、モバイル表示を維持する。
- GitHub Pages の base は /masa-portfolio/、Vercel は既定の / を維持する。
- CSPの変更は両環境で検証する。未実施の検証を成功と報告しない。
