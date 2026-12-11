// GameSpaceFragment 共通保存層
// 全ゲーム・マイページはこの部品を通して localStorage を読み書きする。
// データ形式を変えるときは VERSION を上げ、migrate に変換処理を足すこと。
(function (global) {
  "use strict";

  var VERSION = 1;
  var KEY = "gsf:save:v" + VERSION;

  function defaultData() {
    return {
      version: VERSION,
      player: {
        name: "",
        // キャラシ保管所からの取り込み結果を入れる場所（未実装）
        character: null
      },
      story: {
        flags: {}
      },
      // ゲームごとの記録: { [gameId]: { cleared: bool, bestScore: number|null, playCount: number, lastPlayedAt: string|null } }
      records: {}
    };
  }

  function migrate(data) {
    // 将来のバージョン変換はここに書く。今は v1 のみ。
    if (!data || typeof data !== "object") return defaultData();
    var base = defaultData();
    data.version = VERSION;
    data.player = Object.assign(base.player, data.player || {});
    data.story = Object.assign(base.story, data.story || {});
    if (!data.story.flags || typeof data.story.flags !== "object") data.story.flags = {};
    if (!data.records || typeof data.records !== "object") data.records = {};
    return data;
  }

  function load() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return defaultData();
      return migrate(JSON.parse(raw));
    } catch (e) {
      return defaultData();
    }
  }

  function save(data) {
    data.version = VERSION;
    global.localStorage.setItem(KEY, JSON.stringify(data));
    return data;
  }

  // 読み込み → 変更 → 保存をまとめて行う
  function update(mutator) {
    var data = load();
    mutator(data);
    return save(data);
  }

  function reset() {
    global.localStorage.removeItem(KEY);
    return defaultData();
  }

  function exportJson() {
    return JSON.stringify(load(), null, 2);
  }

  function importJson(text) {
    var data = migrate(JSON.parse(text));
    return save(data);
  }

  // ゲーム側が使う記録ヘルパー
  function recordPlay(gameId) {
    return update(function (data) {
      var r = data.records[gameId] || { cleared: false, bestScore: null, playCount: 0, lastPlayedAt: null };
      r.playCount += 1;
      r.lastPlayedAt = new Date().toISOString();
      data.records[gameId] = r;
    });
  }

  function recordClear(gameId, score) {
    return update(function (data) {
      var r = data.records[gameId] || { cleared: false, bestScore: null, playCount: 0, lastPlayedAt: null };
      r.cleared = true;
      if (typeof score === "number" && (r.bestScore === null || score > r.bestScore)) {
        r.bestScore = score;
      }
      r.lastPlayedAt = new Date().toISOString();
      data.records[gameId] = r;
    });
  }

  global.GSF = {
    VERSION: VERSION,
    load: load,
    save: save,
    update: update,
    reset: reset,
    exportJson: exportJson,
    importJson: importJson,
    recordPlay: recordPlay,
    recordClear: recordClear
  };
})(window);
