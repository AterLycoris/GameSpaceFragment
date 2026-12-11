// GameSpaceFragment テーマ（画面設定）
// 既定は白背景（light）。ナイトモード（dark）はプレイヤーが切り替える。
// 選択は localStorage に保存され、全ページ・全ゲームで共有される。
// ちらつき防止のため、各ページの <head> で読み込むこと。
(function (global) {
  "use strict";

  var KEY = "gsf:theme";

  function get() {
    try {
      return global.localStorage.getItem(KEY) === "dark" ? "dark" : "light";
    } catch (e) {
      return "light";
    }
  }

  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    // トグルボタンの表示を現在のテーマに合わせる
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    buttons.forEach(function (btn) {
      var isDark = theme === "dark";
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.textContent = isDark ? "ライトモード" : "ナイトモード";
    });
    var radios = document.querySelectorAll('input[name="gsf-theme"]');
    radios.forEach(function (radio) {
      radio.checked = radio.value === theme;
    });
  }

  function set(theme) {
    theme = theme === "dark" ? "dark" : "light";
    try {
      global.localStorage.setItem(KEY, theme);
    } catch (e) { /* 保存できなくても表示は切り替える */ }
    apply(theme);
    return theme;
  }

  function toggle() {
    return set(get() === "dark" ? "light" : "dark");
  }

  // 読み込み直後に適用（head 内で実行される）
  document.documentElement.setAttribute("data-theme", get());

  document.addEventListener("DOMContentLoaded", function () {
    apply(get());
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", toggle);
    });
    document.querySelectorAll('input[name="gsf-theme"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        if (radio.checked) set(radio.value);
      });
    });
  });

  global.GSFTheme = { get: get, set: set, toggle: toggle };
})(window);
