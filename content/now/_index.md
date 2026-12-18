---
title: "近況"
description: "我最近在忙什麼、在聽什麼、在看什麼"
menu:
    main:
        weight: 3
        params:
            icon: clock
# 近況快照不會出現在文章列表、首頁、RSS、搜尋和隨機文章裡
cascade:
    - build:
          list: local
      target:
          kind: page
---

<!--
怎麼更新近況：
1. 在這個資料夾（content/now/）新增一個檔案，檔名用日期，例如 2027-01-20.md
2. 複製上一篇的格式，改 date、summary 和內文
3. 每個「## 標題」會變成一張卡片，標題數量隨意
最新日期的那篇會顯示在 /now/ 和首頁；舊的會自動變成「以前的近況」。
-->
