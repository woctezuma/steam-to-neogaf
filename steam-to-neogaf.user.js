// ==UserScript==
// @name        Steam to NeoGAF
// @namespace   https://github.com/woctezuma/steam-to-neogaf
// @version     2
// @description Helper functions for formatting a linked image on NeoGAF
// @author      Wok
// @match       https://store.steampowered.com/app/*
// @grant       GM.setClipboard
// @grant       GM_setClipboard
// @run-at      document-end
// ==/UserScript==

(function () {
  "use strict";

  var urlSteamStore = "https://store.steampowered.com/app/";
  var urlSteamImageCDN =
    "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/";

  var href = window.location.href;
  var match = href.match(/app\/(\d+)/);

  if (!match) {
    console.warn("[Steam to NeoGAF] Could not extract game ID from URL:", href);
    return;
  }

  var gameID = match[1];

  var forumPost =
    '[URL="' +
    urlSteamStore +
    gameID +
    '/"][IMG]' +
    urlSteamImageCDN +
    gameID +
    "/header.jpg[/IMG][/URL]";

  if (typeof GM !== "undefined" && GM.setClipboard) {
    GM.setClipboard(forumPost);
  } else if (typeof GM_setClipboard !== "undefined") {
    GM_setClipboard(forumPost);
  }

  var toast = document.createElement("div");
  toast.textContent = "Steam to NeoGAF: BBCode copied to clipboard!";
  toast.style.cssText =
    "position:fixed;bottom:20px;right:20px;background:#1b2838;color:#c7d5e0;" +
    "padding:10px 16px;border-radius:4px;font-family:sans-serif;font-size:14px;" +
    "z-index:99999;box-shadow:0 2px 8px rgba(0,0,0,0.4);";
  document.body.appendChild(toast);
  setTimeout(function () {
    toast.remove();
  }, 3000);
})();
