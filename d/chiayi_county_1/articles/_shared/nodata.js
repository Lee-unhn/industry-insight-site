/* nodata.js — 「無公開資料」區塊（純原生 JS）
   資料裡標 available:false 的區塊，頁面不估值、不留白，改畫「無公開資料」＋一句原因（≤24 字）。
   用法：NoData.fill(容器, "原因")；或 NoData.html("原因") 取得標記字串。 */
(function () {
  "use strict";
  var MAX_REASON = 24;
  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  /* title 預設「無公開資料」；資料其實有、只是還沒擷取時傳「待擷取」（兩者意思不同，不混用）。 */
  function html(reason, title) {
    var r = String(reason || "");
    if (r.length > MAX_REASON) r = r.slice(0, MAX_REASON);
    return '<div class="no-data"><b>' + esc(title || "無公開資料") + "</b>" + (r ? "<span>" + esc(r) + "</span>" : "") + "</div>";
  }
  function fill(el, reason, title) {
    if (!el) return;
    el.innerHTML = html(reason, title);
    el.hidden = false;
  }
  window.NoData = { html: html, fill: fill, MAX_REASON: MAX_REASON };
})();
