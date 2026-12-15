// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = ""; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u02: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u03: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u04: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u05: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u06: { youtube: "cHeKj9ZVOm4", mp4: "", duration: "14:10", sections: [47.9, 147.8, 231.1, 298.4, 418.8, 513.8, 592.5, 682.5], noVoice: "", short: "" },
  u07: { youtube: "zzaK7hgTW5Y", mp4: "", duration: "14:12", sections: [45.5, 105, 168.8, 297.1, 397.2, 484.1, 570.1, 662.1], noVoice: "", short: "" },
  u08: { youtube: "ET15xe8fnao", mp4: "", duration: "14:05", sections: [52.5, 103.5, 159.4, 250.4, 348.2, 403.8, 507.2, 653.2], noVoice: "", short: "" },
  u09: { youtube: "9XrI7NUtMYw", mp4: "", duration: "14:20", sections: [51.8, 131.2, 204.8, 299.4, 355.2, 475.6, 576.6, 681.2], noVoice: "", short: "" },
  u10: { youtube: "fsGH1BKxCDc", mp4: "", duration: "13:28", sections: [47.7, 110.5, 164.7, 266.9, 341.6, 430.9, 516.3, 635.5], noVoice: "", short: "" },
  u11: { youtube: "Y5pEjaokJ5Y", mp4: "", duration: "14:18", sections: [41.2, 125.6, 182.9, 279.8, 400.2, 524.1, 603.4, 696.8], noVoice: "", short: "" },
  u12: { youtube: "7u4VjHkteZo", mp4: "", duration: "14:11", sections: [48.5, 152.7, 232.1, 300.5, 390.3, 485.6, 596.5, 676.1], noVoice: "", short: "" },
  u13: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u14: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" }
};
