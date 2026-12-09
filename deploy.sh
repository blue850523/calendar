#!/usr/bin/env sh

# 發生錯誤時終止
set -e

# 產生靜態網頁
npm run generate

# 進入 Nuxt 預設的靜態檔案輸出目錄
cd .output/public

# 如果之前有 .git 先刪掉
rm -rf .git

# 加上 .nojekyll 檔案（非常重要！避免 GitHub Pages 忽略底線開頭的 _nuxt 資料夾）
touch .nojekyll

# 解決 SPA 模式在子路由重新整理會 404 的問題
cp index.html 404.html

# 初始化 git 並提交
git init
git checkout -b main
git add -A
git commit -m 'deploy'

# 部署到 https://blue850523.github.io/calendar
git push -f git@github.com:blue850523/calendar.git main:gh-pages

cd -