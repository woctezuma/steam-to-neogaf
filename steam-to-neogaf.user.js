// ==UserScript==
// @name        Steam to NeoGAF
// @namespace   https://github.com/woctezuma/steam-to-neogaf
// @version     3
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

  var activeToast = null;
  var toastTimer = null;

  function showToast(message, isError) {
    if (activeToast) {
      activeToast.remove();
    }
    if (toastTimer !== null) {
      clearTimeout(toastTimer);
    }

    var toast = document.createElement("div");
    toast.textContent = message;
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.setAttribute("aria-atomic", "true");
    toast.style.cssText =
      "position:fixed;bottom:72px;right:20px;box-sizing:border-box;max-width:calc(100vw - 40px);" +
      "background:" +
      (isError ? "#6b2737" : "#1b2838") +
      ";color:#fff;padding:10px 16px;border-radius:4px;font-family:sans-serif;font-size:14px;" +
      "z-index:99999;box-shadow:0 2px 8px rgba(0,0,0,0.4);";
    document.body.appendChild(toast);
    activeToast = toast;

    toastTimer = setTimeout(function () {
      toast.remove();
      if (activeToast === toast) {
        activeToast = null;
        toastTimer = null;
      }
    }, 3000);
  }

  var button = document.createElement("button");
  button.type = "button";
  button.textContent = "Copy NeoGAF BBCode";
  button.style.cssText =
    "position:fixed;bottom:20px;right:20px;background:#66c0f4;color:#1b2838;" +
    "border:0;border-radius:4px;padding:10px 16px;font-family:sans-serif;font-size:14px;" +
    "font-weight:bold;cursor:pointer;z-index:99999;box-shadow:0 2px 8px rgba(0,0,0,0.4);";
  document.body.appendChild(button);

  button.addEventListener("click", async function () {
    button.disabled = true;
    button.style.opacity = "0.6";

    try {
      if (
        typeof GM !== "undefined" &&
        typeof GM.setClipboard === "function"
      ) {
        await GM.setClipboard(forumPost);
      } else if (typeof GM_setClipboard === "function") {
        await GM_setClipboard(forumPost);
      } else {
        throw new Error("No supported clipboard API is available.");
      }
      showToast("Steam to NeoGAF: BBCode copied to clipboard!", false);
    } catch (error) {
      console.error("[Steam to NeoGAF] Could not copy BBCode:", error);
      showToast(
        "Steam to NeoGAF: Could not copy BBCode. Check clipboard permission.",
        true
      );
    } finally {
      button.disabled = false;
      button.style.opacity = "1";
    }
  });
})();
