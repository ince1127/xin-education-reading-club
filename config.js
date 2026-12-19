/* =========================================================
   心教育讀書會網站設定
   部署好 Google Apps Script 後，把「網頁應用程式網址」貼在下面引號裡。
   網址長得像：https://script.google.com/macros/s/一長串英數字/exec
   ========================================================= */
window.SITE_CONFIG = {
  // ① 貼上 Apps Script 網頁應用程式網址（留空時，上傳區會顯示「尚未設定」）
  UPLOAD_URL: "https://script.google.com/macros/s/AKfycbwZbJQ60St6NRZZM9z2FTXJ3cZ4VJyZRS8Xi94AbmMzBMebGotIgYMpRSiwTTR7cScZZQ/exec",

  // ② 本期資訊（想改文字直接改這裡）
  cycleName: "115年度",
  nextMeeting: { date: "2027-01-09", time: "09:00–12:00", place: "教專中心", online: "" },  // online：線上共學連結（可留空，主辦管理頁填的會優先）

  // ③ 上傳時可選的聚會日期（新增聚會就加一行）
  meetings: ["2027-01-09", "2026-12-13", "2026-10-17"],

  // ④ 單檔大小上限（MB），要和 Apps Script 的 MAX_MB 一致
  maxMB: 20
};
