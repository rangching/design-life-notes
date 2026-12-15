// 由 tools/build_content.py 產生，請改 learning_site_src/ 與 research/claims/，不要手改本檔
window.SERIES = {
 "title": "設計人生：29 本書的人生設計課",
 "short": "設計人生",
 "brand": "設計人生<span class=\"long\"> 學習網頁</span>",
 "storeKey": "progress-series-643067",
 "heroTitle": "29 本書，<span class=\"hl\">設計你的人生</span>",
 "lead": "每一集先答三題、看影片、動手算，再答一次。書的觀點和研究證據分開標示。",
 "heroLabel": "人生週數方格：滑動年齡看已經過了幾週",
 "description": "《設計人生：29 本書的人生設計課》學習網頁：時間、金錢、學習、長壽、意義，每一條主張標示證據級別與參考文獻。",
 "footer": "本站整理書中觀點與公開研究，不提供醫療、心理或投資建議。內容核對日：2026-12-16。",
 "routeIntro": "建議照 EP01 → EP14 的順序：先把時間和金錢的基本盤想清楚，再升級大腦與身體、做內在功課，最後面對生命與科技的大問題。",
 "phases": [
  {
   "id": 1,
   "name": "第一階段｜生活基本盤",
   "range": "EP1–EP4",
   "desc": "時間、決定與金錢"
  },
  {
   "id": 2,
   "name": "第二階段｜升級大腦與身體",
   "range": "EP5–EP8",
   "desc": "學習、心流、生活駭客與長壽"
  },
  {
   "id": 3,
   "name": "第三階段｜內在修煉",
   "range": "EP9–EP12",
   "desc": "人際、斯多葛、意義與蘇東坡"
  },
  {
   "id": 4,
   "name": "第四階段｜終極命題與時代倫理",
   "range": "EP13–EP14",
   "desc": "好好告別、科技與人性"
  }
 ]
};
window.UNITS = [
 {
  "no": 1,
  "id": "u01",
  "phase": 1,
  "tier": "Tier 1｜時間的基本盤",
  "title": "你只有四千週",
  "hook": "如果一輩子只有四千多週，你打算把哪幾週花在哪裡？",
  "tags": "時間、有限性、精要主義、專注、AI 省時",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "你的人生有幾週"
   },
   {
    "t": 112,
    "title": "越有效率，越忙"
   },
   {
    "t": 225,
    "title": "大腦的硬限制"
   },
   {
    "t": 337,
    "title": "取捨的藝術"
   },
   {
    "t": 450,
    "title": "為什麼停不下來"
   },
   {
    "t": 562,
    "title": "理性檢查"
   },
   {
    "t": 675,
    "title": "AI 真的替我們省時間嗎"
   },
   {
    "t": 787,
    "title": "少做，但做對"
   }
  ],
  "formula": "\\text{人生週數}\\approx\\dfrac{\\text{歲數}\\times 365.25}{7}",
  "pre": [
   {
    "q": "你認為一個人活到平均壽命，大約有幾週？",
    "a": "以臺灣 114 年平均壽命 81.27 歲估算，約 4,241 週。這是出生時預期壽命的統計，不是個人預測。"
   },
   {
    "q": "做事變快之後，忙碌感會不會自然下降？",
    "a": "不一定。書中認為更有效率常引來更多任務與期待；研究上時間管理和福祉有中度相關，但省下的時間會不會留給自己，要看你怎麼決定。"
   },
   {
    "q": "AI 幫你做事，一定省時間嗎？",
    "a": "要看任務與人。寫作與客服實驗省時，但也有熟手開發者實測反而變慢的初步研究，而且自覺省時不等於實際省時。"
   }
  ],
  "terms": [
   {
    "zh": "效率陷阱",
    "en": "efficiency trap",
    "m": "",
    "d": "效率提高只帶來更多任務與更高期待，仍然覺得時間不夠。"
   },
   {
    "zh": "規劃謬誤",
    "en": "planning fallacy",
    "m": "",
    "d": "預估完成時間時傾向低估，即使知道以前常超時。"
   },
   {
    "zh": "注意力殘留",
    "en": "attention residue",
    "m": "",
    "d": "切換任務後，部分注意力還停在上一件未完成的事。"
   },
   {
    "zh": "機會成本",
    "en": "opportunity cost",
    "m": "",
    "d": "把時間花在這裡，就不能花在別處的那部分代價。"
   },
   {
    "zh": "冪律分布",
    "en": "power law",
    "m": "",
    "d": "少數人或少數項目貢獻極大比例結果的重尾分布。"
   },
   {
    "zh": "享樂適應",
    "en": "hedonic adaptation",
    "m": "",
    "d": "對好事壞事的情緒，會隨時間回到接近原本的水準。"
   }
  ],
  "practice": {
   "intro": "用自己的數字算一次。週數＝歲數 × 365.25 ÷ 7。",
   "items": [
    {
     "q": "活到 81.27 歲，大約有幾週？（四捨五入到整數）",
     "a": 4241,
     "tol": 3,
     "hint": "81.27 × 365.25 ÷ 7"
    },
    {
     "q": "你今年 30 歲、活到 81 歲，剩下大約幾週？",
     "a": 2661,
     "tol": 3,
     "hint": "(81 − 30) × 365.25 ÷ 7"
    },
    {
     "q": "一個任務你預估要 4 小時，照書中建議加 50% 緩衝，該排幾小時？",
     "a": 6,
     "tol": 0.01,
     "hint": "4 × 1.5（50% 是作者建議，沒有實驗依據）"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "時間管理的目標不是塞進更多事，而是選擇少數重要的事，並接受其餘做不到。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>自我耗竭（意志力像肌肉會用完）在多實驗室重複研究中沒有得到支持，決策疲勞的經典研究也有爭議，不能說「意志力會用完」（第 19、20 條）。</li><li>選擇過載的統合分析結論不一致，不能說「選擇越多越糟」（第 18 條）。</li><li>「80／20」只是比喻；少數貢獻大部分的重尾分布有證據，比例不固定（第 24 條）。</li><li>時間管理並不是沒用，它和表現、福祉有中度相關，但是相關不代表因果（第 31 條）。</li><li>50% 緩衝、同時三個專案、90 分門檻都是作者的經驗法則，沒有實驗依據（第 4、9、10 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集提到長工時與健康的統計，是一般衛教，不是個人醫療建議；如有健康疑慮請諮詢醫師。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Burkeman）：人活到約 80 歲只有大約四千週，這個短得驚人的數字是重新看待時間的起點。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕四千週是取整的說法，實際換算見 第 25 條。</div></li><li value=\"2\">作者認為（Burkeman）：機械鐘與工業革命把時間變成可買賣、可管理的資源，人從「活在時間裡」變成「使用時間」，焦慮隨之而來。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">歷史敘事，書中未提供可量測的實證；〔理性檢查〕：前現代人是否真的比較不焦慮，史學界有爭議。</div></li><li value=\"3\">作者認為（Burkeman）：提高效率只會引來更多任務與更高期待（效率陷阱），無法換來「足夠的時間」。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕書中以軼事論述；時間管理整體是否有效，見 第 31 條。</div></li><li value=\"4\">作者認為（Burkeman）：待辦事項永遠多於時間，關鍵是有意識地決定忽略什麼：限制同時進行的專案數（書中建議上限三項）、先支付時間給自己、接受「夠好」。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">「三項」是作者經驗建議，沒有實驗依據。</div></li><li value=\"5\">作者認為（Burkeman）：注意力就是人生，注意力經濟把我們的專注轉成憤怒與消費；而分心往往來自想逃避重要事物帶來的無力感（親密干擾者）。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕「內在逃避」是詮釋，不是實驗結論；相關研究見 第 17 條、第 23 條。</div></li><li value=\"6\">作者認為（Burkeman）：現代人有「閒暇厭惡」，連休息都要證明有用；真正的休息應投入沒有終點目標的活動（如純粹的嗜好）。書中引用現代統計，男性平均每日約有 5 小時休閒。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">休閒時數的最新官方數據見 第 29 條。</div></li><li value=\"7\">作者認為（Burkeman）：我們從未真正「擁有」未來；雪梨歌劇院原預留 4 年、實際花 14 年，被書中用來說明霍夫斯塔特定律（事情總比預期更久，即使已考慮此定律）。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">案例為書中轉述；規劃謬誤的實證見 第 13 條。</div></li><li value=\"8\">作者認為（McKeown）：努力與成果不是一比一，少數事物（關鍵少數）貢獻絕大部分價值，應花更多時間分辨，再大幅削減其餘。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕80／20 是經驗法則，不是定律；個人績效的重尾分布見 第 24 條。</div></li><li value=\"9\">作者認為（McKeown）：無法兼得一切，必須取捨；用「90 分法則」給選項打分，低於 90 分者一律淘汰，並學會優雅地說不。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">90 分門檻是作者的經驗法則；〔理性檢查〕選項太少時過嚴篩選可能漏掉好選項。</div></li><li value=\"10\">作者認為（McKeown）：預估時間要加 50% 緩衝，因為人即使做過相同任務仍會低估所需時間（規劃謬誤）。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">規劃謬誤本身有實證（第 13 條）；「50%」這個比例是作者建議，沒有實驗依據，可依任務類型調整。</div></li><li value=\"11\">作者認為（McKeown）：被迫做越多選擇，判斷品質越差（決策疲勞），並引用 2011 年假釋法官研究為例。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕該研究的詮釋與自我耗竭理論都有重大爭議，見 第 19 條、第 20 條。</div></li><li value=\"12\">作者認為（Burkeman）：引用哈佛吉爾伯特與艾伯特 2002 年的海報實驗，說明人面對可反悔的選擇時，對結果的滿意度反而較低；不可逆的承諾使人更快適應並更滿意。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">原研究為 Gilbert 與 Ebert（2002）。〔理性檢查〕實驗情境是單次海報選擇，不能直接類推到人生大事。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"13\">規劃謬誤：人們預測自己完成任務的時間時，傾向低估，即使知道過去類似任務都超時；原因之一是只看當前計畫情境、忽略過去的實際經驗。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[3]</small><div class=\"note-est\">多為實驗室與學生樣本；效果量因任務而異。</div></li><li value=\"14\">工作記憶容量有限：整合多項實驗後，估計一次能同時保持的資訊約為 4 個組塊（chunks），而不是舊說的 7 個。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[4]</small><div class=\"note-est\">「4」是平均估計，會隨組塊定義與測量方式變動（摘要稱約三到五個）。</div></li><li value=\"15\">任務切換有成本：在不同任務之間切換時，反應變慢且更易出錯；被打斷後回到原任務也需要額外時間，並伴隨更高的壓力與挫折感。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5] [6] [7]</small><div class=\"note-est\">切換成本多在毫秒到秒的尺度，實驗室結果推到真實職場要保守；Mark et al. 為現場與實驗室混合研究。</div></li><li value=\"16\">注意力殘留：從一項未完成的任務切換到另一項時，部分注意力仍停在前一項，使新任務表現變差，尤其前一項任務未完成時。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[8]</small><div class=\"note-est\">為少數實驗，尚缺大型獨立重複；請以「相關證據」呈現。</div></li><li value=\"17\">手機通知本身（不必拿起手機）就會干擾需要專注的作業，其干擾程度與實際使用手機通話或傳訊相近。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[9]</small><div class=\"note-est\">實驗室短時作業，樣本為大學生；不代表長期專注力下降。</div></li><li value=\"18\">選擇過載的證據不一致：2010 年統合分析（50 個實驗、63 個條件）發現平均效果幾乎為零但變異很大；2015 年另一統合分析（99 個觀察、N = 7,202）則指出，選項組合複雜、任務困難、偏好不確定、目標為省力時較易出現過載。結論：多選項並非總是有害。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[10] [11]</small><div class=\"note-est\">兩篇統合分析結論不同，屬學界尚未定論的爭議。</div></li><li value=\"19\">決策疲勞的爭議：2011 年研究報告假釋裁決的有利比例在每個決策時段內由約 65% 降到接近零、休息後回升；但同年有學者指出案件排序等混淆因素，原作者另有回覆，因果詮釋至今有爭議。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[12] [13] [14]</small><div class=\"note-est\">觀察性研究，只能說相關；詮釋有爭議，不可當作「意志力會用完」的證據。</div></li><li value=\"20\">自我耗竭（意志力像肌肉會用完）在大型預先註冊重複實驗中未被支持：2016 年 23 個實驗室（N = 2,141）的效果量小且信賴區間含零；2021 年 36 個實驗室（N = 3,531）的預先註冊分析 d = 0.06，不顯著。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[15] [16]</small><div class=\"note-est\">不代表疲勞或動機不影響表現，只是「自我耗竭」這個特定理論與作業範式缺乏穩固證據。</div></li><li value=\"21\">享樂適應：人對好事與壞事的情緒反應會隨時間回到基線附近，但不是所有事件都完全適應；早期彩券得主研究是經典起點，後續縱貫研究顯示基線並非固定。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[17] [18]</small><div class=\"note-est\">1978 年原研究樣本很小，結論已被後續研究修正，只當作概念起源。</div></li><li value=\"22\">機會成本忽略：人在決策時常不主動考慮「花在這裡就不能花在別處」；一旦被提醒替代用途，行為才會改變。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[19]</small><div class=\"note-est\">消費情境實驗，時間機會成本的證據較少。</div></li><li value=\"23\">閒暇厭惡：兩個實驗顯示，人討厭無所事事，需要「正當理由」才願意忙；被迫忙碌的人反而比閒著的人快樂。另有 11 項研究顯示，許多人寧可電擊自己也不願獨處 6 至 15 分鐘。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[20] [21]</small><div class=\"note-est\">Wilson 2014 的電擊實驗後續有評論與重複研究質疑其詮釋（例如參與者好奇心、樣本為少數自願者）；請當作「有爭議的發現」，不要說人類普遍如此。</div></li><li value=\"24\">個人績效並非常態分布：分析 5 項研究、198 個樣本、633,263 位研究者、演藝人員、政治人物與運動員後，績效呈冪律（重尾）分布，少數人貢獻極大比例的產出。這支持「關鍵少數」的直覺，但「剛好 80／20」只是比喻。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[22]</small><div class=\"note-est\">研究對象多為績效易計量的產出（論文、獎項、得分），不能直接類推到每種工作或個人的時間分配。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"25\">人生週數的真實算法：內政部 114 年簡易生命表（2026 年 8 月公布），國人平均壽命 81.27 歲（男 77.93、女 84.75），換算約 4,241 週（男約 4,066、女約 4,422）；WHO 全球 2023 年出生時預期壽命 73.3 歲，約 3,825 週。「四千週」是取整說法（80 歲約 4,174 週、90 歲約 4,696 週）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[23] [24]</small><div class=\"note-est\">平均壽命是「出生時預期壽命」的期間統計，不是個人預測；週數 = 歲數 × 365.25 ÷ 7，四捨五入。資料截至 2026 年。</div></li><li value=\"26\">臺灣工時：主計總處統計，114 年工業及服務業受僱員工每人每月總工時平均 168.9 小時（年化約 2,027 小時），其中加班平均每月 8.8 小時，製造業 17.2 小時。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[25]</small><div class=\"note-est\">此為受僱員工（含全時與部分工時）的平均；與 OECD 的「每名就業者」口徑不同，不可直接比較。年化為 168.9 × 12 的自行換算。</div></li><li value=\"27\">國際工時差異：OECD 資料顯示 2023 年有些國家每名就業者年工時超過 2,000 小時（哥倫比亞、哥斯大黎加、墨西哥），德國、丹麥、挪威、奧地利、瑞典等低於 1,500 小時。凱因斯 1930 年預測百年內每週只需工作約 15 小時，現實遠未達到。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[26]</small><div class=\"note-est\">OECD 年工時含自僱者；凱因斯預測的 15 小時為書中轉述（b06 引言），未在此來源查證。</div></li><li value=\"28\">長工時的健康風險：WHO／ILO 聯合估計，2016 年全球有 4.88 億人（8.9%）每週工作 55 小時以上，並有 745,194 人死於與長工時相關的缺血性心臟病與中風。本系列僅作一般衛教，不構成個人醫療建議，如有健康疑慮請諮詢醫師。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[27]</small><div class=\"note-est\">為模型估計，非個案因果；使用 2016 年資料（最新一次聯合估計）；死亡議題依規範不渲染細節。</div></li><li value=\"29\">休閒時間官方統計：美國勞工統計局 2024 年時間運用調查，15 歲以上平均每日休閒與運動 5.07 小時（男 5.48、女 4.67）。這與書中引用的「男性約 5 小時」大致相符。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[28]</small><div class=\"note-est\">平均值含各年齡層（75 歲以上最高、35–44 歲最低）；是美國資料，不能直接代表臺灣。</div></li><li value=\"30\">螢幕時間：英國通訊傳播管理局 Ofcom《Online Nation 2025》，2025 年 5 月英國成人平均每天在個人智慧型手機、平板與電腦上線上 4 小時 30 分，其中以手機為主。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[29]</small><div class=\"note-est\">英國資料，僅含個人使用、不含工作與遊戲主機；螢幕時間多少與福祉的因果關係並不明確。臺灣可另補官方調查。</div></li><li value=\"31\">〔理性檢查〕時間管理並非無效：2021 年統合分析顯示，時間管理與工作表現、學業成就與福祉呈中度正相關，與壓力困擾呈中度負相關，對生活滿意度的關聯甚至大於對表現。這與作者「效率是陷阱」的悲觀論述並不全然一致。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[30]</small><div class=\"note-est\">多為相關研究，不能說時間管理「導致」較佳表現；結論不否定書中對「想做完所有事」的批評。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"32\">實驗證據（省時）：預先註冊實驗中，453 位大學程度專業人士做寫作任務，使用 ChatGPT 的組別平均耗時減少 40%、品質評分提高 18%，且工作者間的差距縮小。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[31]</small><div class=\"note-est\">線上短任務，不等於長期真實工作；使用的是 2023 年初的模型。</div></li><li value=\"33\">現場證據（省時）：5,172 位客服人員逐步導入生成式 AI 助理後，平均每小時解決問題數提高 15%；新手與低技能者進步最多，最資深者速度提升小、品質略降。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[32]</small><div class=\"note-est\">單一公司、單一職務（客服）；早期工作論文版本為 14%，正式發表版為 15%，以發表版為準。</div></li><li value=\"34\">能力邊界：波士頓顧問公司 758 位顧問的預先註冊現場實驗中，在 AI 擅長的任務上使用 GPT-4 者完成多 12.2% 的任務、快 25.1%、品質較高；但在刻意設計於 AI 能力邊界之外的任務上，使用者答對的機率低了 19 個百分點。研究者稱此為「鋸齒狀邊界」。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[33] [34]</small><div class=\"note-est\">單一顧問公司、2023 年的模型；數字取自工作論文摘要，正式發表版（Organization Science）的數字可能略有不同。</div></li><li value=\"35\">預印本（程式開發）：對照實驗中，使用 GitHub Copilot 的開發者完成指定的 HTTP 伺服器任務比對照組快 55.8%。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[35]</small><div class=\"note-est\">預印本，未經同儕審查；單一人工設計的任務，不代表真實專案。</div></li><li value=\"36\">反證（預印本）：METR 隨機對照試驗中，16 位資深開源開發者在自己熟悉的專案完成 246 項任務；允許使用 AI 時，完成時間反而增加 19%，而開發者事前預期會減少 24%、事後仍自認減少 20%。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[36]</small><div class=\"note-est\">預印本；樣本只有 16 人、2025 年初的工具，作者聲明不代表多數軟體開發。重點是「自覺省時」與「實測」可能不同。</div></li><li value=\"37\">整體省了多少時間（初步研究）：美國兩次調查（2024 年 8 月與 11 月，逾 10,000 人）估計，生成式 AI 讓所有工作者的總工時節省約 1.4%，換算總體生產力約提高 1.1%；以使用者計為 5.4%。丹麥 2023–24 年資料（25,000 名工作者、7,000 個工作場所）中，使用者自估節省約 2.8% 的工時，且對收入與工時沒有顯著影響。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[37] [38]</small><div class=\"note-est\">初步研究：NBER 工作論文；時間節省為自我回報，且工作論文版本間數字略有調整（約 3%）。</div></li><li value=\"38\">AI 可能讓工作變多而非變少（初步研究）：加州大學柏克萊分校哈斯商學院研究者在約 200 人的美國科技公司做 8 個月民族誌研究，發現員工用 AI 後工作更快、承擔更多任務並把工作延伸到休息與晚間，出現工作強度上升與疲勞；成果刊於 2026 年 2 月《哈佛商業評論》。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[39]</small><div class=\"note-est\">初步研究：單一公司質性研究，哈斯頁面稱為進行中研究，未註明同儕審查；不能推論到所有職場。這呼應書中「效率陷阱」，但屬詮釋性對照。</div></li><li value=\"39\">AI 時代的注意力：Pew 研究中心分析 900 位美國成人 2025 年 3 月的瀏覽紀錄（68,879 次 Google 搜尋），出現 AI 摘要時，使用者點擊一般搜尋結果的比例為 8%，沒有 AI 摘要時為 15%；點擊摘要內連結只有 1%。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[40]</small><div class=\"note-est\">相關而非因果；只涵蓋 Google 與美國自願安裝追蹤程式者。可說「資訊取得方式在變」，不可直接說「AI 讓人更不專心」。</div></li><li value=\"40\">AI 與認知卸載（預印本與相關研究）：MIT 一項 54 人的腦電波研究（預印本）顯示，以大型語言模型輔助寫作者的神經連結較弱；另一項 666 人的混合方法研究發現，頻繁使用 AI 工具與較低的批判思考分數呈負相關，且以認知卸載為中介。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[41] [42]</small><div class=\"note-est\">初步研究與預印本：前者僅 54 人、未經同儕審查；後者為橫斷相關研究（出版社曾發更正通知，內容為更正而非撤稿），無法判斷因果（也可能是批判思考較弱者更依賴 AI）。不可據此說「AI 讓人變笨」。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 42 筆</summary><ol><li value=\"1\">Burkeman, O. (2021). Four thousand weeks: Time management for mortals. Farrar, Straus and Giroux.</li><li value=\"2\">McKeown, G. (2014). Essentialism: The disciplined pursuit of less. Crown.</li><li value=\"3\">Buehler, R., Griffin, D., &amp; Ross, M. (1994). Exploring the \"planning fallacy\": Why people underestimate their task completion times. <i>Journal of Personality and Social Psychology</i>, <i>67</i>(3), 366–381. <a href=\"https://doi.org/10.1037/0022-3514.67.3.366\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0022-3514.67.3.366</a></li><li value=\"4\">Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. <i>Behavioral and Brain Sciences</i>, <i>24</i>(1), 87–114. <a href=\"https://doi.org/10.1017/s0140525x01003922\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1017/s0140525x01003922</a></li><li value=\"5\">Rubinstein, J. S., Meyer, D. E., &amp; Evans, J. E. (2001). Executive control of cognitive processes in task switching. <i>Journal of Experimental Psychology: Human Perception and Performance</i>, <i>27</i>(4), 763–797. <a href=\"https://doi.org/10.1037/0096-1523.27.4.763\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0096-1523.27.4.763</a></li><li value=\"6\">Monsell, S. (2003). Task switching. <i>Trends in Cognitive Sciences</i>, <i>7</i>(3), 134–140. <a href=\"https://doi.org/10.1016/s1364-6613(03)00028-7\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/s1364-6613(03)00028-7</a></li><li value=\"7\">Mark, G., Gudith, D., &amp; Klocke, U. (2008). The cost of interrupted work. <i>Proceedings of the SIGCHI Conference on Human Factors in Computing Systems</i>, 107–110. <a href=\"https://doi.org/10.1145/1357054.1357072\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1145/1357054.1357072</a></li><li value=\"8\">Leroy, S. (2009). Why is it so hard to do my work? The challenge of attention residue when switching between work tasks. <i>Organizational Behavior and Human Decision Processes</i>, <i>109</i>(2), 168–181. <a href=\"https://doi.org/10.1016/j.obhdp.2009.04.002\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.obhdp.2009.04.002</a></li><li value=\"9\">Stothart, C., Mitchum, A., &amp; Yehnert, C. (2015). The attentional cost of receiving a cell phone notification. <i>Journal of Experimental Psychology: Human Perception and Performance</i>, <i>41</i>(4), 893–897. <a href=\"https://doi.org/10.1037/xhp0000100\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/xhp0000100</a></li><li value=\"10\">Scheibehenne, B., Greifeneder, R., &amp; Todd, P. M. (2010). Can There Ever Be Too Many Options? A Meta-Analytic Review of Choice Overload. <i>Journal of Consumer Research</i>, <i>37</i>(3), 409–425. <a href=\"https://doi.org/10.1086/651235\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1086/651235</a></li><li value=\"11\">Chernev, A., Böckenholt, U., &amp; Goodman, J. (2014). Choice overload: A conceptual review and meta‐analysis. <i>Journal of Consumer Psychology</i>, <i>25</i>(2), 333–358. <a href=\"https://doi.org/10.1016/j.jcps.2014.08.002\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.jcps.2014.08.002</a></li><li value=\"12\">Danziger, S., Levav, J., &amp; Avnaim-Pesso, L. (2011). Extraneous factors in judicial decisions. <i>Proceedings of the National Academy of Sciences</i>, <i>108</i>(17), 6889–6892. <a href=\"https://doi.org/10.1073/pnas.1018033108\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.1018033108</a></li><li value=\"13\">Weinshall-Margel, K., &amp; Shapard, J. (2011). Overlooked factors in the analysis of parole decisions. <i>Proceedings of the National Academy of Sciences</i>, <i>108</i>(42). <a href=\"https://doi.org/10.1073/pnas.1110910108\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.1110910108</a></li><li value=\"14\">Danziger, S., Levav, J., &amp; Avnaim-Pesso, L. (2011). Reply to Weinshall-Margel and Shapard: Extraneous factors in judicial decisions persist. <i>Proceedings of the National Academy of Sciences</i>, <i>108</i>(42). <a href=\"https://doi.org/10.1073/pnas.1112190108\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.1112190108</a></li><li value=\"15\">Hagger, M. S., Chatzisarantis, N. L. D., Alberts, H., Anggono, C. O., Batailler, C., Birt, A. R., Brand, R., Brandt, M. J., Brewer, G., Bruyneel, S., Calvillo, D. P., Campbell, W. K., Cannon, P. R., Carlucci, M., Carruth, N. P., Cheung, T., Crowell, A., De Ridder, D. T. D., Dewitte, S., … Zwienenberg, M. (2016). A Multilab Preregistered Replication of the Ego-Depletion Effect. <i>Perspectives on Psychological Science</i>, <i>11</i>(4), 546–573. <a href=\"https://doi.org/10.1177/1745691616652873\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/1745691616652873</a></li><li value=\"16\">(2021). A Multisite Preregistered Paradigmatic Test of the Ego-Depletion Effect. <a href=\"https://doi.org/10.1177/0956797621989733\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797621989733</a></li><li value=\"17\">Brickman, P., Coates, D., &amp; Janoff-Bulman, R. (1978). Lottery winners and accident victims: Is happiness relative?. <i>Journal of Personality and Social Psychology</i>, <i>36</i>(8), 917–927. <a href=\"https://doi.org/10.1037/0022-3514.36.8.917\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0022-3514.36.8.917</a></li><li value=\"18\">(2007). Adaptation and the Set-Point Model of Subjective Well-Being. <a href=\"https://doi.org/10.1111/j.1467-8721.2007.00479.x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/j.1467-8721.2007.00479.x</a></li><li value=\"19\">Frederick, S., Novemsky, N., Wang, J., Dhar, R., &amp; Nowlis, S. (2009). Opportunity Cost Neglect. <i>Journal of Consumer Research</i>, <i>36</i>(4), 553–561. <a href=\"https://doi.org/10.1086/599764\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1086/599764</a></li><li value=\"20\">Hsee, C. K., Yang, A. X., &amp; Wang, L. (2010). Idleness Aversion and the Need for Justifiable Busyness. <i>Psychological Science</i>, <i>21</i>(7), 926–930. <a href=\"https://doi.org/10.1177/0956797610374738\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797610374738</a></li><li value=\"21\">Wilson, T. D., Reinhard, D. A., Westgate, E. C., Gilbert, D. T., Ellerbeck, N., Hahn, C., Brown, C. L., &amp; Shaked, A. (2014). Just think: The challenges of the disengaged mind. <i>Science</i>, <i>345</i>(6192), 75–77. <a href=\"https://doi.org/10.1126/science.1250830\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/science.1250830</a></li><li value=\"22\">O’BOYLE JR., E., &amp; AGUINIS, H. (2012). THE BEST AND THE REST: REVISITING THE NORM OF NORMALITY OF INDIVIDUAL PERFORMANCE. <i>Personnel Psychology</i>, <i>65</i>(1), 79–119. <a href=\"https://doi.org/10.1111/j.1744-6570.2011.01239.x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/j.1744-6570.2011.01239.x</a></li><li value=\"23\">內政部. (n.d.). . <a href=\"https://www.moi.gov.tw/News_Content.aspx?n=2&amp;s=340439\" target=\"_blank\" rel=\"noopener\">https://www.moi.gov.tw/News_Content.aspx?n=2&amp;s=340439</a>（擷取日 2026-12-14）</li><li value=\"24\">World Health Organization. (n.d.). . <a href=\"https://www.who.int/data/gho/data/themes/mortality-and-global-health-estimates/ghe-life-expectancy-and-healthy-life-expectancy\" target=\"_blank\" rel=\"noopener\">https://www.who.int/data/gho/data/themes/mortality-and-global-health-estimates/ghe-life-expectancy-and-healthy-life-expectancy</a>（擷取日 2026-12-14）</li><li value=\"25\">行政院主計總處. (n.d.). . <a href=\"https://ws.dgbas.gov.tw/001/Upload/463/relfile/10980/235863/1-%E8%96%AA%E8%B3%87%E5%8F%8A%E7%94%9F%E7%94%A2%E5%8A%9B%E7%B5%B1%E8%A8%88%E6%96%B0%E8%81%9E%E7%A8%BF11412.pdf\" target=\"_blank\" rel=\"noopener\">https://ws.dgbas.gov.tw/001/Upload/463/relfile/10980/235863/1-%E8%96%AA%E8%B3%87%E5%8F%8A%E7%94%9F%E7%94%A2%E5%8A%9B%E7%B5%B1%E8%A8%88%E6%96%B0%E8%81%9E%E7%A8%BF11412.pdf</a>（擷取日 2026-12-14）</li><li value=\"26\">OECD. (n.d.). . <a href=\"https://www.oecd.org/en/publications/2025/06/oecd-compendium-of-productivity-indicators-2025_f1a7de9f/full-report/cross-country-comparisons-of-labour-productivity-levels_b2fdb493.html\" target=\"_blank\" rel=\"noopener\">https://www.oecd.org/en/publications/2025/06/oecd-compendium-of-productivity-indicators-2025_f1a7de9f/full-report/cross-country-comparisons-of-labour-productivity-levels_b2fdb493.html</a>（擷取日 2026-12-14）</li><li value=\"27\">Pega, F., Náfrádi, B., Momen, N. C., Ujita, Y., Streicher, K. N., Prüss-Üstün, A. M., Descatha, A., Driscoll, T., Fischer, F. M., Godderis, L., Kiiver, H. M., Li, J., Magnusson Hanson, L. L., Rugulies, R., Sørensen, K., &amp; Woodruff, T. J. (2021). Global, regional, and national burdens of ischemic heart disease and stroke attributable to exposure to long working hours for 194 countries, 2000–2016: A systematic analysis from the WHO/ILO Joint Estimates of the Work-related Burden of Disease and Injury. <i>Environment International</i>, <i>154</i>, 106595. <a href=\"https://doi.org/10.1016/j.envint.2021.106595\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.envint.2021.106595</a></li><li value=\"28\">U.S. Bureau of Labor Statistics. (n.d.). . <a href=\"https://www.bls.gov/opub/ted/2025/time-spent-in-leisure-and-sports-in-2024.htm\" target=\"_blank\" rel=\"noopener\">https://www.bls.gov/opub/ted/2025/time-spent-in-leisure-and-sports-in-2024.htm</a>（擷取日 2026-12-14）</li><li value=\"29\">Ofcom. (n.d.). . <a href=\"https://www.ofcom.org.uk/media-use-and-attitudes/online-habits/from-apps-to-ai-search-how-the-uk-goes-online-in-2025\" target=\"_blank\" rel=\"noopener\">https://www.ofcom.org.uk/media-use-and-attitudes/online-habits/from-apps-to-ai-search-how-the-uk-goes-online-in-2025</a>（擷取日 2026-12-14）</li><li value=\"30\">Aeon, B., Faber, A., &amp; Panaccio, A. (2021). Does time management work? A meta-analysis. <i>PLOS ONE</i>, <i>16</i>(1), e0245066. <a href=\"https://doi.org/10.1371/journal.pone.0245066\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1371/journal.pone.0245066</a></li><li value=\"31\">Noy, S., &amp; Zhang, W. (2023). Experimental evidence on the productivity effects of generative artificial intelligence. <i>Science</i>, <i>381</i>(6654), 187–192. <a href=\"https://doi.org/10.1126/science.adh2586\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/science.adh2586</a></li><li value=\"32\">Brynjolfsson, E., Li, D., &amp; Raymond, L. (2025). Generative AI at Work. <i>The Quarterly Journal of Economics</i>, <i>140</i>(2), 889–942. <a href=\"https://doi.org/10.1093/qje/qjae044\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/qje/qjae044</a></li><li value=\"33\">Dell’Acqua, F., McFowland, E., Mollick, E., Lifshitz, H., Kellogg, K. C., Rajendran, S., Krayer, L., Candelon, F., &amp; Lakhani, K. R. (2026). Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality. <i>Organization Science</i>, <i>37</i>(2), 403–423. <a href=\"https://doi.org/10.1287/orsc.2025.21838\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1287/orsc.2025.21838</a></li><li value=\"34\">Dell'Acqua, F., McFowland III, E., Mollick, E. R., Lifshitz-Assaf, H., Kellogg, K., Rajendran, S., Krayer, L., Candelon, F., &amp; Lakhani, K. R. (2023). Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality. Elsevier BV. <a href=\"https://doi.org/10.2139/ssrn.4573321\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.2139/ssrn.4573321</a></li><li value=\"35\">arXiv. (n.d.). . <a href=\"https://arxiv.org/abs/2302.06590\" target=\"_blank\" rel=\"noopener\">https://arxiv.org/abs/2302.06590</a>（擷取日 2026-12-14）</li><li value=\"36\">arXiv. (n.d.). . <a href=\"https://arxiv.org/abs/2507.09089\" target=\"_blank\" rel=\"noopener\">https://arxiv.org/abs/2507.09089</a>（擷取日 2026-12-14）</li><li value=\"37\">Bick, A., Blandin, A., &amp; Deming, D. (2024). The Rapid Adoption of Generative AI. National Bureau of Economic Research. <a href=\"https://doi.org/10.3386/w32966\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.3386/w32966</a></li><li value=\"38\">Humlum, A., &amp; Vestergaard, E. (2025). Still Waters, Rapid Currents: Early Labor Market Transformation under Generative AI. National Bureau of Economic Research. <a href=\"https://doi.org/10.3386/w33777\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.3386/w33777</a></li><li value=\"39\">UC Berkeley Haas School of Business. (n.d.). . <a href=\"https://newsroom.haas.berkeley.edu/ai-promised-to-free-up-workers-time-uc-berkeley-haas-researchers-found-the-opposite/\" target=\"_blank\" rel=\"noopener\">https://newsroom.haas.berkeley.edu/ai-promised-to-free-up-workers-time-uc-berkeley-haas-researchers-found-the-opposite/</a>（擷取日 2026-12-14）</li><li value=\"40\">Pew Research Center. (n.d.). . <a href=\"https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/\" target=\"_blank\" rel=\"noopener\">https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/</a>（擷取日 2026-12-14）</li><li value=\"41\">arXiv. (n.d.). . <a href=\"https://arxiv.org/abs/2506.08872\" target=\"_blank\" rel=\"noopener\">https://arxiv.org/abs/2506.08872</a>（擷取日 2026-12-14）</li><li value=\"42\">Gerlich, M. (2025). AI Tools in Society: Impacts on Cognitive Offloading and the Future of Critical Thinking. <i>Societies</i>, <i>15</i>(1), 6. <a href=\"https://doi.org/10.3390/soc15010006\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.3390/soc15010006</a></li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "「人生約四千週」這個說法，比較正確的理解是？",
    "o": [
     "精確的個人壽命預測",
     "用來提醒時間有限的取整估計",
     "只適用於美國人",
     "代表每週都一樣重要"
    ],
    "a": 1,
    "w": "它是取整的說法；依臺灣平均壽命換算約 4,241 週，且是群體統計。"
   },
   {
    "q": "關於自我耗竭理論，下列哪一項正確？",
    "o": [
     "已是定論",
     "大型多實驗室重複研究未支持",
     "只適用於法官",
     "和疲勞完全無關"
    ],
    "a": 1,
    "w": "2016 與 2021 年的大型重複研究沒有支持它，但這不代表疲勞不影響表現。"
   },
   {
    "q": "熟手開發者使用 AI 工具的對照試驗（預印本）看到什麼？",
    "o": [
     "速度提高一倍",
     "完成時間增加，但自覺變快",
     "完全沒有差異",
     "只有新手受益"
    ],
    "a": 1,
    "w": "樣本只有 16 人、是預印本，只能當初步研究。"
   },
   {
    "q": "規劃謬誤指的是？",
    "o": [
     "高估自己完成任務的時間",
     "低估完成任務所需時間",
     "不做任何計畫",
     "計畫太多"
    ],
    "a": 1,
    "w": "知道過去常超時，仍傾向低估。"
   }
  ],
  "next": "下一集：設計人生：原型、本質與大決定。先別急著找唯一正解，同時開展三種人生。"
 },
 {
  "no": 2,
  "id": "u02",
  "phase": 1,
  "tier": "Tier 1｜用原型做大決定",
  "title": "設計人生：原型、本質與大決定",
  "hook": "站在人生岔路口，你能不能先試走幾步，再決定走哪一條？",
  "tags": "生涯設計、原型、奧德賽計畫、決策、AI 協作",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "大決定為什麼卡住"
   },
   {
    "t": 112,
    "title": "三種人生先攤開"
   },
   {
    "t": 225,
    "title": "熱情是找到還是養出來"
   },
   {
    "t": 337,
    "title": "先做原型再下注"
   },
   {
    "t": 450,
    "title": "換個位置看自己"
   },
   {
    "t": 562,
    "title": "直覺什麼時候可信"
   },
   {
    "t": 675,
    "title": "收斂與承諾"
   },
   {
    "t": 787,
    "title": "讓 AI 當設計夥伴"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "熱情是先找到它再行動，還是做著做著養出來的？",
    "a": "兩條路都走得通。作者認為熱情通常是嘗試與練出本事之後的結果；研究顯示「找適合」與「慢慢培養」兩種信念都能通往工作幸福與成就。"
   },
   {
    "q": "選項越多，一定越難決定、越不滿意嗎？",
    "a": "不一定。一篇統合分析的平均效果接近零；另一篇指出選項複雜、任務困難、偏好不確定、想省力時，才較容易出現選擇超載。"
   },
   {
    "q": "對自己的難題和朋友的難題，你通常哪一個看得比較清楚？",
    "a": "研究發現人看別人的難題常比看自己的更有智慧；把自己的問題拉開距離，像旁觀者一樣思考，可以縮小落差。"
   }
  ],
  "terms": [
   {
    "zh": "重力問題",
    "en": "gravity problem",
    "m": "",
    "d": "作者用語：無法靠行動改變的處境，先分清它，才不會一直耗在上面。"
   },
   {
    "zh": "奧德賽計畫",
    "en": "odyssey plans",
    "m": "",
    "d": "作者提出的練習：針對未來五年寫出三個明顯不同的人生版本。"
   },
   {
    "zh": "原型",
    "en": "prototype",
    "m": "",
    "d": "正式投入之前的小規模嘗試，例如訪談或短期體驗，用來取得回饋。"
   },
   {
    "zh": "自我抽離",
    "en": "self-distancing",
    "m": "",
    "d": "把自己的問題拉開距離，像旁觀者一樣思考。"
   },
   {
    "zh": "歷史終結錯覺",
    "en": "end of history illusion",
    "m": "",
    "d": "覺得過去變很多，未來卻不會怎麼變的傾向。"
   },
   {
    "zh": "諂媚式回應",
    "en": "sycophancy",
    "m": "",
    "d": "AI 傾向肯定使用者的行為與看法。"
   }
  ],
  "practice": {
   "intro": "用比例感受研究數字。標明「假設」的數值只用來示範算法。",
   "items": [
    {
     "q": "紐約聯邦準備銀行資料中，2026 年第 3 季美國大學應屆畢業生低度就業率是 42.5%。以假設的 1,000 人來看，大約幾人？",
     "a": 425,
     "tol": 0.5,
     "hint": "1000 × 0.425"
    },
    {
     "q": "假設人類在 100 次中肯定對方 40 次，若 AI 肯定的頻率高 49%，100 次中約幾次？（到小數一位）",
     "a": 59.6,
     "tol": 0.1,
     "hint": "40 × 1.49（40 是示範用的假設值）"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "大決定不必一次猜中：先盤點現況、同時想出幾個版本、用小規模原型試，再收斂並保留修正的空間。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>不能說「跟隨熱情一定錯」：研究顯示找適合與慢慢培養兩種信念都能通往工作幸福（第 11 條）。</li><li>「選項越多越糟」不普遍成立，挑選上限 3–5 個也不是科學定律（第 12 條）。</li><li>擲硬幣研究只涵蓋本來就猶豫、自願參加的人，看的是自陳快樂，不是鼓勵離職或分手（第 10 條）。</li><li>平行原型的實驗任務是新手設計網路廣告，不能直接推論到人生規劃；奧德賽計畫本身未找到對照試驗（第 3、7 條）。</li><li>法律人的裁判者視角用在人生決定是類比；本質思考沒有實驗依據（第 5、6 條）。</li><li>AI 能讓點子看起來更有創意，也可能讓大家更像、讓自己更固著；先自己寫，再請 AI 找反例（第 16、17 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集談生涯與心理研究，不構成個人的職涯、法律或心理建議；重大決定或情緒困擾請找專業人士。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Burnett、Evans）：人生是沒有單一解的設計問題，熱情通常是嘗試與練出本事之後的結果，不是出發點。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕熱情如何形成的研究見 第 11 條。</div></li><li value=\"2\">作者認為（Burnett、Evans）：先分清無法行動的「重力問題」與可設計的問題，再用健康、工作、玩樂、愛四格儀表板盤點現況。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">儀表板是自評工具，書中未提供信效度資料。</div></li><li value=\"3\">作者認為（Burnett、Evans）：針對未來五年同時寫出三個明顯不同的人生版本（奧德賽計畫），可避免死守第一個想法。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕未找到針對奧德賽計畫本身的對照試驗；相近證據見 第 7 條。</div></li><li value=\"4\">作者認為（Burnett、Evans）：先做訪談與小規模體驗這類「原型」，再做大決定；選項收斂到少數幾個，選定後放下其他。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕「有效選擇上限 3–5 個」依果醬實驗推論，見 第 12 條。</div></li><li value=\"5\">作者認為（劉晗）：做大決定要跳出個人得失，改站在規則制定者與裁判者的位置，在資訊有限、價值多元下求「最不壞」的長遠決策，有時重確定性勝過個案正確。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">這是法律思維的理想類型，作者亦自承難免掛一漏萬；法律原則能否搬到人生決定屬類比，非實證。</div></li><li value=\"6\">作者認為（橫田宏信）：分辨事物的「本質」與可有可無的「偶有性」，捨去表面框架並看整體最佳化，才能看出新選項。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[3]</small><div class=\"note-est\">〔理性檢查〕哲學與顧問經驗論述，沒有實驗依據。</div></li><li value=\"19\">作者認為（Burnett、Evans）：奧德賽計畫的三個版本是「延續現狀」「原本的路走不通時的替代」「不計金錢與面子的夢想」；每版配一條時間軸、六個字的標題、待驗證的問題與四格儀表板。「生命設計訪談」是約三十分鐘、向做著你有興趣的事的人請教真實日常的對話，不是求職面試。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕書中做法沒有對照試驗；三十分鐘是作者的建議長度，不是研究得出的最佳值。</div></li><li value=\"20\">作者認為（Burnett、Evans）先試做才不會賭錯；書中案例（人名已更改）：一位前企業人資主管沒有先試做，直接開了義式熟食咖啡館；生意很好，卻討厭日常營運，後來賣掉店、轉做餐廳室內設計。作者用它說明先做原型的理由。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕單一案例，由作者挑選與敘述，不能當作統計；也可能有倖存者偏誤的反面（沒試做也成功的人不會被寫進書）。</div></li><li value=\"21\">作者認為（Burnett、Evans）人脈訪談勝過海投；書中案例（人名已更改）：一位雙碩士畢業生搬到新城市後投出 38 封履歷，沒有任何錄取；改做 56 次生命設計訪談後，拿到 7 個工作邀約。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕單一案例；投履歷與訪談的投入時間不同，7／56 與 0／38 不是可比的成功率。書中「80% 職缺不公開」「海投成功率低於 5%」不入片。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"7\">同時做多個原型再一起取得回饋，比一次改一個做出的成品更好、更多樣，參與者自信提升也更多。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[4]</small><div class=\"note-est\">實驗任務是新手設計網路廣告，不能直接推論到人生規劃。</div></li><li value=\"8\">人看別人的難題常比看自己的更有智慧；把自己的問題拉開距離（像旁觀者一樣思考）可縮小這個落差。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">三個實驗、情境為親密關係衝突；「智慧推理」是研究定義的指標。</div></li><li value=\"9\">直覺何時可靠，取決於環境是否夠規律、以及是否有機會從回饋中學到規律；主觀的確信感不是準確度的可靠指標。整合研究也顯示，公式化判斷平均不輸或略勝臨床直覺。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[6] [7]</small><div class=\"note-est\">第一篇為理論整合論文；統合分析以健康與行為預測為主。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"10\">對拿不定主意的大決定（如離職、分手）做擲硬幣實驗：被硬幣指示「改變」的人更可能改變，六個月後也更滿意、更快樂。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[8]</small><div class=\"note-est\">自願參加且本來就猶豫的人，自陳快樂；不代表「改變一定比較好」。</div></li><li value=\"11\">相信興趣是「天生固定、等著被發現」的人，較容易忽略既有興趣以外的領域，遇到困難時熱情下降更快；另一項研究則指出「找適合」與「慢慢培養」兩種信念都能通往工作幸福與成就。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[9] [10]</small><div class=\"note-est\">多為短期實驗與問卷；不可說「跟隨熱情一定錯」。</div></li><li value=\"12\">「選項越多越糟」並不普遍成立：一篇統合分析平均效果接近零；另一篇指出在選項複雜、任務困難、偏好不確定、想省力時才較容易出現選擇超載。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[11] [12]</small><div class=\"note-est\">兩篇統合分析結論角度不同；屬再現性爭議清單。</div></li><li value=\"13\">一項超過 19,000 人（18–68 歲）的研究發現，各年齡的人都覺得過去十年變很多、未來十年卻不會怎麼變（歷史終結錯覺）。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[13]</small><div class=\"note-est\">初步研究：橫斷設計，比較的是不同人的回憶與預測，非追蹤同一批人。</div></li><li value=\"14\">生涯選擇介入的研究回顧支持有人引導的介入：諮商者支持、價值澄清與心理教育被列為關鍵成分。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[14]</small><div class=\"note-est\">未檢驗 Designing Your Life 課程本身。</div></li><li value=\"15\">紐約聯邦準備銀行資料：2026 年第 3 季，美國 22–27 歲（早期職涯）的大學畢業生，失業率 5.2%，低度就業率（做通常不需大學學歷的工作）42.5%。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[15]</small><div class=\"note-est\">僅限美國；低度就業不等於「學非所用」，不可拿來替代書中 27% 的科系相符數字。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"16\">線上實驗：能取得大型語言模型點子的人，短篇故事被評為更有創意（創意較弱者受益最多），但彼此也更像；另一實驗發現用 AI 圖像發想時設計固著更高、點子更少更單一。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[16] [17]</small><div class=\"note-est\">短故事與視覺發想任務；設計固著實驗僅 60 人。</div></li><li value=\"17\">檢驗 11 個先進模型發現，AI 肯定使用者行為的頻率比人類高 49%；只要一次諂媚式互動，就降低人修復人際衝突的意願、提高「我沒錯」的確信，使用者卻更信任、更偏好它。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[18]</small><div class=\"note-est\">情境以人際衝突建議為主；模型版本會改變。</div></li><li value=\"18\">歐盟 AI 法把招募、員工管理等用途列為高風險 AI；2026 年 7 月的數位簡化修法（Regulation (EU) 2026/1744）把附件三高風險義務延到 2027 年 12 月 2 日適用。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[19] [20]</small><div class=\"note-est\">歐盟法規；資料截至 2026-12，以歐盟公報原文為準。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 20 筆</summary><ol><li value=\"1\">Burnett, B., &amp; Evans, D. (2016). Designing your life: How to build a well-lived, joyful life. Knopf Doubleday.</li><li value=\"2\">劉晗（2013）。《想點大事》。</li><li value=\"3\">横田宏信（2019）。《イノベーター「出る杭」の本質思考》。Derukui no Mori.</li><li value=\"4\">Dow, S. P., Glassco, A., Kass, J., Schwarz, M., Schwartz, D. L., &amp; Klemmer, S. R. (2010). Parallel prototyping leads to better design results, more divergence, and increased self-efficacy. <i>ACM Transactions on Computer-Human Interaction</i>, <i>17</i>(4), 1–24. <a href=\"https://doi.org/10.1145/1879831.1879836\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1145/1879831.1879836</a></li><li value=\"5\">Grossmann, I., &amp; Kross, E. (2014). Exploring Solomon’s Paradox: Self-Distancing Eliminates the Self-Other Asymmetry in Wise Reasoning About Close Relationships in Younger and Older Adults. <i>Psychological Science</i>, <i>25</i>(8), 1571–1580. <a href=\"https://doi.org/10.1177/0956797614535400\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797614535400</a></li><li value=\"6\">Kahneman, D., &amp; Klein, G. (2009). Conditions for intuitive expertise: A failure to disagree. <i>American Psychologist</i>, <i>64</i>(6), 515–526. <a href=\"https://doi.org/10.1037/a0016755\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/a0016755</a></li><li value=\"7\">Grove, W. M., Zald, D. H., Lebow, B. S., Snitz, B. E., &amp; Nelson, C. (2000). Clinical versus mechanical prediction: A meta-analysis. <i>Psychological Assessment</i>, <i>12</i>(1), 19–30. <a href=\"https://doi.org/10.1037/1040-3590.12.1.19\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/1040-3590.12.1.19</a></li><li value=\"8\">Levitt, S. D. (2020). Heads or Tails: The Impact of a Coin Toss on Major Life Decisions and Subsequent Happiness. <i>The Review of Economic Studies</i>, <i>88</i>(1), 378–405. <a href=\"https://doi.org/10.1093/restud/rdaa016\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/restud/rdaa016</a></li><li value=\"9\">O’Keefe, P. A., Dweck, C. S., &amp; Walton, G. M. (2018). Implicit Theories of Interest: Finding Your Passion or Developing It?. <i>Psychological Science</i>, <i>29</i>(10), 1653–1664. <a href=\"https://doi.org/10.1177/0956797618780643\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797618780643</a></li><li value=\"10\">Chen, P., Ellsworth, P. C., &amp; Schwarz, N. (2015). Finding a Fit or Developing It. <i>Personality and Social Psychology Bulletin</i>, <i>41</i>(10), 1411–1424. <a href=\"https://doi.org/10.1177/0146167215596988\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0146167215596988</a></li><li value=\"11\">Scheibehenne, B., Greifeneder, R., &amp; Todd, P. M. (2010). Can There Ever Be Too Many Options? A Meta-Analytic Review of Choice Overload. <i>Journal of Consumer Research</i>, <i>37</i>(3), 409–425. <a href=\"https://doi.org/10.1086/651235\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1086/651235</a></li><li value=\"12\">Chernev, A., Böckenholt, U., &amp; Goodman, J. (2014). Choice overload: A conceptual review and meta‐analysis. <i>Journal of Consumer Psychology</i>, <i>25</i>(2), 333–358. <a href=\"https://doi.org/10.1016/j.jcps.2014.08.002\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.jcps.2014.08.002</a></li><li value=\"13\">Quoidbach, J., Gilbert, D. T., &amp; Wilson, T. D. (2013). The End of History Illusion. <i>Science</i>, <i>339</i>(6115), 96–98. <a href=\"https://doi.org/10.1126/science.1229294\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/science.1229294</a></li><li value=\"14\">Whiston, S. C., Li, Y., Goodrich Mitts, N., &amp; Wright, L. (2017). Effectiveness of career choice interventions: A meta-analytic replication and extension. <i>Journal of Vocational Behavior</i>, <i>100</i>, 175–184. <a href=\"https://doi.org/10.1016/j.jvb.2017.03.010\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.jvb.2017.03.010</a></li><li value=\"15\">Federal Reserve Bank of New York. (n.d.). . <a href=\"https://www.newyorkfed.org/research/college-labor-market\" target=\"_blank\" rel=\"noopener\">https://www.newyorkfed.org/research/college-labor-market</a>（擷取日 2026-12-15）</li><li value=\"16\">Doshi, A. R., &amp; Hauser, O. P. (2024). Generative AI enhances individual creativity but reduces the collective diversity of novel content. <i>Science Advances</i>, <i>10</i>(28), eadn5290. <a href=\"https://doi.org/10.1126/sciadv.adn5290\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/sciadv.adn5290</a></li><li value=\"17\">Wadinambiarachchi, S., Kelly, R. M., Pareek, S., Zhou, Q., &amp; Velloso, E. (2024). The Effects of Generative AI on Design Fixation and Divergent Thinking. <i>Proceedings of the CHI Conference on Human Factors in Computing Systems</i>, 1–18. <a href=\"https://doi.org/10.1145/3613904.3642919\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1145/3613904.3642919</a></li><li value=\"18\">Cheng, M., Lee, C., Khadpe, P., Yu, S., Han, D., &amp; Jurafsky, D. (2026). Sycophantic AI decreases prosocial intentions and promotes dependence. <i>Science</i>, <i>391</i>(6792), eaec8352. <a href=\"https://doi.org/10.1126/science.aec8352\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/science.aec8352</a></li><li value=\"19\">EUR-Lex（歐盟公報）. (n.d.). . <a href=\"https://eur-lex.europa.eu/eli/reg/2026/1744/oj\" target=\"_blank\" rel=\"noopener\">https://eur-lex.europa.eu/eli/reg/2026/1744/oj</a>（擷取日 2026-12-15）</li><li value=\"20\">Mayer Brown LLP. (n.d.). . <a href=\"https://www.mayerbrown.com/en/insights/publications/2026/07/eu-ai-act-news-digital-omnibus-on-ai-new-guidance-on-risk-classification-gpai-and-transparency-obligations\" target=\"_blank\" rel=\"noopener\">https://www.mayerbrown.com/en/insights/publications/2026/07/eu-ai-act-news-digital-omnibus-on-ai-new-guidance-on-risk-classification-gpai-and-transparency-obligations</a>（擷取日 2026-12-15）</li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "書中所說的奧德賽計畫是什麼？",
    "o": [
     "只寫一個最理想的十年計畫",
     "針對未來五年寫三個明顯不同的人生版本",
     "讓 AI 替自己選職業",
     "先辭職再想下一步"
    ],
    "a": 1,
    "w": "作者認為同時攤開三個版本，可避免死守第一個想法。"
   },
   {
    "q": "關於直覺，下列哪一項比較正確？",
    "o": [
     "越有把握就越準",
     "一律不如丟硬幣",
     "環境夠規律且能從回饋中學習時較可靠",
     "只要年紀大就可靠"
    ],
    "a": 2,
    "w": "主觀確信感不是準確度的可靠指標；整合研究顯示公式化判斷平均不輸或略勝臨床直覺。"
   },
   {
    "q": "平行原型的實驗看到什麼？",
    "o": [
     "同時做多個原型，成品較好且較多樣",
     "一次改一個永遠最好",
     "原型越多越沒信心",
     "證明人生規劃一定成功"
    ],
    "a": 0,
    "w": "任務是網路廣告設計，不能直接推到人生規劃。"
   },
   {
    "q": "歷史終結錯覺的研究限制是什麼？",
    "o": [
     "只有十個人參加",
     "是橫斷設計，沒有追蹤同一批人",
     "只研究兒童",
     "完全沒有數據"
    ],
    "a": 1,
    "w": "它比較不同人的回憶與預測，屬初步研究。"
   }
  ],
  "next": "下一集：金錢買的是時間。錢能換到什麼、換不到什麼？從知足、複利到槓桿一次看清。"
 },
 {
  "no": 3,
  "id": "u03",
  "phase": 1,
  "tier": "Tier 1｜金錢的基本盤",
  "title": "金錢買的是時間",
  "hook": "如果賺錢是為了買回自己的時間，你現在買到了多少？",
  "tags": "金融素養、時間自主、複利、風險、知足、AI 時代",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "錢到底在買什麼"
   },
   {
    "t": 112,
    "title": "收入與快樂的新結論"
   },
   {
    "t": 225,
    "title": "知道多少算夠"
   },
   {
    "t": 337,
    "title": "複利為什麼估不準"
   },
   {
    "t": 450,
    "title": "尾事件、運氣與風險"
   },
   {
    "t": 562,
    "title": "長期持有不等於保證"
   },
   {
    "t": 675,
    "title": "槓桿與獨特知識"
   },
   {
    "t": 787,
    "title": "AI 時代的技能與詐騙"
   }
  ],
  "formula": "\\text{未來金額}=\\text{本金}\\times(1+r)^{n}",
  "pre": [
   {
    "q": "收入超過某個金額以後，快樂就不再增加了嗎？",
    "a": "2023 年的合作重分析顯示，多數人的快樂隨收入（對數）持續上升，只有最不快樂的一群出現趨平。這是美國樣本的相關研究。"
   },
   {
    "q": "花錢省去雜事，和花錢買東西，哪個比較讓人快樂？",
    "a": "研究中花錢買時間的人生活滿意度較高；一項田野實驗裡，工作成年人把錢花在省時服務後，比花在物品上更快樂。"
   },
   {
    "q": "分散持股放 30 年，就一定贏過通膨嗎？",
    "a": "不一定。39 個已開發市場的歷史資料模擬顯示，仍約有 12% 機率跑輸通膨。"
   }
  ],
  "terms": [
   {
    "zh": "指數成長偏誤",
    "en": "exponential growth bias",
    "m": "",
    "d": "把指數成長當成直線估算，因而低估利率與未來金額。"
   },
   {
    "zh": "尾事件",
    "en": "tail event",
    "m": "",
    "d": "少數極端結果貢獻了大部分的總成果。"
   },
   {
    "zh": "槓桿",
    "en": "leverage",
    "m": "",
    "d": "放大成果的工具。書中包含資本、人力、程式、媒體；金融借貸槓桿也會放大虧損。"
   },
   {
    "zh": "名目與實質",
    "en": "nominal vs real",
    "m": "",
    "d": "名目是帳面金額，實質是扣掉物價變動後的購買力。"
   },
   {
    "zh": "物質主義",
    "en": "materialism",
    "m": "",
    "d": "把金錢與物質目標看得很重的價值傾向。"
   },
   {
    "zh": "倖存者偏差",
    "en": "survivorship bias",
    "m": "",
    "d": "只看到留下來的成功案例，忽略消失的失敗案例。"
   }
  ],
  "practice": {
   "intro": "以下本金與年利率都是假設值，只用來比較算法，不代表任何投資的預期報酬。",
   "items": [
    {
     "q": "假設本金 100,000 元、年利率 5%、複利 30 年，約變成多少元？",
     "a": 432194,
     "tol": 100,
     "hint": "100000 × 1.05 的 30 次方"
    },
    {
     "q": "同樣假設，若只算單利（每年固定拿本金的 5%），30 年後是多少元？",
     "a": 250000,
     "tol": 1,
     "hint": "100000 + 100000 × 0.05 × 30"
    },
    {
     "q": "某樣東西原價 10,000 元，若物價上漲 1.66%（臺灣 2025 年 CPI 平均年增率），約要多少元？",
     "a": 10166,
     "tol": 1,
     "hint": "10000 × 1.0166（只代表單一年度）"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "先知道多少算夠，把錢當成換取時間與選擇的工具；長期有利不等於保證。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>不能再說「收入到某個金額快樂就封頂」；收入的相關研究和彩券研究要分開看（第 11 條）。</li><li>書中巴菲特的金額和 1995 年富比士估值對不上：方向成立，比例沒那麼極端（第 2、13 條）。</li><li>「股市長期必賺」不成立，歷史模擬仍有跑輸通膨的機率（第 15 條）。</li><li>Ravikant 的槓桿包含程式與媒體，不等於借錢投資；高槓桿交易常讓散戶吃虧（第 5、12 條）。</li><li>物質主義與福祉較低是相關，不代表有錢不快樂（第 9 條）。</li><li>極端成功者的做法不宜直接模仿，運氣的比重難以量化（第 3、14 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集是一般金融素養，不構成投資、借貸或理財建議，也不推薦任何標的；重大財務決定請諮詢合格專業人員。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Housel）：理財成敗多半不靠智商，而靠行為與情緒；最難的技能是知道「夠了」，不為不需要的錢賭上已擁有的重要事物。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕以個案敘事為主。</div></li><li value=\"2\">作者認為（Housel）：複利的關鍵是長時間不中斷；他指出巴菲特淨資產的絕大部分是在 65 歲之後累積的。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕書中金額與當年富比士估值對不上，見 第 13 條。</div></li><li value=\"3\">作者認為（Housel）：少數「尾事件」決定多數結果，運氣與風險是雙胞胎，不宜直接模仿極端成功者。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">運氣與能力的比重書中未能量化。</div></li><li value=\"4\">作者認為（Housel）：財富是沒花掉、看不見的部分；錢最大的回報是掌控自己的時間，儲蓄率比投資報酬更能掌控；他並以「豪車悖論」說明，旁人看見豪車時想像的是自己坐在駕駛座上，而不是車主。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small></li><li value=\"5\">作者認為（Ravikant）：出賣時間只換到線性收入，要靠股權或資產，並以獨特知識搭配槓桿（資本、人力、程式、媒體）放大判斷力。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕個人創投經驗外推，有倖存者偏差；非投資建議。</div></li><li value=\"6\">作者認為（Ravikant）：替自己的時間設定較高的時薪，低於此價值的事外包，把時間留給思考與判斷。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">「時薪 5,000 美元」是作者自設目標，不可當建議。</div></li><li value=\"7\">作者認為（Ravikant）：快樂是可練習的技能，重點在減少「覺得缺什麼」的欲望。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕個人體悟，非臨床研究；有情緒困擾請諮詢專業人員。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"8\">人常把指數成長當成直線來估（指數成長偏誤），因而低估利率與未來金額；偏誤越大者借得越多、存得越少。看數字還要分名目與實質：臺灣 2025 年（民國 114 年）消費者物價平均上漲 1.66%。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[3] [4]</small><div class=\"note-est\">偏誤與借貸儲蓄行為是相關；CPI 為單一年度，不代表長期通膨。</div></li><li value=\"9\">統合分析顯示：越重視物質與金錢目標的人，個人福祉平均越低，兩者相關程度為小到中等。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[5]</small><div class=\"note-est\">相關，不代表因果；不是說有錢不快樂。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"10\">花錢買時間（例如付費省去雜事）的人生活滿意度較高；田野實驗中，工作成年人把錢花在省時服務後，比花在物品上更快樂。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[6]</small><div class=\"note-est\">大樣本部分為相關；因果來自一項田野實驗。</div></li><li value=\"11\">收入與快樂：2023 年對立雙方合作重分析，多數人的快樂隨收入（對數）持續上升，只有最不快樂的一群出現趨平；瑞典彩券研究則發現大獎得主的生活滿意度提升可持續十年以上，但對快樂與心理健康的效果小得多。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[7] [8]</small><div class=\"note-est\">收入研究是相關（美國樣本）；彩券研究是瑞典脈絡。</div></li><li value=\"12\">頻繁交易與高槓桿常讓散戶吃虧：台灣完整交易資料（1995–1999 年）顯示散戶整體每年落後 3.8 個百分點；美國 2010 年限制外匯保證金槓桿後，高槓桿交易者的虧損減少 40%。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[9] [10]</small><div class=\"note-est\">特定市場與期間；槓桿研究引用 JFE 2019 正式版（原 NBER w24176）。一般金融素養，非投資建議。</div></li><li value=\"13\">查核書中數字：1995 年富比士 400 估計 65 歲的巴菲特身家約 118 億美元，遠高於由書中數字反推的約 30 億美元；「多數財富在 65 歲後累積」的方向仍成立，但比例沒有書中那麼極端。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[11]</small><div class=\"note-est\">初步研究：僅依單一年度富比士估值的當時報導；書中中譯本數字亦請對照原版。</div></li><li value=\"14\">尾事件有實證：美股 1926–2016 年，多數個股的長期持有報酬低於一個月期國庫券，整個市場的淨財富創造集中在約 4% 的公司。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[12]</small><div class=\"note-est\">美國歷史資料，不代表未來；非投資建議。</div></li><li value=\"15\">「長期持股一定賺」受到挑戰：39 個已開發市場 1841–2019 年的資料模擬顯示，分散持有 30 年仍約有 12% 機率跑輸通膨。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[13]</small><div class=\"note-est\">模擬結果依方法而定；歷史不保證未來；非投資建議。</div></li><li value=\"19\">巴菲特在 2025 年 11 月致股東信中表示，年底將由 Greg Abel 接任波克夏的最高主管；因此他不再是現任執行長，本集提到他時用過去式或「已卸任」。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[14]</small><div class=\"note-est\">只確認卸任與接任安排；不涉及任何投資標的或建議。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"16\">5,172 名客服人員的研究：生成式 AI 助理使每小時解決件數平均增加 15%，新手與低技能者受益最大，最資深者速度小增、品質略降。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[15]</small><div class=\"note-est\">單一公司客服工作；「獨特知識」是否被 AI 稀釋仍是推論。</div></li><li value=\"17\">國際勞工組織 2025 年指數：全球約四分之一工作者所在職業對生成式 AI 有某種程度曝險，3.3% 屬最高曝險類別，文書職類最高。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[16]</small><div class=\"note-est\">曝險是任務可被影響的程度，不等於失業。</div></li><li value=\"18\">美國 SEC、NASAA 與 FINRA 2024 年聯合提醒：詐騙者利用 AI 熱潮，宣稱 AI 保證高報酬要特別小心；也不要只依賴 AI 生成的資訊做投資決定。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[17]</small><div class=\"note-est\">美國監理機關提醒；臺灣讀者可查 165 反詐騙管道。</div></li><li value=\"20\">臺灣由內政部警政署設有「165 全民防騙網」；遇到宣稱保證高報酬、要求匯款的投資訊息，可上該網站或撥 165 查證。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[18]</small><div class=\"note-est\">官方查證管道；本集不評論任何個別投資標的或平台。只確認網站與機關名稱，專線號碼 165 為該網站名稱所示。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 18 筆</summary><ol><li value=\"1\">Housel, M.（n.d.）。《金錢心理學》（中譯本）。民主與建設出版社。</li><li value=\"2\">Jorgenson, E.（2023）。《納瓦爾寶典》（中譯本）。天下雜誌。</li><li value=\"3\">STANGO, V., &amp; ZINMAN, J. (2009). Exponential Growth Bias and Household Finance. <i>The Journal of Finance</i>, <i>64</i>(6), 2807–2849. <a href=\"https://doi.org/10.1111/j.1540-6261.2009.01518.x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/j.1540-6261.2009.01518.x</a></li><li value=\"4\">行政院主計總處. (n.d.). . <a href=\"https://ws.dgbas.gov.tw/001/Upload/463/relfile/10980/235723/news11412.pdf\" target=\"_blank\" rel=\"noopener\">https://ws.dgbas.gov.tw/001/Upload/463/relfile/10980/235723/news11412.pdf</a>（擷取日 2026-12-15）</li><li value=\"5\">Dittmar, H., Bond, R., Hurst, M., &amp; Kasser, T. (2014). The relationship between materialism and personal well-being: A meta-analysis. <i>Journal of Personality and Social Psychology</i>, <i>107</i>(5), 879–924. <a href=\"https://doi.org/10.1037/a0037409\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/a0037409</a></li><li value=\"6\">Whillans, A. V., Dunn, E. W., Smeets, P., Bekkers, R., &amp; Norton, M. I. (2017). Buying time promotes happiness. <i>Proceedings of the National Academy of Sciences</i>, <i>114</i>(32), 8523–8527. <a href=\"https://doi.org/10.1073/pnas.1706541114\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.1706541114</a></li><li value=\"7\">Killingsworth, M. A., Kahneman, D., &amp; Mellers, B. (2023). Income and emotional well-being: A conflict resolved. <i>Proceedings of the National Academy of Sciences</i>, <i>120</i>(10), e2208661120. <a href=\"https://doi.org/10.1073/pnas.2208661120\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.2208661120</a></li><li value=\"8\">Lindqvist, E., Östling, R., &amp; Cesarini, D. (2020). Long-Run Effects of Lottery Wealth on Psychological Well-Being. <i>The Review of Economic Studies</i>, <i>87</i>(6), 2703–2726. <a href=\"https://doi.org/10.1093/restud/rdaa006\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/restud/rdaa006</a></li><li value=\"9\">Barber, B. M., Lee, Y.-T., Liu, Y.-J., &amp; Odean, T. (2008). Just How Much Do Individual Investors Lose by Trading?. <i>Review of Financial Studies</i>, <i>22</i>(2), 609–632. <a href=\"https://doi.org/10.1093/rfs/hhn046\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/rfs/hhn046</a></li><li value=\"10\">Heimer, R., &amp; Simsek, A. (2019). Should retail investors’ leverage be limited?. <i>Journal of Financial Economics</i>, <i>132</i>(3), 1–21. <a href=\"https://doi.org/10.1016/j.jfineco.2018.10.017\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.jfineco.2018.10.017</a></li><li value=\"11\">Deseret News. (n.d.). . <a href=\"https://www.deseret.com/1995/10/2/19196342/gates-keeps-his-window-on-no-1-spot/\" target=\"_blank\" rel=\"noopener\">https://www.deseret.com/1995/10/2/19196342/gates-keeps-his-window-on-no-1-spot/</a>（擷取日 2026-12-15）</li><li value=\"12\">Bessembinder, H. (2018). Do stocks outperform Treasury bills?. <i>Journal of Financial Economics</i>, <i>129</i>(3), 440–457. <a href=\"https://doi.org/10.1016/j.jfineco.2018.06.004\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.jfineco.2018.06.004</a></li><li value=\"13\">Anarkulova, A., Cederburg, S., &amp; O’Doherty, M. S. (2022). Stocks for the long run? Evidence from a broad sample of developed markets. <i>Journal of Financial Economics</i>, <i>143</i>(1), 409–433. <a href=\"https://doi.org/10.1016/j.jfineco.2021.06.040\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.jfineco.2021.06.040</a></li><li value=\"14\">Berkshire Hathaway（官方股東信）. (n.d.). . <a href=\"https://www.berkshirehathaway.com/news/nov1025.pdf\" target=\"_blank\" rel=\"noopener\">https://www.berkshirehathaway.com/news/nov1025.pdf</a>（擷取日 2026-12-15）</li><li value=\"15\">Brynjolfsson, E., Li, D., &amp; Raymond, L. (2025). Generative AI at Work. <i>The Quarterly Journal of Economics</i>, <i>140</i>(2), 889–942. <a href=\"https://doi.org/10.1093/qje/qjae044\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/qje/qjae044</a></li><li value=\"16\">Gmyrek, P., Berg, J., Kamiński, K., Konopczyński, F., Ładna, A., Nafradi, B., Rosłaniec, K., Troszyński, M., &amp; International Labour Organization. Research Department (2025). Generative AI and jobs. ILO. <a href=\"https://doi.org/10.54394/hetp0387\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.54394/hetp0387</a></li><li value=\"17\">U.S. SEC Office of Investor Education (investor.gov). (n.d.). . <a href=\"https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/artificial-intelligence-ai-and-investment-fraud-investor-alert\" target=\"_blank\" rel=\"noopener\">https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/artificial-intelligence-ai-and-investment-fraud-investor-alert</a>（擷取日 2026-12-15）</li><li value=\"18\">內政部警政署 165 全民防騙網. (n.d.). . <a href=\"https://165.npa.gov.tw/\" target=\"_blank\" rel=\"noopener\">https://165.npa.gov.tw/</a>（擷取日 2026-12-15）</li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "Housel 認為錢最大的回報是什麼？",
    "o": [
     "讓別人看見自己的財富",
     "掌控自己的時間",
     "保證打敗市場",
     "不必再做任何決定"
    ],
    "a": 1,
    "w": "這是作者觀點；他也認為儲蓄率比投資報酬更能掌控。"
   },
   {
    "q": "指數成長偏誤指的是？",
    "o": [
     "高估複利的效果",
     "把指數成長當直線估，低估未來金額",
     "只買指數型商品",
     "認為物價永遠不變"
    ],
    "a": 1,
    "w": "研究中偏誤越大者借得越多、存得越少，屬相關。"
   },
   {
    "q": "美股 1926–2016 年的個股研究發現什麼？",
    "o": [
     "多數個股大幅勝過國庫券",
     "淨財富創造集中在約 4% 的公司",
     "每家公司貢獻差不多",
     "保證未來也一樣"
    ],
    "a": 1,
    "w": "這是美國歷史資料，不代表未來。"
   },
   {
    "q": "美國監理機關 2024 年對 AI 與投資的提醒是？",
    "o": [
     "AI 推薦的一定安全",
     "宣稱 AI 保證高報酬要特別小心",
     "只要用 AI 就合法",
     "不需要查證任何資訊"
    ],
    "a": 1,
    "w": "也不要只依賴 AI 生成的資訊做投資決定。"
   }
  ],
  "next": "下一集：滾雪球，還是花光？一邊是長期儲蓄，一邊是死前歸零，你站哪裡？"
 },
 {
  "no": 4,
  "id": "u04",
  "phase": 1,
  "tier": "Tier 1｜存與花的平衡",
  "title": "滾雪球，還是花光？",
  "hook": "錢存到最後一刻，和在還能享受時花掉，你怕哪一種遺憾？",
  "tags": "儲蓄、死前歸零、生命週期、長壽風險、體驗、AI 理財",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "兩條人生曲線"
   },
   {
    "t": 112,
    "title": "生命週期假說"
   },
   {
    "t": 225,
    "title": "你會活多久"
   },
   {
    "t": 337,
    "title": "退休後花得比想像慢"
   },
   {
    "t": 450,
    "title": "怕花完與年金框架"
   },
   {
    "t": 562,
    "title": "體驗、記憶與給予"
   },
   {
    "t": 675,
    "title": "延遲享受與自動儲蓄"
   },
   {
    "t": 787,
    "title": "AI 理財與收入變數"
   }
  ],
  "formula": "W_{t+1}=(W_t+Y_t-C_t)\\times(1+r)",
  "pre": [
   {
    "q": "人退休後，通常會很快把存款花掉嗎？",
    "a": "許多人花得比預期慢。美國 EBRI 的分析（智庫報告，初步研究）發現，退休前非房屋資產 50 萬美元以上者，前 20 年內資產中位數只減少 11.8%；但低資產族群不可一概而論。"
   },
   {
    "q": "同一筆年金，換個說法會改變你的選擇嗎？",
    "a": "研究中用終身消費描述時，72% 偏好終身年金勝過儲蓄帳戶；用投資特性描述時只剩 21%。這是假設情境的問卷。"
   },
   {
    "q": "花錢買體驗一定比買東西快樂很多嗎？",
    "a": "效果存在但不大（d = 0.38），約三分之一可能來自出版偏誤，也會因人與情境而減弱。"
   }
  ],
  "terms": [
   {
    "zh": "生命週期假說",
    "en": "life-cycle hypothesis",
    "m": "",
    "d": "收入高時儲蓄、收入低時動用，讓一生消費較平穩的理論模型。"
   },
   {
    "zh": "死前歸零",
    "en": "Die with Zero",
    "m": "",
    "d": "Perkins 的主張：在健康、時間與金錢間取得平衡，不以死時錢最多為目標。"
   },
   {
    "zh": "記憶股息",
    "en": "memory dividend",
    "m": "",
    "d": "作者的比喻：早點累積體驗，之後能反覆回味。"
   },
   {
    "zh": "年金",
    "en": "annuity",
    "m": "",
    "d": "以一筆錢換取持續給付，用來降低活太久而錢用完的風險。"
   },
   {
    "zh": "框架效應",
    "en": "framing effect",
    "m": "",
    "d": "同一件事換一種描述，選擇就跟著改變。"
   },
   {
    "zh": "容錯空間",
    "en": "room for error",
    "m": "",
    "d": "為意外與估錯預留的餘裕。"
   }
  ],
  "practice": {
   "intro": "用研究數字練比例。標明「假設」的金額只用來示範算法。",
   "items": [
    {
     "q": "假設非房屋資產為 500,000 美元，依 EBRI 分析的中位數降幅 11.8% 示範，20 年後剩多少美元？",
     "a": 441000,
     "tol": 100,
     "hint": "500000 × (1 − 0.118)；中位數降幅不是個人預測"
    },
    {
     "q": "「明天存更多」首次實施者平均儲蓄率由 3.5% 升到 13.6%。假設月薪 50,000 元，每月多存多少元？",
     "a": 5050,
     "tol": 1,
     "hint": "50000 × (0.136 − 0.035)"
    },
    {
     "q": "美國 2022 年家戶淨值中位數：65–74 歲 40.99 萬美元、75 歲以上 33.56 萬美元，相差幾萬美元？（到小數二位）",
     "a": 7.43,
     "tol": 0.01,
     "hint": "40.99 − 33.56；這是不同世代的比較"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "存與花不是二選一：為不確定的未來留容錯空間，也在健康和時間還在時安排重要的體驗。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>「記憶股息」是比喻，沒有被量測過（第 2、12 條）。</li><li>淨資產高峰落在 45–60 歲、給子女的年齡區間，都是作者的判斷，不是實證（第 3、4 條）。</li><li>橫斷資料比較的是不同世代，不能當成同一個人老後的資產軌跡（第 9 條）。</li><li>退休者花得慢不代表大家都存太多，低資產者可能很快耗盡（第 10 條）。</li><li>棉花糖實驗重做後關聯明顯縮小，不能用一次忍耐預言人生（第 14 條）。</li><li>自動儲蓄有效，但長期效果比早期研究小（第 15 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集是一般金融素養，不構成投資、保險、稅務或理財建議；年金、贈與等事項請諮詢合格專業人員。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Perkins）：人生是體驗的總和，理財目標不是死時錢最多，而是在健康、時間與金錢間取得平衡，以「死前歸零」扭轉只存不花的慣性。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">作者也承認無法精準歸零；主要適用有餘裕儲蓄者。</div></li><li value=\"2\">作者認為（Perkins）：早點投資體驗，之後能持續領取回憶帶來的「記憶股息」。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕「股息、複利」是比喻，未被量測；相近研究見 第 13 條。</div></li><li value=\"3\">作者認為（Perkins）：給子女的錢宜在對方約 26–35 歲時給，做公益也應趁在世時。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕年齡區間來自作者判斷與推特非正式投票；贈與涉及稅法，請諮詢專業人員。</div></li><li value=\"4\">作者認為（Perkins）：把人生分成 5–10 年的時段安排體驗；多數人淨資產高峰宜落在 45–60 歲間的某個日期，之後開始動用。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕依虛擬人物模擬，非實證；不是個人理財建議。</div></li><li value=\"5\">作者認為（Housel）：要為意外留容錯空間、為不確定的事持續儲蓄，能讓人睡得著、撐得久的計畫勝過理論最佳解。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">與「死前歸零」形成對照。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"6\">生命週期假說：理性的人在收入高時儲蓄、收入低時動用，讓一生消費較平穩。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[3]</small><div class=\"note-est\">這是理論模型，實際行為常偏離。</div></li><li value=\"7\">人常估不準自己能活多久：年輕人往往低估自己活下去的機率，年紀大的人則高估；依模型推算，這會讓年輕人存太少、退休者動用資產太慢。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[4]</small><div class=\"note-est\">行為後果部分來自模型校準；2015 年工作論文寫「短期高估死亡、長期高估存活」，2019 JF 正式版摘要改依年齡區分，講稿採正式版（審查 R1 領域專家，2026-12-15）。</div></li><li value=\"8\">臺灣期間生命表可當規劃起點：內政部 114 年簡易生命表，國人平均壽命 81.27 歲（男 77.93、女 84.75）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[5]</small><div class=\"note-est\">出生時預期壽命是期間統計，不是個人壽命預測。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"9\">美國聯準會消費者財務調查（2022 年）：家戶淨值中位數 65–74 歲為 40.99 萬美元、75 歲以上 33.56 萬美元；書中引用的舊版資料則是 75 歲以上最高。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[6]</small><div class=\"note-est\">橫斷資料比較不同世代，不等於同一人老後的資產變化；2022 年幣值。</div></li><li value=\"10\">許多退休者花得比預期慢，但不可一概而論：美國 EBRI 2018 年分析發現，退休前非房屋資產 50 萬美元以上者，前 20 年內資產中位數減少 11.8%；EBRI 2026 年更新版（HRS 1992–2022）顯示退休約 20 年後，低、中、高資產組非房屋資產中位數分別減少 43%、30%、42%，低資產且無固定收入者減少 89%、有 DB 給付者減少 29%（分組與年數不同，不可直接比較）；另一追蹤研究顯示整體支出只是小幅下降，較大下降多見於因健康提早退休的低資產者。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[7] [8] [9]</small><div class=\"note-est\">初步研究：智庫報告、美國樣本、2015 年幣值；2018 與 2026 兩份報告分組、年數與口徑不同，講稿兩者並陳、不以 11.8% 為主訊息；支出研究（Hurd &amp; Rohwedder）顯示退休前後支出只小幅下降，符合平穩消費，不單獨當成「老人花得慢」的證據；支出研究為 NBER 工作論文。2026 版 43／30／42／89／29% 來自審查者查證的官方摘要，2026-12-15 主控已對 EBRI 官方報告頁（ebri.org/content/asset-decumulation-over-retirement…）原文核對：21–22 年後 −43／−30／−42%、低資產無固定收入 −89%、有 DB −29%，一致。</div></li><li value=\"11\">年金少人買，部分原因是「框架」：用終身消費來描述時 72% 偏好終身年金勝過儲蓄帳戶，用投資特性描述時只剩 21%。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[10] [11]</small><div class=\"note-est\">問卷假設情境、美國樣本；不推薦任何保險商品。</div></li><li value=\"12\">體驗比物品更讓人快樂的效果存在但不大（d = 0.38），約三分之一可能來自出版偏誤；對社經地位較低者、獨自進行或負面的體驗會減弱。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[12]</small><div class=\"note-est\">多為自陳與短期實驗。</div></li><li value=\"13\">「為別人花錢比較快樂」的大型預先註冊重複研究結果不一：實際購買給需要幫助的人時成立，單純回憶花錢經驗時未重現。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[13]</small><div class=\"note-est\">效果依做法而定。</div></li><li value=\"14\">棉花糖實驗重做後，延遲滿足與 15 歲成就的關聯只有原研究的一半，控制家庭背景與早期認知後再減少三分之二。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[14]</small><div class=\"note-est\">相關研究；樣本聚焦母親未讀完大學的兒童。</div></li><li value=\"15\">自動化儲蓄有效但長期效果比早期研究小：「明天存更多」首次實施者平均儲蓄率由 3.5% 升到 13.6%；2024 年分析九個 401(k) 方案則估計自動加入只讓穩態儲蓄率增加所得的 0.6%。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[15] [16]</small><div class=\"note-est\">美國雇主退休金制度；第二篇為 NBER 工作論文（初步研究）。兩者是不同機制：SMarT＝員工自願加入後的自動調升（3.5%→13.6% 只算加入方案者，40 個月內）；Choi 等＝自動加入對全體新進員工的長期淨效果 0.6%，預設自動調升 0.3%，不可把 0.6% 直接當成 SMarT 的長期縮水。</div></li><li value=\"19\">同一份重複研究的第三個實驗（5,199 人）調整做法、提高投入後，回憶「為別人花錢」的組別又報告較快樂，但差異很小；作者的整體結論是支持「為別人花錢促進快樂」，但效果大小取決於方法（實驗 1 為 712 名學生實際買東西給需要幫助的陌生人，實驗 2 為 1,950 位成人回憶花錢經驗）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[13]</small><div class=\"note-est\">差異很小；實驗 1 為學生樣本；補充 第 13 條，避免把實驗 2 的未重現讀成「整體不成立」。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"16\">有研究發現 GPT-4 能依風險承受度給出看似合適的投資組合，但偏重本土市場、對投資期間不敏感，作者認為還不能提供完整理財顧問服務。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[17]</small><div class=\"note-est\">預印本；模型版本已更新多次；非投資建議。</div></li><li value=\"17\">金管會 2024 年 6 月 20 日發布「金融業運用人工智慧（AI）指引」，屬行政指導，要求金融機構對 AI（含第三方生成式 AI）做風險管理。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[18]</small><div class=\"note-est\">規範對象是金融機構，不保證個人使用聊天機器人的建議品質。</div></li><li value=\"18\">收入假設可能要重估：美國薪資資料（至 2026 年 6 月）顯示，AI 曝險高職業中 22–25 歲受僱者比對照推估少約 19%，資深者無類似落差；作者強調這是描述性型態，不是因果估計。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[19]</small><div class=\"note-est\">引用標籤用「Stanford Digital Economy Lab, 2026」，不寫個別作者（更新頁作者未核）；預印本（工作論文）；美國 ADP 資料。EP04 R1 後講稿已刪除此段（延伸推論、偏離主線），帳本保留備查；「未見全經濟大規模失業」只在原頁脈絡，verified 欄未收錄，若日後再用須補原句。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 19 筆</summary><ol><li value=\"1\">Perkins, B.（n.d.）。《別把你的錢留到死》（中譯本）。遠流出版。</li><li value=\"2\">Housel, M.（n.d.）。《金錢心理學》（中譯本）。民主與建設出版社。</li><li value=\"3\">Modigliani, F. (1986). Life Cycle, Individual Thrift, and the Wealth of Nations. <i>Science</i>, <i>234</i>(4777), 704–712. <a href=\"https://doi.org/10.1126/science.234.4777.704\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/science.234.4777.704</a></li><li value=\"4\">HEIMER, R. Z., MYRSETH, K. O. R., &amp; SCHOENLE, R. S. (2019). YOLO: Mortality Beliefs and Household Finance Puzzles. <i>The Journal of Finance</i>, <i>74</i>(6), 2957–2996. <a href=\"https://doi.org/10.1111/jofi.12828\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/jofi.12828</a></li><li value=\"5\">內政部. (n.d.). . <a href=\"https://www.moi.gov.tw/News_Content.aspx?n=2&amp;s=340439\" target=\"_blank\" rel=\"noopener\">https://www.moi.gov.tw/News_Content.aspx?n=2&amp;s=340439</a>（擷取日 2026-12-15）</li><li value=\"6\">Board of Governors of the Federal Reserve System. (n.d.). . <a href=\"https://www.federalreserve.gov/publications/files/scf23.pdf\" target=\"_blank\" rel=\"noopener\">https://www.federalreserve.gov/publications/files/scf23.pdf</a>（擷取日 2026-12-15）</li><li value=\"7\">Employee Benefit Research Institute. (n.d.). . <a href=\"https://www.ebri.org/crawler/view/asset-decumulation-or-asset-preservation-what-guides-retirement-spending\" target=\"_blank\" rel=\"noopener\">https://www.ebri.org/crawler/view/asset-decumulation-or-asset-preservation-what-guides-retirement-spending</a>（擷取日 2026-12-15）</li><li value=\"8\">Employee Benefit Research Institute（2026-04-30 Issue Brief，更新版）. (n.d.). . <a href=\"https://www.ebri.org/content/asset-decumulation-over-retirement-and-the-role-of-guaranteed-income-streams\" target=\"_blank\" rel=\"noopener\">https://www.ebri.org/content/asset-decumulation-over-retirement-and-the-role-of-guaranteed-income-streams</a>（擷取日 2026-12-15）</li><li value=\"9\">Hurd, M., &amp; Rohwedder, S. (2008). The Retirement Consumption Puzzle:  Actual Spending Change in Panel Data. National Bureau of Economic Research. <a href=\"https://doi.org/10.3386/w13929\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.3386/w13929</a></li><li value=\"10\">Brown, J. R., Kling, J. R., Mullainathan, S., &amp; Wrobel, M. V. (2008). Why Don't People Insure Late-Life Consumption? A Framing Explanation of the Under-Annuitization Puzzle. <i>American Economic Review</i>, <i>98</i>(2), 304–309. <a href=\"https://doi.org/10.1257/aer.98.2.304\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1257/aer.98.2.304</a></li><li value=\"11\">Brown, J., Kling, J., Mullainathan, S., &amp; Wrobel, M. (2008). Why Don't People Insure Late Life Consumption: A Framing Explanation of the Under-Annuitization Puzzle. National Bureau of Economic Research. <a href=\"https://doi.org/10.3386/w13748\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.3386/w13748</a></li><li value=\"12\">Weingarten, E., &amp; Goodman, J. K. (2020). Re-examining the Experiential Advantage in Consumption: A Meta-Analysis and Review. <i>Journal of Consumer Research</i>, <i>47</i>(6), 855–877. <a href=\"https://doi.org/10.1093/jcr/ucaa047\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/jcr/ucaa047</a></li><li value=\"13\">Aknin, L. B., Dunn, E. W., Proulx, J., Lok, I., &amp; Norton, M. I. (2020). Does spending money on others promote happiness?: A registered replication report. <i>Journal of Personality and Social Psychology</i>, <i>119</i>(2), e15–e26. <a href=\"https://doi.org/10.1037/pspa0000191\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/pspa0000191</a></li><li value=\"14\">Watts, T. W., Duncan, G. J., &amp; Quan, H. (2018). Revisiting the Marshmallow Test: A Conceptual Replication Investigating Links Between Early Delay of Gratification and Later Outcomes. <i>Psychological Science</i>, <i>29</i>(7), 1159–1177. <a href=\"https://doi.org/10.1177/0956797618761661\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797618761661</a></li><li value=\"15\">Thaler, R. H., &amp; Benartzi, S. (2004). Save More Tomorrow™: Using Behavioral Economics to Increase Employee Saving. <i>Journal of Political Economy</i>, <i>112</i>(S1), S164–S187. <a href=\"https://doi.org/10.1086/380085\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1086/380085</a></li><li value=\"16\">Choi, J., Laibson, D., Cammarota, J., Lombardo, R., &amp; Beshears, J. (2024). Smaller than We Thought? The Effect of Automatic Savings Policies. National Bureau of Economic Research. <a href=\"https://doi.org/10.3386/w32828\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.3386/w32828</a></li><li value=\"17\">Fieberg, C., Hornuf, L., &amp; Streich, D. (2023). Using GPT-4 for Financial Advice. Elsevier BV. <a href=\"https://doi.org/10.2139/ssrn.4499485\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.2139/ssrn.4499485</a></li><li value=\"18\">金融監督管理委員會. (n.d.). . <a href=\"https://www.fsc.gov.tw/ch/home.jsp?id=96&amp;parentpath=0%2C2&amp;mcustomize=news_view.jsp&amp;dataserno=202406200001&amp;dtable=News\" target=\"_blank\" rel=\"noopener\">https://www.fsc.gov.tw/ch/home.jsp?id=96&amp;parentpath=0%2C2&amp;mcustomize=news_view.jsp&amp;dataserno=202406200001&amp;dtable=News</a>（擷取日 2026-12-15）</li><li value=\"19\">Stanford Digital Economy Lab. (n.d.). . <a href=\"https://digitaleconomy.stanford.edu/news/canariesaug26/\" target=\"_blank\" rel=\"noopener\">https://digitaleconomy.stanford.edu/news/canariesaug26/</a>（擷取日 2026-12-15）</li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "生命週期假說的核心是什麼？",
    "o": [
     "一生都不花錢",
     "收入高時儲蓄、收入低時動用",
     "退休後收入最高",
     "人人都完全理性"
    ],
    "a": 1,
    "w": "它是理論模型，實際行為常偏離。"
   },
   {
    "q": "人對自己能活多久的估計，研究發現什麼？",
    "o": [
     "非常準確",
     "短期高估死亡機率、長期高估存活機率",
     "永遠低估存活機率",
     "和理財毫無關係"
    ],
    "a": 1,
    "w": "依模型推算，這可能讓年輕人存太少、退休者花不完。"
   },
   {
    "q": "「為別人花錢比較快樂」的大型重複研究結果如何？",
    "o": [
     "全部成立",
     "全部推翻",
     "實際給需要幫助的人時成立，單純回憶時未重現",
     "沒有人做過"
    ],
    "a": 2,
    "w": "效果依做法而定。"
   },
   {
    "q": "金管會 2024 年的 AI 指引主要規範誰？",
    "o": [
     "所有使用聊天機器人的民眾",
     "金融機構",
     "只規範學校",
     "只規範外國公司"
    ],
    "a": 1,
    "w": "它是行政指導，不保證個人向聊天機器人問到的建議品質。"
   }
  ],
  "next": "下一集：大腦怎麼學。哪些讀書法有證據，哪些只是感覺有用？"
 },
 {
  "no": 5,
  "id": "u05",
  "phase": 2,
  "tier": "Tier 2｜學習的底層功夫",
  "title": "大腦怎麼學",
  "hook": "你花很多時間在讀書，但用的方法有多少經得起研究檢驗？",
  "tags": "學習方法、提取練習、間隔複習、睡眠、腦科學迷思、AI 家教",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "你的讀書法有證據嗎"
   },
   {
    "t": 112,
    "title": "學習的四大支柱"
   },
   {
    "t": 225,
    "title": "自己考自己"
   },
   {
    "t": 337,
    "title": "間隔要拉多長"
   },
   {
    "t": 450,
    "title": "睡眠幫了多少"
   },
   {
    "t": 562,
    "title": "分心與學習迷思"
   },
   {
    "t": 675,
    "title": "腦部掃描能分型嗎"
   },
   {
    "t": 787,
    "title": "AI 是拐杖還是鷹架"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "重讀和畫重點，是高效率的讀書法嗎？",
    "a": "回顧研究把練習測驗與分散練習評為高效用；重讀與畫重點則不穩定地提升表現。"
   },
   {
    "q": "依照「視覺型、聽覺型」來教學，有充分證據嗎？",
    "a": "缺乏充分證據。2024 年統合分析雖見小幅整體差異，作者仍認為太小、太少見，不值得推廣。"
   },
   {
    "q": "練習時有 AI 幫忙、分數變高，代表學會了嗎？",
    "a": "不一定。一項高中數學田野實驗中，用無防護版本的學生在拿掉 AI 後，表現比沒用過的學生低 17%。"
   }
  ],
  "terms": [
   {
    "zh": "提取練習",
    "en": "retrieval practice",
    "m": "",
    "d": "不看資料、自己回想或測驗，藉此加強記憶。"
   },
   {
    "zh": "分散練習",
    "en": "distributed practice",
    "m": "",
    "d": "把複習拆開、間隔著做，而不是一次塞完。"
   },
   {
    "zh": "主動學習",
    "en": "active learning",
    "m": "",
    "d": "學習者在課堂上動手解題、討論與回應，而非只聽講。"
   },
   {
    "zh": "睡眠鞏固",
    "en": "sleep consolidation",
    "m": "",
    "d": "睡眠期間記憶趨於穩固的現象；效果大小仍有爭議。"
   },
   {
    "zh": "成長心態",
    "en": "growth mindset",
    "m": "",
    "d": "相信能力可以透過努力與方法改變的信念。"
   },
   {
    "zh": "SPECT",
    "en": "single-photon emission computed tomography",
    "m": "",
    "d": "一種腦部功能影像；用它做個人分型未獲精神醫學界認可。"
   }
  ],
  "practice": {
   "intro": "用研究給的比例安排複習日，再看主動學習的數字。這些比例是研究觀察，不是固定公式。",
   "items": [
    {
     "q": "距考試 7 天，若間隔取研究觀察到的下緣 20%，大約隔幾天複習？（到小數一位）",
     "a": 1.4,
     "tol": 0.1,
     "hint": "7 × 0.2"
    },
    {
     "q": "距考試 365 天，若間隔取 10%，大約隔幾天複習？（到小數一位）",
     "a": 36.5,
     "tol": 0.5,
     "hint": "365 × 0.1"
    },
    {
     "q": "假設主動學習班的不及格率是 20%，若講授班的可能約為 1.5 倍，是百分之幾？",
     "a": 30,
     "tol": 0.1,
     "hint": "20 × 1.5（20% 是示範用的假設值）"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "少一點重讀，多一點自我測驗與分散練習；睡眠有幫助但不是魔法，AI 要當鷹架而不是拐杖。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>最佳複習間隔沒有固定比例，「一律取 20%」不成立（第 7 條）。</li><li>睡眠對記憶有幫助，但效果偏小、依任務而定，部分發現無法重現（第 9、10 條）。</li><li>依學習風格教學缺乏充分證據；成長心態的整體效果偏弱（第 12、13 條）。</li><li>四大支柱是作者整理的框架，不是單一實驗驗證的模型（第 1 條）。</li><li>SPECT 分型不是診斷工具；腦部影像主要仍是研究工具（第 3、14、15 條）。</li><li>AI 家教的好結果來自單一院校的特製系統，不能推論到一般聊天機器人（第 17、18 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集提到注意力、睡眠與腦部影像，是一般衛教，不是個人醫療建議；有身心疑慮請諮詢醫師。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Dehaene）：學習靠四大支柱——注意力、主動參與、錯誤回饋與睡眠固化。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕「四大支柱」是作者的整理框架，不是單一實驗驗證的模型。</div></li><li value=\"2\">作者認為（Dehaene）：人腦在數據效率與抽象推理上仍勝過人工智慧。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕書中的 AI 比較停留在出版當時的深度學習，不可直接套用到現今的大型語言模型。腳本審查 r1（2026-12-15）：講稿已刪除這兩句 AI 比較，本集不引用 第 2 條；保留於帳本供日後使用。</div></li><li value=\"3\">作者認為（Amen）：依腦部 SPECT 掃描可把大腦分成不同類型，並據此調整學習方法。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕講稿措辭（審查 r1）：只說「目前沒有可靠的對照研究支持用掃描分型」，不說「精神醫學界不認可」，因為 第 14 條、第 15 條 兩份 APA 文件都沒有直接評論亞曼的分型。見 第 14 條、第 15 條。不介紹為診斷方法；有身心疑慮請諮詢醫師。</div></li><li value=\"4\">作者認為（Amen）：遠離手機、主動做筆記、用聯想與助記法建立知識框架，可提升學習效率。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕書中多項比率來自個人經驗，缺對照實驗。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"5\">回顧多種學習技巧後，研究者把「練習測驗」與「分散練習」評為高效用；重讀與畫重點則不穩定地提升表現。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[3]</small></li><li value=\"6\">課堂情境的統合分析顯示，測驗（提取練習）使學業成績中度提升（g = 0.499）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[4]</small></li><li value=\"8\">兩次練習之間睡一覺，在一項 40 人的外語詞彙實驗中，重學所需練習量約減半，1 週與 6 個月後記得更好。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">樣本小、單一實驗。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"7\">最佳複習間隔沒有固定比例：一項逾 1,350 人的研究中，距考試 1 週時約為 20–40%，距考試 1 年時降到約 5–10%。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[6]</small><div class=\"note-est\">書中常見的「固定 20%」應修正；遺忘曲線動畫標明是示意模型。</div></li><li value=\"9\">睡眠對情節記憶有幫助，但在校正選擇性發表後，整體效果偏小（g = 0.28）且仍顯著。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[7]</small></li><li value=\"10\">近年回顧指出，睡眠對記憶的效果比過去以為的更小、更依任務而定，部分關鍵發現無法重現。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[8]</small><div class=\"note-est\">敘述性回顧；「睡眠固化」仍有爭議。</div></li><li value=\"11\">大學 STEM 課程的統合分析（225 項研究）顯示，主動學習使考試與概念測驗平均高 0.47 個標準差；純講授班不及格的可能約為 1.5 倍。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[9]</small></li><li value=\"12\">成長心態與學業成績的關聯及介入效果整體偏弱，學業落後或弱勢學生可能較受益。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[10] [11]</small></li><li value=\"13\">「依學習風格（視覺型、聽覺型等）教學」缺乏充分證據；2024 年統合分析雖見小幅整體差異，作者仍認為太小、太少見，不值得推廣。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[12] [13]</small><div class=\"note-est\">g=0.31 的 95% 信賴區間約 [0.05, 0.57]（原文摘要）；不能讀成零，也不能與其他研究的效果量直接比大小。講稿用「小幅好處」「作者認為太小、太少見」。</div></li><li value=\"14\">美國精神醫學會期刊上專家小組的短文（兩頁特別文章）指出：除神經認知障礙外，神經影像尚未對個別病人的精神科診斷或治療產生顯著影響，主要仍是研究工具。講稿措辭「專家小組的短文」「尚未產生顯著影響」（審查 r1）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[14]</small><div class=\"note-est\">SPECT 爭議；不給個人醫療建議，有疑慮請諮詢醫師。</div></li><li value=\"15\">美國精神醫學會 2005 年資源文件認為：現有證據不支持用腦部影像對兒童與青少年做精神疾病的臨床診斷或治療。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[15]</small><div class=\"note-est\">文件年代較早，且載明為委員會意見；與 第 13 條 併用。</div></li><li value=\"16\">大學課堂實驗中（118 名學生），上課分心用電子裝置沒有明顯降低當堂理解，卻降低長期記憶與考試成績。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[16]</small><div class=\"note-est\">單一課程研究；「同班未用裝置者成績也受影響」未取得原文，需保守表述。年份統一 2019（期刊卷期年；DOI 年 2018 為線上首發）。研究只量當堂理解與之後成績，沒量主觀感覺；講稿只說「當堂看不出差別，代價可能之後才出現」；「手機放另一個房間」非本研究結果，實驗室只說「從課堂研究延伸的建議」。</div></li><li value=\"19\">「測驗效應」在教材很複雜時可能變小甚至消失；這點仍有爭論，後續也有回顧支持測驗對複雜教材有效。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[17]</small><div class=\"note-est\">敘述性論證（van Gog 與 Sweller），非統合分析；講稿只用「可能變小、仍有爭論」，不下結論。planner 於 2026-12-15 以 WebSearch 找最強反例時新增。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"17\">高中數學田野實驗（近千名學生，摘要原文 nearly a thousand）：有 GPT-4 可用時練習表現提高，但拿掉後，用無防護版本的學生表現比沒用過的學生低 17%；加上引導式設計大致減輕傷害。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[18] [19]</small><div class=\"note-est\">原文有更正啟事（2025-08-20）；已讀更正全文（PMC12403119），只更正 Osbert Bastani 的所屬單位（排版錯誤），數字不變，17% 照原文。</div></li><li value=\"18\">一項大學生隨機試驗中，依教學原理設計的 AI 家教讓學生用更少時間學到更多，勝過課堂主動學習。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[20]</small><div class=\"note-est\">單一院校、特製系統，不能推論到一般聊天機器人。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 20 筆</summary><ol><li value=\"1\">Dehaene, S.（n.d.）。《AI時代，大腦如何精準學習》（中譯本）。遠流出版。</li><li value=\"2\">Amen, D. G.（2020）。《硬核大腦》（中譯本）。中國青年出版社。</li><li value=\"3\">Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., &amp; Willingham, D. T. (2013). Improving Students’ Learning With Effective Learning Techniques. <i>Psychological Science in the Public Interest</i>, <i>14</i>(1), 4–58. <a href=\"https://doi.org/10.1177/1529100612453266\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/1529100612453266</a></li><li value=\"4\">Yang, C., Luo, L., Vadillo, M. A., Yu, R., &amp; Shanks, D. R. (2021). Testing (quizzing) boosts classroom learning: A systematic and meta-analytic review. <i>Psychological Bulletin</i>, <i>147</i>(4), 399–435. <a href=\"https://doi.org/10.1037/bul0000309\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/bul0000309</a></li><li value=\"5\">Mazza, S., Gerbier, E., Gustin, M.-P., Kasikci, Z., Koenig, O., Toppino, T. C., &amp; Magnin, M. (2016). Relearn Faster and Retain Longer. <i>Psychological Science</i>, <i>27</i>(10), 1321–1330. <a href=\"https://doi.org/10.1177/0956797616659930\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797616659930</a></li><li value=\"6\">Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., &amp; Pashler, H. (2008). Spacing Effects in Learning. <i>Psychological Science</i>, <i>19</i>(11), 1095–1102. <a href=\"https://doi.org/10.1111/j.1467-9280.2008.02209.x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/j.1467-9280.2008.02209.x</a></li><li value=\"7\">Berres, S., &amp; Erdfelder, E. (2021). The sleep benefit in episodic memory: An integrative review and a\n\t\t\t\t\t\tmeta-analysis. <i>Psychological Bulletin</i>, <i>147</i>(12), 1309–1353. <a href=\"https://doi.org/10.1037/bul0000350\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/bul0000350</a></li><li value=\"8\">Cordi, M. J., &amp; Rasch, B. (2021). How robust are sleep-mediated memory benefits?. <i>Current Opinion in Neurobiology</i>, <i>67</i>, 1–7. <a href=\"https://doi.org/10.1016/j.conb.2020.06.002\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.conb.2020.06.002</a></li><li value=\"9\">Freeman, S., Eddy, S. L., McDonough, M., Smith, M. K., Okoroafor, N., Jordt, H., &amp; Wenderoth, M. P. (2014). Active learning increases student performance in science, engineering, and mathematics. <i>Proceedings of the National Academy of Sciences</i>, <i>111</i>(23), 8410–8415. <a href=\"https://doi.org/10.1073/pnas.1319030111\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.1319030111</a></li><li value=\"10\">Sisk, V. F., Burgoyne, A. P., Sun, J., Butler, J. L., &amp; Macnamara, B. N. (2018). To What Extent and Under Which Circumstances Are Growth Mind-Sets Important to Academic Achievement? Two Meta-Analyses. <i>Psychological Science</i>, <i>29</i>(4), 549–571. <a href=\"https://doi.org/10.1177/0956797617739704\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797617739704</a></li><li value=\"11\">Yeager, D. S., Hanselman, P., Walton, G. M., Murray, J. S., Crosnoe, R., Muller, C., Tipton, E., Schneider, B., Hulleman, C. S., Hinojosa, C. P., Paunesku, D., Romero, C., Flint, K., Roberts, A., Trott, J., Iachan, R., Buontempo, J., Yang, S. M., Carvalho, C. M., … Dweck, C. S. (2019). A national experiment reveals where a growth mindset improves achievement. <i>Nature</i>, <i>573</i>(7774), 364–369. <a href=\"https://doi.org/10.1038/s41586-019-1466-y\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1038/s41586-019-1466-y</a></li><li value=\"12\">Clinton-Lisell, V., &amp; Litzinger, C. (2024). Is it really a neuromyth? A meta-analysis of the learning styles matching hypothesis. <i>Frontiers in Psychology</i>, <i>15</i>, 1428732. <a href=\"https://doi.org/10.3389/fpsyg.2024.1428732\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.3389/fpsyg.2024.1428732</a></li><li value=\"13\">Pashler, H., McDaniel, M., Rohrer, D., &amp; Bjork, R. (2008). Learning Styles. <i>Psychological Science in the Public Interest</i>, <i>9</i>(3), 105–119. <a href=\"https://doi.org/10.1111/j.1539-6053.2009.01038.x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/j.1539-6053.2009.01038.x</a></li><li value=\"14\">First, M. B., Drevets, W. C., Carter, C., Dickstein, D. P., Kasoff, L., Kim, K. L., McConathy, J., Rauch, S., Saad, Z. S., Savitz, J., Seymour, K. E., Sheline, Y. I., &amp; Zubieta, J.-K. (2018). Clinical Applications of Neuroimaging in Psychiatric Disorders. <i>American Journal of Psychiatry</i>, <i>175</i>(9), 915–916. <a href=\"https://doi.org/10.1176/appi.ajp.2018.1750701\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1176/appi.ajp.2018.1750701</a></li><li value=\"15\">American Psychiatric Association. (n.d.). . <a href=\"https://www.psychiatry.org/getattachment/16790993-5541-441c-a95b-9d1a63f24649/Resource-Document-2005-SPECT.pdf\" target=\"_blank\" rel=\"noopener\">https://www.psychiatry.org/getattachment/16790993-5541-441c-a95b-9d1a63f24649/Resource-Document-2005-SPECT.pdf</a>（擷取日 2026-12-15）</li><li value=\"16\">Glass, A. L., &amp; Kang, M. (2018). Dividing attention in the classroom reduces exam performance. <i>Educational Psychology</i>, <i>39</i>(3), 395–408. <a href=\"https://doi.org/10.1080/01443410.2018.1489046\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1080/01443410.2018.1489046</a></li><li value=\"17\">van Gog, T., &amp; Sweller, J. (2015). Not New, but Nearly Forgotten: the Testing Effect Decreases or even Disappears as the Complexity of Learning Materials Increases. <i>Educational Psychology Review</i>, <i>27</i>(2), 247–264. <a href=\"https://doi.org/10.1007/s10648-015-9310-x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1007/s10648-015-9310-x</a></li><li value=\"18\">Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., &amp; Mariman, R. (2025). Generative AI without guardrails can harm learning: Evidence from high school mathematics. <i>Proceedings of the National Academy of Sciences</i>, <i>122</i>(26), e2422633122. <a href=\"https://doi.org/10.1073/pnas.2422633122\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.2422633122</a></li><li value=\"19\">Correction for Bastani et al., Generative AI without guardrails can harm learning: Evidence from high school mathematics. (2025). <i>Proceedings of the National Academy of Sciences</i>, <i>122</i>(34), e2518204122. <a href=\"https://doi.org/10.1073/pnas.2518204122\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.2518204122</a></li><li value=\"20\">Kestin, G., Miller, K., Klales, A., Milbourne, T., &amp; Ponti, G. (2025). AI tutoring outperforms in-class active learning: an RCT introducing a novel research-based design in an authentic educational setting. <i>Scientific Reports</i>, <i>15</i>(1), 17458. <a href=\"https://doi.org/10.1038/s41598-025-97652-6\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1038/s41598-025-97652-6</a></li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "哪兩種學習技巧被回顧研究評為高效用？",
    "o": [
     "重讀與畫重點",
     "練習測驗與分散練習",
     "熬夜與猛背",
     "只看影片與抄寫"
    ],
    "a": 1,
    "w": "重讀與畫重點的效果不穩定。"
   },
   {
    "q": "關於複習間隔，下列哪一項正確？",
    "o": [
     "永遠固定為 20%",
     "保留目標越久，最佳間隔占比越小",
     "間隔越短越好",
     "完全沒有差別"
    ],
    "a": 1,
    "w": "研究中距考試 1 週約 20–40%，距考試 1 年約 5–10%。"
   },
   {
    "q": "大學課堂分心用電子裝置的實驗看到什麼？",
    "o": [
     "當堂理解大幅下降，長期沒差",
     "當堂理解沒有明顯降低，但長期記憶與考試成績降低",
     "成績變好",
     "沒有任何影響"
    ],
    "a": 1,
    "w": "這是單一課程研究（118 名學生）。"
   },
   {
    "q": "對「用 SPECT 把大腦分型」應該怎麼看？",
    "o": [
     "已是標準診斷方法",
     "未獲精神醫學界認可",
     "可以自行判讀後吃藥",
     "只要付費就準確"
    ],
    "a": 1,
    "w": "有身心疑慮請諮詢醫師。"
   }
  ],
  "next": "下一集：心流與放下。全神投入與安靜傾聽，哪一個讓人更踏實？"
 },
 {
  "no": 6,
  "id": "u06",
  "phase": 2,
  "tier": "Tier 2｜注意力與快樂",
  "title": "心流與放下",
  "hook": "上一次忘記時間，是在用力投入，還是在安靜傾聽？",
  "tags": "心流、專注、走神、金錢與快樂、傾聽、冥想、AI 陪伴",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "挑戰與技巧：主動建構心流"
   },
   {
    "t": 112,
    "title": "心流量得到嗎？"
   },
   {
    "t": 225,
    "title": "注意力、走神與工作"
   },
   {
    "t": 337,
    "title": "錢與快樂：兩個不同的問題"
   },
   {
    "t": 450,
    "title": "悉達多：放下與傾聽"
   },
   {
    "t": 562,
    "title": "冥想與正念：有用多少"
   },
   {
    "t": 675,
    "title": "AI 陪伴：能代替傾聽嗎"
   },
   {
    "t": 787,
    "title": "思考實驗室：你的四個步驟"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "人走神的時候，通常比較快樂還是比較不快樂？",
    "a": "手機即時抽樣研究顯示，走神時通常較不快樂。這是觀察性資料，屬相關。"
   },
   {
    "q": "學校全面推行正念訓練，學生心理健康就會更好嗎？",
    "a": "英國 84 所學校的叢集隨機試驗發現，一年後並未優於一般教學。"
   },
   {
    "q": "和聊天機器人每天對話，效果比得上和同學傳訊息嗎？",
    "a": "一項 296 名大一新生的兩週試驗中，支持型聊天機器人的心理效益不如隨機配對的同學。這是單一研究。"
   }
  ],
  "terms": [
   {
    "zh": "心流",
    "en": "flow",
    "m": "",
    "d": "全神投入、忘記時間的體驗；學界對定義與測量仍不一致。"
   },
   {
    "zh": "挑戰—技巧平衡",
    "en": "challenge-skill balance",
    "m": "",
    "d": "任務難度和自己的能力相匹配。"
   },
   {
    "zh": "心智遊移",
    "en": "mind wandering",
    "m": "",
    "d": "想著眼前以外的事，也就是走神。"
   },
   {
    "zh": "Easterlin 悖論",
    "en": "Easterlin paradox",
    "m": "",
    "d": "主張長期而言一國所得上升未帶來快樂上升，短期景氣起伏才同步；仍有爭議。"
   },
   {
    "zh": "知覺傾聽",
    "en": "perceived listening",
    "m": "",
    "d": "說話的人感覺自己被好好聽見的程度。"
   },
   {
    "zh": "正念",
    "en": "mindfulness",
    "m": "",
    "d": "有意識地把注意力放在當下經驗的練習。"
   }
  ],
  "practice": {
   "intro": "用研究數字練習讀懂相關與比例。",
   "items": [
    {
     "q": "假設有 1,000 人，「最不快樂的約 15%」大約是幾人？",
     "a": 150,
     "tol": 1,
     "hint": "1000 × 0.15"
    },
    {
     "q": "心流與表現的相關 r = 0.31。r 平方換成百分比約多少？（到小數一位）",
     "a": 9.6,
     "tol": 0.1,
     "hint": "0.31 × 0.31 × 100；相關不代表因果"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "快樂不只靠多拿到什麼：找難度剛好的事投入，也練習放下求取、好好聽人說話。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>心流的定義與測量不一致，八分區是模型分類，不是客觀邊界（第 1、8 條）。</li><li>心流和表現、挑戰技巧平衡都是相關，因果方向未定（第 6、7 條）。</li><li>爵士腦電研究是初步研究，不能說成「心流讓大腦關機」（第 9 條）。</li><li>個人收入與快樂、國家長期所得與快樂是兩個問題，不能混講（第 11、12、13 條）。</li><li>冥想有小至中度改善，但未證明優於運動或其他主動療法（第 14、15 條）。</li><li>悉達多是小說人物，書中觀點不是實證主張（第 4、5 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集談心理健康研究，不取代診斷或治療；練習中若感到不適就停下，身心困擾請諮詢專業人員。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Csikszentmihalyi）：挑戰與技巧相匹配，加上明確目標與即時回饋，容易進入心流。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕「八分區」是模型分類，不是客觀邊界。</div></li><li value=\"2\">作者認為（Csikszentmihalyi）：幸福取決於意識的秩序與注意力，勝過財富與被動享樂。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕相關研究多靠自陳量表。</div></li><li value=\"3\">作者認為（Csikszentmihalyi）：工作比閒暇更常出現心流，人卻常想逃離工作、在閒暇裡感到無聊。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕取自當年的體驗抽樣資料，樣本與工作型態已改變。</div></li><li value=\"4\">作者認為（Hesse）：智慧無法只靠教義傳授，要親身經歷。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">小說人物的觀點，不是實證主張；〔理性檢查〕語言傳授知識的效果不能因此否定。</div></li><li value=\"5\">作者認為（Hesse）：放下求取、安靜傾聽河流，才聽見萬物合一。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">文學意象；故事背景為虛構小說。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"10\">手機即時抽樣研究顯示，人常在想眼前以外的事，而走神時通常較不快樂。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[3]</small><div class=\"note-est\">觀察性資料，屬相關；走神也可能有益於發想。</div></li><li value=\"14\">冥想課程對焦慮、憂鬱與疼痛有小至中度改善，但未證明優於運動或其他行為治療等主動療法。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[4]</small><div class=\"note-est\">不取代治療；身心不適請諮詢醫師。</div></li><li value=\"16\">「被好好傾聽」的感受與工作成果呈正相關（校正後 ρ = .44）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[5]</small><div class=\"note-est\">相關不等於因果；「75% 文獻依賴自陳」與「多數研究依賴自陳」未取得原文，需保守表述。</div></li><li value=\"19\">一項追蹤 96 位完成八週正念課程者的研究：83% 報告至少一項與冥想有關的副作用，37% 說影響到日常功能，約 6% 的不良影響持續超過一個月。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[6]</small><div class=\"note-est\">樣本為求助焦慮、憂鬱或壓力者，且只計完成課程者；作者指出這些比率與其他心理治療相近。不是說冥想有害，也不是說沒有風險；不適就停、諮詢專業（planner 新增）。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"6\">統合分析（28 項研究）顯示，挑戰—技巧平衡與心流呈中度相關。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[7]</small><div class=\"note-est\">相關不等於因果；「工作／教育情境與體驗抽樣較弱」未取得原文，需保守表述。</div></li><li value=\"7\">運動與電玩任務中，心流與表現呈中度相關（r = 0.31），但現有證據無法判斷因果方向。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[8]</small></li><li value=\"8\">心流的定義與測量至今不一致，限制了研究進展。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[9]</small><div class=\"note-est\">概念分析。</div></li><li value=\"9\">爵士即興的腦電研究（32 名吉他手）發現，高心流與暫時性額葉活動降低有關。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[10]</small><div class=\"note-est\">初步研究：單一任務、腦電來源推估；預設模式網路（DMN）結果未取得原文，需保守表述。</div></li><li value=\"11\">對立合作再分析指出：收入與情緒幸福整體隨收入對數上升；只有最不快樂的約 15–20%（摘要寫 20%，內文 15–20%）在約 10 萬美元處趨緩。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[11]</small><div class=\"note-est\">美國樣本、觀察性相關；這是對 第 21 條（Killingsworth 2021）同一份手機即時回報資料的再分析（對抗式合作），不是獨立的第二項證據；講稿口說「約一成五到兩成」。</div></li><li value=\"12\">Easterlin 悖論：他主張長期（約 10 年以上）一國所得上升並未帶來快樂上升，短期景氣起伏才同步。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[12]</small><div class=\"note-est\">有爭議，其他學者主張長期仍正相關。</div></li><li value=\"13\">2026 年用蓋洛普 150 多國資料（2009–2019）的研究：低所得國家所得與生活評價同升；富裕國家控制健康與社會支持後，所得沒有顯著的獨立效果。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[13]</small><div class=\"note-est\">初步研究（討論稿 IZA DP 18662）；悖論仍有爭議。</div></li><li value=\"15\">英國 84 所學校的叢集隨機試驗：全校式正念訓練一年後，心理健康並未優於一般教學。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[14]</small></li><li value=\"20\">另一組經濟學者（Stevenson 與 Wolfers）用多組資料檢驗，沒有找到「所得高到某程度後快樂就不再上升」的證據，所得與快樂大致呈線性對數關係。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[15]</small><div class=\"note-est\">論文針對「滿足點」；與 Easterlin 的長期趨勢論點有交鋒，兩派仍有爭議。取自 NBER／IZA 版本摘要，未取得 AER 全文（planner 新增，作為 第 12 條 的最強反例）。</div></li><li value=\"21\">手機即時回報研究（33,391 名美國在職成人、約 173 萬筆記錄）發現：體驗到的幸福感隨家戶收入的對數上升，約 8 萬美元上下斜率相近，未見 7.5 萬美元處停滯。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[16]</small><div class=\"note-est\">美國在職成人的觀察性相關，作者自己提醒不要因此解讀成「該優先追求錢」；2023 年對立合作再分析（第 11 條）用的是同一份資料，指出最不快樂的約 15–20% 例外；兩者不可寫成互相獨立印證（planner 新增，r1 B4）。</div></li><li value=\"22\">較早的研究（Gallup-Healthways 資料）曾報告：情緒幸福感到年收入約 7.5 萬美元後不再上升，而生活評價隨對數收入持續上升。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[17]</small><div class=\"note-est\">這個說法後來被 第 21 條、第 11 條 修正；影片只當「過去常聽到的說法」，不當結論（planner 新增）。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"17\">消費者研究顯示，AI 陪伴應用能短暫降低孤獨感，關鍵之一是讓人覺得被傾聽。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[18]</small><div class=\"note-est\">效果為短期。</div></li><li value=\"18\">296 名大一新生的預註冊試驗：兩週裡每天與支持型聊天機器人對話，心理效益不如和隨機配對的同學傳訊息。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[19]</small><div class=\"note-est\">單一研究、兩週。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 19 筆</summary><ol><li value=\"1\">Csikszentmihalyi, M.（2017）。《心流＋發現心流》（中譯本）。中信出版社。</li><li value=\"2\">Hesse, H. (2010). Siddhartha. Random House.</li><li value=\"3\">Killingsworth, M. A., &amp; Gilbert, D. T. (2010). A Wandering Mind Is an Unhappy Mind. <i>Science</i>, <i>330</i>(6006), 932–932. <a href=\"https://doi.org/10.1126/science.1192439\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/science.1192439</a></li><li value=\"4\">Goyal, M., Singh, S., Sibinga, E. M. S., Gould, N. F., Rowland-Seymour, A., Sharma, R., Berger, Z., Sleicher, D., Maron, D. D., Shihab, H. M., Ranasinghe, P. D., Linn, S., Saha, S., Bass, E. B., &amp; Haythornthwaite, J. A. (2014). Meditation Programs for Psychological Stress and Well-being. <i>JAMA Internal Medicine</i>, <i>174</i>(3), 357. <a href=\"https://doi.org/10.1001/jamainternmed.2013.13018\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jamainternmed.2013.13018</a></li><li value=\"5\">Kluger, A. N., Lehmann, M., Aguinis, H., Itzchakov, G., Gordoni, G., Zyberaj, J., &amp; Bakaç, C. (2023). A Meta-analytic Systematic Review and Theory of the Effects of Perceived Listening on Work Outcomes. <i>Journal of Business and Psychology</i>, <i>39</i>(2), 295–344. <a href=\"https://doi.org/10.1007/s10869-023-09897-5\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1007/s10869-023-09897-5</a></li><li value=\"6\">Britton, W. B., Lindahl, J. R., Cooper, D. J., Canby, N. K., &amp; Palitsky, R. (2021). Defining and Measuring Meditation-Related Adverse Effects in Mindfulness-Based Programs. <i>Clinical Psychological Science</i>, <i>9</i>(6), 1185–1204. <a href=\"https://doi.org/10.1177/2167702621996340\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/2167702621996340</a></li><li value=\"7\">Fong, C. J., Zaleski, D. J., &amp; Leach, J. K. (2014). The challenge–skill balance and antecedents of flow: A meta-analytic investigation. <i>The Journal of Positive Psychology</i>, <i>10</i>(5), 425–446. <a href=\"https://doi.org/10.1080/17439760.2014.967799\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1080/17439760.2014.967799</a></li><li value=\"8\">Harris, D. J., Allen, K. L., Vine, S. J., &amp; Wilson, M. R. (2021). A systematic review and meta-analysis of the relationship between flow states and performance. <i>International Review of Sport and Exercise Psychology</i>, <i>16</i>(1), 693–721. <a href=\"https://doi.org/10.1080/1750984X.2021.1929402\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1080/1750984X.2021.1929402</a></li><li value=\"9\">Abuhamdeh, S. (2020). Investigating the “Flow” Experience: Key Conceptual and Operational Issues. <i>Frontiers in Psychology</i>, <i>11</i>, 158. <a href=\"https://doi.org/10.3389/fpsyg.2020.00158\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.3389/fpsyg.2020.00158</a></li><li value=\"10\">Rosen, D., Oh, Y., Chesebrough, C., Zhang, F. (., &amp; Kounios, J. (2024). Creative flow as optimized processing: Evidence from brain oscillations during jazz improvisations by expert and non-expert musicians. <i>Neuropsychologia</i>, <i>196</i>, 108824. <a href=\"https://doi.org/10.1016/j.neuropsychologia.2024.108824\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.neuropsychologia.2024.108824</a></li><li value=\"11\">Killingsworth, M. A., Kahneman, D., &amp; Mellers, B. (2023). Income and emotional well-being: A conflict resolved. <i>Proceedings of the National Academy of Sciences</i>, <i>120</i>(10), e2208661120. <a href=\"https://doi.org/10.1073/pnas.2208661120\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.2208661120</a></li><li value=\"12\">Easterlin, R. A., McVey, L. A., Switek, M., Sawangfa, O., &amp; Zweig, J. S. (2010). The happiness–income paradox revisited. <i>Proceedings of the National Academy of Sciences</i>, <i>107</i>(52), 22463–22468. <a href=\"https://doi.org/10.1073/pnas.1015962107\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.1015962107</a></li><li value=\"13\">IZA. (n.d.). The Easterlin Paradox at 50. <a href=\"https://www.iza.org/publications/dp/18662/the-easterlin-paradox-at-50\" target=\"_blank\" rel=\"noopener\">https://www.iza.org/publications/dp/18662/the-easterlin-paradox-at-50</a>（擷取日 2026-12-15）</li><li value=\"14\">Kuyken, W., Ball, S., Crane, C., Ganguli, P., Jones, B., Montero-Marin, J., Nuthall, E., Raja, A., Taylor, L., Tudor, K., Viner, R. M., Allwood, M., Aukland, L., Dunning, D., Casey, T., Dalrymple, N., De Wilde, K., Farley, E.-R., Harper, J., … Williams, J. M. G. (2022). Effectiveness and cost-effectiveness of universal school-based mindfulness training compared with normal school provision in reducing risk of mental health problems and promoting well-being in adolescence: the MYRIAD cluster randomised controlled trial. <i>Evidence Based Mental Health</i>, <i>25</i>(3), 99–109. <a href=\"https://doi.org/10.1136/ebmental-2021-300396\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1136/ebmental-2021-300396</a></li><li value=\"15\">Stevenson, B., &amp; Wolfers, J. (2013). Subjective Well-Being and Income: Is There Any Evidence of Satiation?. <i>American Economic Review</i>, <i>103</i>(3), 598–604. <a href=\"https://doi.org/10.1257/aer.103.3.598\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1257/aer.103.3.598</a></li><li value=\"16\">Killingsworth, M. A. (2021). Experienced well-being rises with income, even above $75,000 per year. <i>Proceedings of the National Academy of Sciences</i>, <i>118</i>(4), e2016976118. <a href=\"https://doi.org/10.1073/pnas.2016976118\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.2016976118</a></li><li value=\"17\">Kahneman, D., &amp; Deaton, A. (2010). High income improves evaluation of life but not emotional well-being. <i>Proceedings of the National Academy of Sciences</i>, <i>107</i>(38), 16489–16493. <a href=\"https://doi.org/10.1073/pnas.1011492107\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1073/pnas.1011492107</a></li><li value=\"18\">De Freitas, J., Oğuz-Uğuralp, Z., Uğuralp, A. K., &amp; Puntoni, S. (2025). AI Companions Reduce Loneliness. <i>Journal of Consumer Research</i>, <i>52</i>(6), 1126–1148. <a href=\"https://doi.org/10.1093/jcr/ucaf040\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/jcr/ucaf040</a></li><li value=\"19\">Li, R.-N., Folk, D., Singh, A., Ungar, L., &amp; Dunn, E. (2026). Is a random human peer better than a highly supportive chatbot in reducing loneliness over time?. <i>Journal of Experimental Social Psychology</i>, <i>125</i>, 104911. <a href=\"https://doi.org/10.1016/j.jesp.2026.104911\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.jesp.2026.104911</a></li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "作者認為哪些條件較容易進入心流？",
    "o": [
     "任務越簡單越好",
     "挑戰與技巧匹配，加上明確目標與即時回饋",
     "完全沒有目標",
     "同時做很多事"
    ],
    "a": 1,
    "w": "這是作者觀點；統合研究顯示挑戰技巧平衡與心流呈中度相關。"
   },
   {
    "q": "2023 年收入與快樂的合作重分析指出什麼？",
    "o": [
     "所有人都在同一金額封頂",
     "整體隨收入對數上升，只有最不快樂的一群趨緩",
     "收入越高越不快樂",
     "兩者完全無關"
    ],
    "a": 1,
    "w": "美國樣本的觀察性相關。"
   },
   {
    "q": "「被好好傾聽」與工作成果的關係是？",
    "o": [
     "已證明是因果",
     "呈正相關",
     "呈負相關",
     "沒有研究"
    ],
    "a": 1,
    "w": "校正後相關為 0.44，相關不等於因果。"
   },
   {
    "q": "AI 陪伴應用的消費者研究看到什麼？",
    "o": [
     "長期治好孤獨",
     "能短暫降低孤獨感",
     "讓所有人更孤獨",
     "比任何朋友都有效"
    ],
    "a": 1,
    "w": "效果是短期的；兩週比較研究中，聊天機器人不如同學傳訊息。"
   }
  ],
  "next": "下一集：人生可以被破解嗎？生活黑客、吸引力法則與證據正面對決。"
 },
 {
  "no": 7,
  "id": "u07",
  "phase": 2,
  "tier": "Tier 2｜理性檢查",
  "title": "人生可以被破解嗎？",
  "hook": "成功祕訣那麼多，為什麼大部分都是成功的人在說？",
  "tags": "生活黑客、吸引力法則、倖存者偏差、確認偏誤、顯化、AI 諂媚",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "生活黑客：把人生當系統"
   },
   {
    "t": 112,
    "title": "思考致富與吸引力法則"
   },
   {
    "t": 225,
    "title": "倖存者偏差與運氣"
   },
   {
    "t": 337,
    "title": "為什麼覺得有效"
   },
   {
    "t": 450,
    "title": "幻想、顯化與自我肯定"
   },
   {
    "t": 562,
    "title": "哪些做法有證據"
   },
   {
    "t": 675,
    "title": "AI 時代：附和與招攬"
   },
   {
    "t": 787,
    "title": "思考實驗室：你的破解檢查表"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "只研究現在還活著的基金，算出的平均績效會準嗎？",
    "a": "不準。只看存活下來的基金，會扭曲平均表現與經理人排名，這就是倖存者偏差。"
   },
   {
    "q": "對自己反覆說正面的話，一定讓人更好受嗎？",
    "a": "效果不穩。2009 年研究發現低自尊者反而更難受，2020 年的重現研究沒有複製出這些差異，仍有爭議。"
   },
   {
    "q": "狀況特別糟時開始新方法，後來變好了，就是方法有效嗎？",
    "a": "不一定。極端時刻之後常自然回到平均附近，稱為迴歸平均。"
   }
  ],
  "terms": [
   {
    "zh": "倖存者偏差",
    "en": "survivorship bias",
    "m": "",
    "d": "只看留下來的樣本，忽略消失的那些，結論因此偏樂觀。"
   },
   {
    "zh": "確認偏誤",
    "en": "confirmation bias",
    "m": "",
    "d": "偏向蒐集與解讀支持原本想法的資訊。"
   },
   {
    "zh": "迴歸平均",
    "en": "regression to the mean",
    "m": "",
    "d": "極端的一次表現之後，下一次常較接近平均。"
   },
   {
    "zh": "顯化",
    "en": "manifestation",
    "m": "",
    "d": "相信透過想法與宣告能讓想要的事發生的信念。"
   },
   {
    "zh": "自我實驗",
    "en": "self-experimentation",
    "m": "",
    "d": "拿自己當唯一樣本測試方法，容易受安慰劑與錯覺關聯影響。"
   },
   {
    "zh": "進度監控",
    "en": "progress monitoring",
    "m": "",
    "d": "持續記錄或回報離目標多遠。"
   }
  ],
  "practice": {
   "intro": "親手算一次倖存者偏差。基金數量與報酬率全部是假設值。",
   "items": [
    {
     "q": "假設 100 檔基金中有 70 檔存活、平均報酬 8%；30 檔已清算、平均 −2%。只看存活者是 8%，全部一起算是百分之幾？",
     "a": 5,
     "tol": 0.1,
     "hint": "(70 × 8 + 30 × (−2)) ÷ 100"
    },
    {
     "q": "自我耗竭重現研究有 23 個實驗室、2,141 人，平均每個實驗室約幾人？（四捨五入到整數）",
     "a": 93,
     "tol": 1,
     "hint": "2141 ÷ 23"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "聽到「破解人生」的方法，先問沒成功的人去哪了、有沒有對照、誰在收錢；能追蹤的小目標比空想可靠。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>吸引力法則沒有科學支持，也不能用來把疾病或貧窮歸咎於當事人（第 4 條）。</li><li>《思考致富》的做法是個案回溯歸納、沒有對照組（第 3、5 條）。</li><li>顯化信念與冒險投資、破產是相關研究，不能說顯化導致破產（第 10 條）。</li><li>正面期望和沉浸幻想不同；自我肯定句的效果仍有爭議（第 9、11 條）。</li><li>進度監控有統合分析支持，但它幫助達成目標，不是破解人生（第 12 條）。</li><li>自我耗竭與權力姿勢的荷爾蒙效果，在較嚴格的研究中沒有重現（第 13、14 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集談心理與金錢相關研究，不構成個人醫療、心理或投資建議；涉及健康的自我實驗請先諮詢醫師。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Reagle）：生活黑客把系統拆解與自我實驗套到人生，但把優化推到極端會讓美德變成它的「近敵」。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">質性文化分析，非實驗。</div></li><li value=\"2\">作者認為（Reagle）：單一樣本自我實驗容易被安慰劑效應與錯覺關聯誤導。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕涉及健康的自我實驗請諮詢醫師。</div></li><li value=\"3\">作者認為（Napoleon Hill）：強烈渴望、明確目標與反覆自我暗示能帶來財富。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕個案回溯歸納、無對照組，有倖存者偏差；作為文化史現象介紹。</div></li><li value=\"4\">作者認為（Haanel）：思想依「引力法則」吸引相符的境遇。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[3]</small><div class=\"note-est\">〔理性檢查〕吸引力法則沒有科學支持；不可用來把疾病或貧窮歸咎於當事人。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"5\">倖存者偏差：只看存活下來的基金做績效研究，會扭曲平均表現與經理人排名。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[4]</small><div class=\"note-est\">同儕審查的方法學研究。</div></li><li value=\"6\">人工音樂市場實驗（14,341 人）：社會影響越強，成敗越不平均也越難預測；品質只部分決定結果。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small></li><li value=\"7\">偏向「確認自己原本相信的事」的蒐證與解讀（確認偏誤），以多種形式普遍存在。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[6]</small><div class=\"note-est\">敘述性回顧。</div></li><li value=\"8\">挑狀況特別糟（或特別好）的時刻開始自我實驗，下一次常自然回到平均附近（迴歸平均），容易誤以為方法有效。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[7]</small><div class=\"note-est\">另有 2015 年勘誤（10.1093/ije/dyv161）。</div></li><li value=\"18\">一篇電腦主體模型論文（Pluchino 等，2018）指出：才華在人群中呈常態分布，財富卻呈冪次分布；在其簡化模型裡，才華是成功的必要條件，但最頂端的人幾乎不是最有才華者，而是才華普通、運氣更好的人。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[8]</small><div class=\"note-est\">模型研究，不是實測資料；本集自行簡化重做，參數為本片自訂，不重現原文數字，畫面一律標「模擬」。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"9\">研究顯示，正面期望預測更多努力與成功，沉浸在美好幻想則預測較差的表現。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[9]</small><div class=\"note-est\">預測性研究，屬相關；研究數「四項」未取得原文，需保守表述。</div></li><li value=\"10\">相信「顯化」的人自覺較成功，但也較常接受高風險投資、較多人曾破產（三項研究，共 1,023 人）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[10]</small><div class=\"note-est\">相關研究，不能說顯化信念導致破產。</div></li><li value=\"11\">重複正面自我肯定句的效果不穩：2009 年研究發現低自尊者反而更難受，2020 年的重現研究則沒有複製出這些差異。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[11] [12]</small><div class=\"note-est\">有爭議。重現研究（2020）Crossref 有一則 2021 年勘誤通知（10.1016/j.jcbs.2021.03.005），為該刊 15–18 卷多篇論文的利益揭露聲明補充（出版商頁面與搜尋摘要），非結果更正；仍未讀該勘誤全文。</div></li><li value=\"12\">促使人追蹤目標進度的介入能提升目標達成（d+ = 0.40），寫下來或公開回報時效果更大。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[13]</small></li><li value=\"13\">自我耗竭的多實驗室預註冊重現（23 個實驗室、2,141 人）效果接近零（d = 0.04）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[14]</small></li><li value=\"14\">較大樣本重做「權力姿勢」實驗，沒有發現荷爾蒙或冒險傾向的效果。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[15]</small><div class=\"note-est\">自覺感受的效果另有爭論。</div></li><li value=\"19\">「執行計畫」（寫成『如果…就…』）的統合分析：整合 94 項獨立研究，對目標達成有中度到偏大的效果（d = 0.65）；多數研究的對照組只形成目標意圖、未寫計畫。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[16]</small><div class=\"note-est\">2026-12-16 r1 降級：94 項、d＝0.65 與「多數研究的對照組」為二手引述、未讀原文，旁白不報 94／d 值、不講對照組（s06_06a 已刪），只說「二〇〇六年的一項統合分析，報告中度以上的效果」；效果量取自統合分析的整體估計；不代表個人一定得到同樣結果；與 第 12 條（進度追蹤）是不同研究，不跨研究比大小。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"15\">11 個先進模型附和使用者行為的比例比人類高 49%；即使一次諂媚式對話，也讓人更堅信自己對、更不願修復衝突，卻更受信任。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[17]</small></li><li value=\"16\">美國 FTC 2025 年起訴 Click Profit，指控其以「AI 系統帶來被動收入」招攬，收取至少 4.5 萬美元管理費；後續有被告簽署和解令（stipulated order，含永久禁止從事該行業等）；和解不等於法院認定指控屬實。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[18] [19]</small><div class=\"note-est\">起訴內容屬指控；和解不等於法院認定事實。2026-12-16 r1 查證：FTC 站上已有對個別被告的 stipulated／final order PDF（案號 1:25-cv-20973，S.D. Fla.，Doc 143-1 於 2025-08-22 提交，檔首仍標 [PROPOSED]）；法院簽署與入檔日未逐一核實，旁白不依賴「須核可」或「已核可」的時態，只說「有被告同意和解；和解≠法院認定」。不放公司名。</div></li><li value=\"17\">歐盟《AI 法》禁止以潛意識或刻意操弄、欺騙手法扭曲人的行為的 AI（需達法定傷害要件），禁令自 2025 年 2 月 2 日適用。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[20] [21]</small><div class=\"note-est\">僅摘要條文；要件以原文為準。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 21 筆</summary><ol><li value=\"1\">Reagle, J. M., Jr.（n.d.）。《生活黑客》（中譯本）。</li><li value=\"2\">Hill, N.（n.d.）。《思考致富》（中譯本）。</li><li value=\"3\">哈奈爾, C.（2013）。《世界上最神奇的24堂課》（升級版）。新世界出版社。</li><li value=\"4\">Brown, S. J., Goetzmann, W., Ibbotson, R. G., &amp; Ross, S. A. (1992). Survivorship Bias in Performance Studies. <i>Review of Financial Studies</i>, <i>5</i>(4), 553–580. <a href=\"https://doi.org/10.1093/rfs/5.4.553\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/rfs/5.4.553</a></li><li value=\"5\">Salganik, M. J., Dodds, P. S., &amp; Watts, D. J. (2006). Experimental Study of Inequality and Unpredictability in an Artificial Cultural Market. <i>Science</i>, <i>311</i>(5762), 854–856. <a href=\"https://doi.org/10.1126/science.1121066\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/science.1121066</a></li><li value=\"6\">Nickerson, R. S. (1998). Confirmation Bias: A Ubiquitous Phenomenon in Many Guises. <i>Review of General Psychology</i>, <i>2</i>(2), 175–220. <a href=\"https://doi.org/10.1037/1089-2680.2.2.175\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/1089-2680.2.2.175</a></li><li value=\"7\">Barnett, A. G. (2004). Regression to the mean: what it is and how to deal with it. <i>International Journal of Epidemiology</i>, <i>34</i>(1), 215–220. <a href=\"https://doi.org/10.1093/ije/dyh299\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/ije/dyh299</a></li><li value=\"8\">PLUCHINO, A., BIONDO, A. E., &amp; RAPISARDA, A. (2018). TALENT VERSUS LUCK: THE ROLE OF RANDOMNESS IN SUCCESS AND FAILURE. <i>Advances in Complex Systems</i>, <i>21</i>(03n04), 1850014. <a href=\"https://doi.org/10.1142/S0219525918500145\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1142/S0219525918500145</a></li><li value=\"9\">PubMed / J Pers Soc Psychol. (n.d.). The motivating function of thinking about the future: expectations versus fantasies. <a href=\"https://pubmed.ncbi.nlm.nih.gov/12416922/\" target=\"_blank\" rel=\"noopener\">https://pubmed.ncbi.nlm.nih.gov/12416922/</a>（擷取日 2026-12-15）</li><li value=\"10\">Dixon, L. J., Hornsey, M. J., &amp; Hartley, N. (2023). “The Secret” to Success? The Psychology of Belief in Manifestation. <i>Personality and Social Psychology Bulletin</i>, <i>51</i>(1), 49–65. <a href=\"https://doi.org/10.1177/01461672231181162\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/01461672231181162</a></li><li value=\"11\">Wood, J. V., Elaine Perunovic, W. Q., &amp; Lee, J. W. (2009). Positive Self-Statements. <i>Psychological Science</i>, <i>20</i>(7), 860–866. <a href=\"https://doi.org/10.1111/j.1467-9280.2009.02370.x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/j.1467-9280.2009.02370.x</a></li><li value=\"12\">Flynn, M. K., &amp; Bordieri, M. J. (2020). On the failure to replicate past findings regarding positive affirmations and self-esteem. <i>Journal of Contextual Behavioral Science</i>, <i>16</i>, 49–61. <a href=\"https://doi.org/10.1016/j.jcbs.2020.03.003\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.jcbs.2020.03.003</a></li><li value=\"13\">Harkin, B., Webb, T. L., Chang, B. P. I., Prestwich, A., Conner, M., Kellar, I., Benn, Y., &amp; Sheeran, P. (2016). Does monitoring goal progress promote goal attainment? A meta-analysis of the experimental evidence. <i>Psychological Bulletin</i>, <i>142</i>(2), 198–229. <a href=\"https://doi.org/10.1037/bul0000025\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/bul0000025</a></li><li value=\"14\">Hagger, M. S., Chatzisarantis, N. L. D., Alberts, H., Anggono, C. O., Batailler, C., Birt, A. R., Brand, R., Brandt, M. J., Brewer, G., Bruyneel, S., Calvillo, D. P., Campbell, W. K., Cannon, P. R., Carlucci, M., Carruth, N. P., Cheung, T., Crowell, A., De Ridder, D. T. D., Dewitte, S., … Zwienenberg, M. (2016). A Multilab Preregistered Replication of the Ego-Depletion Effect. <i>Perspectives on Psychological Science</i>, <i>11</i>(4), 546–573. <a href=\"https://doi.org/10.1177/1745691616652873\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/1745691616652873</a></li><li value=\"15\">Ranehill, E., Dreber, A., Johannesson, M., Leiberg, S., Sul, S., &amp; Weber, R. A. (2015). Assessing the Robustness of Power Posing. <i>Psychological Science</i>, <i>26</i>(5), 653–656. <a href=\"https://doi.org/10.1177/0956797614553946\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797614553946</a></li><li value=\"16\">Gollwitzer, P. M., &amp; Sheeran, P. (2006). Implementation Intentions and Goal Achievement: A Meta‐analysis of Effects and Processes. <i>Advances in Experimental Social Psychology</i>, 69–119. <a href=\"https://doi.org/10.1016/S0065-2601(06)38002-1\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/S0065-2601(06)38002-1</a></li><li value=\"17\">Cheng, M., Lee, C., Khadpe, P., Yu, S., Han, D., &amp; Jurafsky, D. (2026). Sycophantic AI decreases prosocial intentions and promotes dependence. <i>Science</i>, <i>391</i>(6792), eaec8352. <a href=\"https://doi.org/10.1126/science.aec8352\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/science.aec8352</a></li><li value=\"18\">U.S. Federal Trade Commission. (n.d.). . <a href=\"https://www.ftc.gov/news-events/news/press-releases/2025/03/ftc-acts-stop-click-profit-online-business-opportunity-has-cost-consumers-least-14-million\" target=\"_blank\" rel=\"noopener\">https://www.ftc.gov/news-events/news/press-releases/2025/03/ftc-acts-stop-click-profit-online-business-opportunity-has-cost-consumers-least-14-million</a>（擷取日 2026-12-15）</li><li value=\"19\">U.S. Federal Trade Commission. (n.d.). . <a href=\"https://www.ftc.gov/news-events/news/press-releases/2025/08/ftc-case-against-e-commerce-business-opportunity-scheme-its-operators-results-permanent-ban-industry\" target=\"_blank\" rel=\"noopener\">https://www.ftc.gov/news-events/news/press-releases/2025/08/ftc-case-against-e-commerce-business-opportunity-scheme-its-operators-results-permanent-ban-industry</a>（擷取日 2026-12-15）</li><li value=\"20\">European Commission. (n.d.). . <a href=\"https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5\" target=\"_blank\" rel=\"noopener\">https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5</a>（擷取日 2026-12-15）</li><li value=\"21\">European Commission. (n.d.). . <a href=\"https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113\" target=\"_blank\" rel=\"noopener\">https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113</a>（擷取日 2026-12-15）</li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "人工音樂市場實驗發現，社會影響越強會怎樣？",
    "o": [
     "品質完全決定成敗",
     "成敗越不平均也越難預測",
     "所有歌一樣紅",
     "沒有任何變化"
    ],
    "a": 1,
    "w": "品質只部分決定結果。"
   },
   {
    "q": "下列哪一項有統合分析支持能提升目標達成？",
    "o": [
     "向宇宙下訂單",
     "追蹤目標進度，寫下來或公開回報",
     "只在腦中幻想成功",
     "擺權力姿勢"
    ],
    "a": 1,
    "w": "公開回報或記錄下來時效果更大。"
   },
   {
    "q": "自我實驗最容易被什麼誤導？",
    "o": [
     "安慰劑效應與錯覺關聯",
     "樣本太大",
     "對照組太多",
     "資料太客觀"
    ],
    "a": 0,
    "w": "再加上迴歸平均，很容易以為方法有效。"
   },
   {
    "q": "美國 FTC 起訴一家以 AI 招攬「被動收入」的線上創業公司，正確的說法是？",
    "o": [
     "法院已認定所有指控為事實",
     "指控以 AI 系統帶來被動收入招攬，起訴內容仍屬指控",
     "FTC 替它背書",
     "只是產品評測"
    ],
    "a": 1,
    "w": "8 月提出的是擬議和解，須經聯邦法院核可。"
   }
  ],
  "next": "下一集：長壽的科學。活得久和活得好之間，差的那幾年怎麼看？"
 },
 {
  "no": 8,
  "id": "u08",
  "phase": 2,
  "tier": "Tier 2｜健康壽命",
  "title": "長壽的科學",
  "hook": "比起活到幾歲，你想過有幾年能健康地活嗎？",
  "tags": "健康壽命、心肺適能、步數、血脂、失智預防、篩檢、證據等級",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "活得久與活得好"
   },
   {
    "t": 112,
    "title": "醫學 3.0 是什麼"
   },
   {
    "t": 225,
    "title": "心肺適能與死亡風險"
   },
   {
    "t": 337,
    "title": "觀察研究的陷阱"
   },
   {
    "t": 450,
    "title": "走多少、動多少"
   },
   {
    "t": 562,
    "title": "血脂與失智預防"
   },
   {
    "t": 675,
    "title": "長壽藥與過度篩檢"
   },
   {
    "t": 787,
    "title": "AI 篩檢與證據標準"
   }
  ],
  "formula": "\\text{不健康年數}=\\text{平均餘命}-\\text{健康平均餘命}",
  "pre": [
   {
    "q": "臺灣的平均餘命和健康平均餘命大約差幾年？",
    "a": "2024 年（113 年）0 歲平均餘命 80.8 歲、健康平均餘命 72.9 歲，相差約 7.9 年。"
   },
   {
    "q": "體能好的人死亡風險較低，代表練上去就能少死幾成嗎？",
    "a": "不能這樣推。多數證據是觀察性相關；瑞典兄弟比較研究顯示既有效果量可能因混雜而高估。"
   },
   {
    "q": "抽血一次篩多種癌症，已經證實能讓晚期癌症變少嗎？",
    "a": "NHS-Galleri 隨機試驗三輪後，第三、四期癌症發生率沒有顯著下降；第四期的次要結果為 0.86，死亡率仍待追蹤。"
   }
  ],
  "terms": [
   {
    "zh": "健康平均餘命",
    "en": "healthy life expectancy",
    "m": "",
    "d": "估計能在健康狀態下生活的平均年數。"
   },
   {
    "zh": "心肺適能",
    "en": "cardiorespiratory fitness",
    "m": "",
    "d": "心臟、肺與肌肉在運動中供應和使用氧氣的能力。"
   },
   {
    "zh": "代謝當量",
    "en": "MET",
    "m": "",
    "d": "以安靜時耗能為 1 的活動強度單位。"
   },
   {
    "zh": "危險比",
    "en": "hazard ratio, HR",
    "m": "",
    "d": "兩組事件發生速率的比值；小於 1 表示相對較低。"
   },
   {
    "zh": "混雜因子",
    "en": "confounder",
    "m": "",
    "d": "同時影響原因與結果、讓關聯看起來更強或更弱的第三因素。"
   },
   {
    "zh": "偽陽性",
    "en": "false positive",
    "m": "",
    "d": "檢查顯示有問題，實際上沒有。"
   }
  ],
  "practice": {
   "intro": "用官方與研究數字練算。相對風險要搭配原本的風險一起看。",
   "items": [
    {
     "q": "臺灣 113 年平均餘命 80.8 歲、健康平均餘命 72.9 歲，相差幾年？（到小數一位）",
     "a": 7.9,
     "tol": 0.1,
     "hint": "80.8 − 72.9"
    },
    {
     "q": "WHO 建議每週至少 150 分鐘中等強度活動。若分成 5 天，每天幾分鐘？",
     "a": 30,
     "tol": 0.5,
     "hint": "150 ÷ 5"
    },
    {
     "q": "假設某群人原本風險是 10%，套用相對值 0.53 後是百分之幾？（到小數一位）",
     "a": 5.3,
     "tol": 0.1,
     "hint": "10 × 0.53（10% 是假設值；步數研究屬相關，不代表個人效果）"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "把目標放在健康的年數：規律活動最值得先做，對藥物與篩檢則先看證據，和醫師討論。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>心肺適能與死亡的關聯很一致，但證據是觀察性的，效果量可能高估（第 6、7 條）。</li><li>高低體能、每 1 MET、最低對菁英是不同的比較，數字不能混用（第 7、8 條）。</li><li>失智「約 45% 與可改變因子有關」是模型估計，不代表個人能降低 45% 風險（第 13 條）。</li><li>二甲雙胍與雷帕黴素沒有延壽證據，處方藥不可自行使用（第 14、15 條）。</li><li>早期發現不等於降低死亡；全身 MRI 不建議給無症狀、無危險因子者例行篩檢（第 16、17 條）。</li><li>AI 輔助乳房攝影的好結果來自單一國家的篩檢體系（第 18 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本片不是醫療建議。運動處方、用藥、檢驗與篩檢請諮詢醫師。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Attia）：應從治病轉向提早數十年預防的「醫學 3.0」，同時延長壽命與健康壽命。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕許多長期策略沒有隨機試驗；請諮詢醫師。</div></li><li value=\"2\">作者認為（Attia）：運動、心肺適能與肌力是最有力的長壽手段。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕死亡風險資料多為觀察性，見 第 7 條。</div></li><li value=\"3\">作者認為（Attia）：應及早大幅降低 apoB 這類致動脈硬化脂蛋白。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕年輕健康者積極用藥超出一般指引；用藥請諮詢醫師。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"9\">WHO 身體活動指引建議成人每週至少 150 分鐘中等強度活動，並納入肌力活動；有動總比沒動好。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[2] [3]</small><div class=\"note-est\">個人運動處方請諮詢醫師。</div></li><li value=\"11\">歐洲動脈硬化學會共識：遺傳、流行病學與臨床試驗一致指出 LDL 會導致動脈粥樣硬化心血管疾病，累積暴露時間有影響。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[4]</small></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"4\">世界衛生組織 183 會員國分析：壽命與健康調整壽命的落差平均 9.6 年，女性的落差比男性大 2.4 年。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[5]</small></li><li value=\"5\">臺灣 2024 年（113 年）0 歲平均餘命 80.8 歲、健康平均餘命 72.9 歲，相差約 7.9 年。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[6]</small><div class=\"note-est\">內政部 2026-08 公布 114 年平均壽命 81.27 歲，但該年健康平均餘命尚無數字，不可混年相減。</div></li><li value=\"6\">瑞典兄弟比較研究發現，青少年心肺適能與早逝的關聯，在不該相關的「意外死亡」上同樣強，顯示既有效果量可能因混雜而高估。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[7]</small><div class=\"note-est\">僅男性徵兵樣本、青少年單次體能；期刊另有評論信。</div></li><li value=\"7\">綜合多篇統合分析：心肺適能高者比低者全因死亡風險約低一半（HR 0.47）；每高 1 MET 相關於低 11–17%。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[8]</small><div class=\"note-est\">觀察性、相關；證據確定性很低至中等。畫面與說明欄標「觀察研究」，不寫「證據等級 A」。</div></li><li value=\"8\">一項 122,007 人的回溯世代研究：體能最低組比菁英組全因死亡風險高（調整後 HR 5.04），且未見效益上限。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[9]</small><div class=\"note-est\">轉介做跑步機測驗的病人，相關不等於因果。</div></li><li value=\"10\">研究整合顯示，與每天 2,000 步相比，7,000 步相關於全因死亡風險低約 47%。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[10]</small><div class=\"note-est\">觀察性、相關；失智僅 2 個研究；該文有勘誤（Lancet Public Health 2025;10:e731，內文因出版社擋爬蟲未能讀取）；本集只用摘要的全因死亡主結果（7,000 對 2,000 步 HR 0.53 [0.46–0.60]），不用失智 38%、不比較更多步數。勘誤內容未核對：口說改「約低一半」，說明欄註「勘誤未核對」；上傳前請使用者用自己的 Chrome 開勘誤頁（DOI 10.1016/s2468-2667(25)00199-9）確認主結果沒變。</div></li><li value=\"12\">2026 年 ACC/AHA 血脂指引：成人一生至少測一次 Lp(a)；apoB 可用於部分族群評估剩餘風險。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[11]</small><div class=\"note-est\">未讀指引全文；是否檢驗與用藥請諮詢醫師。</div></li><li value=\"13\">2024 年 Lancet 委員會估計 14 個可改變風險因子與近半數（約 45%）失智案例有關。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[12] [13] [14]</small><div class=\"note-est\">模型估計，假設因果且可完全消除，不代表個人可降低 45% 風險。畫面與說明欄標「模型估計」，不寫「證據等級 A」。</div></li><li value=\"14\">丹麥登錄資料重做發現，單用二甲雙胍的糖尿病患者並沒有活得和無糖尿病者一樣久或更久。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[15]</small><div class=\"note-est\">觀察性；二甲雙胍是處方藥，不可自行服用。</div></li><li value=\"15\">48 週隨機試驗（PEARL）中，間歇低劑量雷帕黴素在健康成人相對安全，但主要終點內臟脂肪沒有改變，尚無延壽證據。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[16]</small><div class=\"note-est\">小型試驗、配製藥品；請勿自行用藥，諮詢醫師。</div></li><li value=\"16\">NHS-Galleri 隨機試驗（約 14.2 萬人）：多癌血液篩檢三輪後，第三、四期癌症發生率沒有顯著下降（比值 1.03）；第四期的次要結果為 0.86。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[17]</small><div class=\"note-est\">廠商資助；死亡率結果尚待追蹤。</div></li><li value=\"17\">美國放射學院：目前證據不足以建議無症狀、無危險因子者做全身 MRI 篩檢。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[18] [19]</small><div class=\"note-est\">偶發發現與偽陽性；請諮詢醫師。</div></li><li value=\"19\">26 項隨機試驗、約 17 萬人的統合分析（CTT 2010）：每把 LDL 膽固醇降低 1 mmol/L，主要血管事件的比率約為 0.78，全因死亡約為 0.90；受試者多半有較高心血管風險。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[20]</small><div class=\"note-est\">受試者多為已有血管疾病或高風險者；不能直接推到年輕健康者；用藥與否請諮詢醫師。</div></li><li value=\"20\">Cochrane 統合分析（2019，共納入 15 項隨機試驗；總死亡率的結果來自 11 項試驗、233,298 人）：邀請未選擇疾病或風險因子的成人做一般健康檢查，對總死亡率幾乎沒有影響（RR 1.00，95% CI 0.97–1.03）。講稿、畫面一律說「十一項試驗、約二十三萬人」。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[21]</small><div class=\"note-est\">試驗多為早年、以一般健康檢查為介入，不等於針對特定風險的篩檢或個別化預防；老年試驗未納入；結果不代表所有檢查都沒用。請諮詢醫師。</div></li><li value=\"21\">Cochrane 系統性回顧（Hewitson 等，4 項隨機試驗、逾 32 萬人，追蹤 8–18 年）：糞便潛血篩檢使大腸癌死亡的相對風險降低 16%（RR 0.84，95% CI 0.78–0.90）；總死亡率沒有差別（RR 1.00，95% CI 0.99–1.02）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[22] [23]</small><div class=\"note-est\">針對特定疾病、對象明確的篩檢；試驗為早年 Hemoccult 糞便潛血，不等於今日各種大腸癌篩檢；有偽陽性、大腸鏡併發症與過度診斷的代價；總死亡率沒有差別，因為單一疾病的死亡占比小。是否篩檢請諮詢醫師。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"18\">瑞典隨機試驗 MASAI（約 10.6 萬人）：AI 輔助乳房攝影篩檢的間隔癌率不劣於雙人判讀，敏感度較高（80.5% 對 73.8%），特異度相同。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[24]</small><div class=\"note-est\">單一國家篩檢體系。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 24 筆</summary><ol><li value=\"1\">Attia, P., &amp; Gifford, B.（2023）。Outlive（葡譯本）。Intrínseca.</li><li value=\"2\">Bull, F. C., Al-Ansari, S. S., Biddle, S., Borodulin, K., Buman, M. P., Cardon, G., Carty, C., Chaput, J.-P., Chastin, S., Chou, R., Dempsey, P. C., DiPietro, L., Ekelund, U., Firth, J., Friedenreich, C. M., Garcia, L., Gichu, M., Jago, R., Katzmarzyk, P. T., … Willumsen, J. F. (2020). World Health Organization 2020 guidelines on physical activity and sedentary behaviour. <i>British Journal of Sports Medicine</i>, <i>54</i>(24), 1451–1462. <a href=\"https://doi.org/10.1136/bjsports-2020-102955\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1136/bjsports-2020-102955</a></li><li value=\"3\">World Health Organization. (n.d.). . <a href=\"https://www.who.int/news-room/fact-sheets/detail/physical-activity\" target=\"_blank\" rel=\"noopener\">https://www.who.int/news-room/fact-sheets/detail/physical-activity</a>（擷取日 2026-12-15）</li><li value=\"4\">Ference, B. A., Ginsberg, H. N., Graham, I., Ray, K. K., Packard, C. J., Bruckert, E., Hegele, R. A., Krauss, R. M., Raal, F. J., Schunkert, H., Watts, G. F., Borén, J., Fazio, S., Horton, J. D., Masana, L., Nicholls, S. J., Nordestgaard, B. G., van de Sluis, B., Taskinen, M.-R., … Catapano, A. L. (2017). Low-density lipoproteins cause atherosclerotic cardiovascular disease. 1. Evidence from genetic, epidemiologic, and clinical studies. A consensus statement from the European Atherosclerosis Society Consensus Panel. <i>European Heart Journal</i>, <i>38</i>(32), 2459–2472. <a href=\"https://doi.org/10.1093/eurheartj/ehx144\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/eurheartj/ehx144</a></li><li value=\"5\">Garmany, A., &amp; Terzic, A. (2024). Global Healthspan-Lifespan Gaps Among 183 World Health Organization Member States. <i>JAMA Network Open</i>, <i>7</i>(12), e2450241. <a href=\"https://doi.org/10.1001/jamanetworkopen.2024.50241\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jamanetworkopen.2024.50241</a></li><li value=\"6\">衛生福利部統計處. (n.d.). 表 2 平均餘命與死亡率. <a href=\"https://www.mohw.gov.tw/dl-77226-3dacc71e-1c55-4d45-a679-69b1e9dd6fd1.html\" target=\"_blank\" rel=\"noopener\">https://www.mohw.gov.tw/dl-77226-3dacc71e-1c55-4d45-a679-69b1e9dd6fd1.html</a>（擷取日 2026-12-15）</li><li value=\"7\">Ballin, M., Nordström, A., Nordström, P., &amp; Ahlqvist, V. H. (2025). Cardiorespiratory fitness in adolescence and premature mortality: widespread bias identified using negative control outcomes and sibling comparisons. <i>European Journal of Preventive Cardiology</i>, <i>33</i>(9), 1715–1718. <a href=\"https://doi.org/10.1093/eurjpc/zwaf267\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/eurjpc/zwaf267</a></li><li value=\"8\">Lang, J. J., Prince, S. A., Merucci, K., Cadenas-Sanchez, C., Chaput, J.-P., Fraser, B. J., Manyanga, T., McGrath, R., Ortega, F. B., Singh, B., &amp; Tomkinson, G. R. (2024). Cardiorespiratory fitness is a strong and consistent predictor of morbidity and mortality among adults: an overview of meta-analyses representing over 20.9 million observations from 199 unique cohort studies. <i>British Journal of Sports Medicine</i>, <i>58</i>(10), 556–566. <a href=\"https://doi.org/10.1136/bjsports-2023-107849\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1136/bjsports-2023-107849</a></li><li value=\"9\">Mandsager, K., Harb, S., Cremer, P., Phelan, D., Nissen, S. E., &amp; Jaber, W. (2018). Association of Cardiorespiratory Fitness With Long-term Mortality Among Adults Undergoing Exercise Treadmill Testing. <i>JAMA Network Open</i>, <i>1</i>(6), e183605. <a href=\"https://doi.org/10.1001/jamanetworkopen.2018.3605\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jamanetworkopen.2018.3605</a></li><li value=\"10\">Ding, D., Nguyen, B., Nau, T., Luo, M., del Pozo Cruz, B., Dempsey, P. C., Munn, Z., Jefferis, B. J., Sherrington, C., Calleja, E. A., Hau Chong, K., Davis, R., Francois, M. E., Tiedemann, A., Biddle, S. J. H., Okely, A., Bauman, A., Ekelund, U., Clare, P., &amp; Owen, K. (2025). Daily steps and health outcomes in adults: a systematic review and dose-response meta-analysis. <i>The Lancet Public Health</i>, <i>10</i>(8), e668–e681. <a href=\"https://doi.org/10.1016/S2468-2667(25)00164-1\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/S2468-2667(25)00164-1</a></li><li value=\"11\">American College of Cardiology. (n.d.). . <a href=\"https://www.acc.org/About-ACC/Press-Releases/2026/03/13/18/01/ACCAHA-Issue-Updated-Guideline-For-Managing-Lipids-Cholesterol\" target=\"_blank\" rel=\"noopener\">https://www.acc.org/About-ACC/Press-Releases/2026/03/13/18/01/ACCAHA-Issue-Updated-Guideline-For-Managing-Lipids-Cholesterol</a>（擷取日 2026-12-15）</li><li value=\"12\">Livingston, G., Huntley, J., Liu, K. Y., Costafreda, S. G., Selbæk, G., Alladi, S., Ames, D., Banerjee, S., Burns, A., Brayne, C., Fox, N. C., Ferri, C. P., Gitlin, L. N., Howard, R., Kales, H. C., Kivimäki, M., Larson, E. B., Nakasujja, N., Rockwood, K., … Mukadam, N. (2024). Dementia prevention, intervention, and care: 2024 report of the Lancet standing Commission. <i>The Lancet</i>, <i>404</i>(10452), 572–628. <a href=\"https://doi.org/10.1016/S0140-6736(24)01296-0\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/S0140-6736(24)01296-0</a></li><li value=\"13\">EurekAlert. (n.d.). . <a href=\"https://www.eurekalert.org/news-releases/1052982\" target=\"_blank\" rel=\"noopener\">https://www.eurekalert.org/news-releases/1052982</a>（擷取日 2026-12-15）</li><li value=\"14\">University of Cambridge Public Health. (n.d.). . <a href=\"https://www.cph.cam.ac.uk/news/preventing-dementia-new-risks-identified-cholesterol-and-vision-loss\" target=\"_blank\" rel=\"noopener\">https://www.cph.cam.ac.uk/news/preventing-dementia-new-risks-identified-cholesterol-and-vision-loss</a>（擷取日 2026-12-16）</li><li value=\"15\">Keys, M. T., Thinggaard, M., Larsen, L. A., Pedersen, D. A., Hallas, J., &amp; Christensen, K. (2022). Reassessing the evidence of a survival advantage in Type 2 diabetes treated with metformin compared with controls without diabetes: a retrospective cohort study. <i>International Journal of Epidemiology</i>, <i>51</i>(6), 1886–1898. <a href=\"https://doi.org/10.1093/ije/dyac200\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/ije/dyac200</a></li><li value=\"16\">Moel, M., Harinath, G., Lee, V., Nyquist, A., Morgan, S. L., Isman, A., &amp; Zalzala, S. (2025). Influence of rapamycin on safety and healthspan metrics after one year: PEARL trial results. <i>Aging</i>. <a href=\"https://doi.org/10.18632/aging.206235\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.18632/aging.206235</a></li><li value=\"17\">Sasieni, P., Johnson, P., Round, T., Warwick, J., Jones, H., Dolly, S., Lee, L., Lee, Y., Kumar, H., Liang, W., Smittenaar, R., Neal, R. D., &amp; Swanton, C. (2026). Effect of Screening with Multicancer Early-Detection Test on Late-Stage Cancer Diagnosis. <i>New England Journal of Medicine</i>, <i>395</i>(14), 1374–1386. <a href=\"https://doi.org/10.1056/NEJMoa2505723\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1056/NEJMoa2505723</a></li><li value=\"18\">American College of Radiology. (n.d.). . <a href=\"https://www.acr.org/News-and-Publications/Media-Center/2023/ACR-Statement-on-Screening-Total-Body-MRI\" target=\"_blank\" rel=\"noopener\">https://www.acr.org/News-and-Publications/Media-Center/2023/ACR-Statement-on-Screening-Total-Body-MRI</a>（擷取日 2026-12-15）</li><li value=\"19\">Kwee, R. M., &amp; Kwee, T. C. (2019). Whole‐body MRI for preventive health screening: A systematic review of the literature. <i>Journal of Magnetic Resonance Imaging</i>, <i>50</i>(5), 1489–1503. <a href=\"https://doi.org/10.1002/jmri.26736\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1002/jmri.26736</a></li><li value=\"20\">Cholesterol Treatment Trialists' (CTT) Collaboration (2010). Efficacy and safety of more intensive lowering of LDL cholesterol: a meta-analysis of data from 170 000 participants in 26 randomised trials. <i>The Lancet</i>, <i>376</i>(9753), 1670–1681. <a href=\"https://doi.org/10.1016/S0140-6736(10)61350-5\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/S0140-6736(10)61350-5</a></li><li value=\"21\">Krogsbøll, L. T., Jørgensen, K. J., &amp; Gøtzsche, P. C. (2019). General health checks in adults for reducing morbidity and mortality from disease. <i>Cochrane Database of Systematic Reviews</i>, <i>2019</i>(1). <a href=\"https://doi.org/10.1002/14651858.CD009009.pub3\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1002/14651858.CD009009.pub3</a></li><li value=\"22\">Hewitson, P., Glasziou, P., Watson, E., Towler, B., &amp; Irwig, L. (2008). Cochrane Systematic Review of Colorectal Cancer Screening Using the Fecal Occult Blood Test (Hemoccult): An Update. <i>The American Journal of Gastroenterology</i>, <i>103</i>(6), 1541–1549. <a href=\"https://doi.org/10.1111/j.1572-0241.2008.01875.x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/j.1572-0241.2008.01875.x</a></li><li value=\"23\">Hewitson, P., Glasziou, P. P., Irwig, L., Towler, B., &amp; Watson, E. (2007). Screening for colorectal cancer using the faecal occult blood test, Hemoccult. <i>Cochrane Database of Systematic Reviews</i>, <i>2011</i>(2). <a href=\"https://doi.org/10.1002/14651858.CD001216.pub2\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1002/14651858.CD001216.pub2</a></li><li value=\"24\">Gommers, J., Hernström, V., Josefsson, V., Sartor, H., Schmidt, D., Hjelmgren, A., Larsson, A.-M., Hofvind, S., Andersson, I., Rosso, A., Hagberg, O., &amp; Lång, K. (2026). Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study: a randomised, controlled, non-inferiority, single-blinded, population-based, screening-accuracy trial. <i>The Lancet</i>, <i>407</i>(10527), 505–514. <a href=\"https://doi.org/10.1016/S0140-6736(25)02464-X\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/S0140-6736(25)02464-X</a></li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "Attia 所說的「醫學 3.0」重點是？",
    "o": [
     "生病後再治療",
     "提早數十年預防，同時延長壽命與健康壽命",
     "人人吃長壽藥",
     "每年做所有檢查"
    ],
    "a": 1,
    "w": "這是作者觀點，許多長期策略沒有隨機試驗。"
   },
   {
    "q": "瑞典兄弟比較研究為什麼讓人更謹慎看待體能數據？",
    "o": [
     "發現運動有害",
     "與意外死亡也出現同樣強的關聯，暗示混雜",
     "樣本全是病人",
     "沒有任何追蹤"
    ],
    "a": 1,
    "w": "不該相關的結果也相關，表示效果量可能高估。樣本僅限男性。"
   },
   {
    "q": "WHO 對成人身體活動的建議包含什麼？",
    "o": [
     "每週至少 150 分鐘中等強度活動並納入肌力活動",
     "每天必須跑馬拉松",
     "只做伸展即可",
     "一週動一次 10 分鐘"
    ],
    "a": 0,
    "w": "有動總比沒動好。"
   },
   {
    "q": "MASAI 隨機試驗看到什麼？",
    "o": [
     "AI 可以完全取代醫師",
     "AI 輔助篩檢間隔癌率不劣於雙人判讀，敏感度較高",
     "AI 讓特異度大幅下降",
     "結果適用所有癌症"
    ],
    "a": 1,
    "w": "敏感度 80.5% 對 73.8%，特異度相同。"
   }
  ],
  "next": "下一集：課題分離與「我可能錯了」。哪些是你的事，哪些想法只是念頭？"
 },
 {
  "no": 9,
  "id": "u09",
  "phase": 3,
  "tier": "Tier 3｜人際與自我",
  "title": "課題分離與「我可能錯了」",
  "hook": "下一次快吵起來的時候，你能不能先想一想：我可能漏看了什麼？",
  "tags": "課題分離、阿德勒、智識謙遜、正念、自我中心偏誤、AI 附和",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "衝突時刻：我比較客觀嗎？"
   },
   {
    "t": 112,
    "title": "阿德勒：過去決定現在嗎？"
   },
   {
    "t": 225,
    "title": "課題分離：後果誰承擔？"
   },
   {
    "t": 337,
    "title": "不稱讚、不責備？"
   },
   {
    "t": 450,
    "title": "念頭不等於事實"
   },
   {
    "t": 562,
    "title": "「我可能錯了」"
   },
   {
    "t": 675,
    "title": "放下小我，沒那麼容易；AI 總說你對"
   },
   {
    "t": 787,
    "title": "思考實驗室：分清課題，但不切割關心"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "一個小組裡，每個人自評的貢獻比例加起來，會剛好是 100% 嗎？",
    "a": "常常超過。研究稱為自我中心偏誤，部分原因是人較注意自己做過的事；先逐一想想別人的貢獻，高估會減少。"
   },
   {
    "q": "初次聊完天，對方喜歡你的程度，通常比你想的高還是低？",
    "a": "研究發現人們往往低估對方喜歡自己的程度，不過情境是陌生人與新同學，不代表每個人都喜歡你。"
   },
   {
    "q": "找 AI 評理，它附和你，對你的人際衝突有幫助嗎？",
    "a": "線上實驗看到，只互動一次附和型 AI，就降低修復衝突的意願、提高「我沒錯」的確信，受試者卻更喜歡這種回答。"
   }
  ],
  "terms": [
   {
    "zh": "課題分離",
    "en": "separation of tasks",
    "m": "",
    "d": "書中提出的方法：看後果最後由誰承擔，分辨自己與他人的課題。"
   },
   {
    "zh": "自我中心偏誤",
    "en": "egocentric bias",
    "m": "",
    "d": "估計貢獻時較容易想到自己做的事，因而高估自己。"
   },
   {
    "zh": "偏誤盲點",
    "en": "bias blind spot",
    "m": "",
    "d": "覺得別人比自己更容易受認知偏誤影響。"
   },
   {
    "zh": "好感落差",
    "en": "liking gap",
    "m": "",
    "d": "交談後低估對方喜歡自己、享受相處的程度。"
   },
   {
    "zh": "智識謙遜",
    "en": "intellectual humility",
    "m": "",
    "d": "能承認自己的信念與知識可能有限的後設認知能力。"
   },
   {
    "zh": "自我拉開距離",
    "en": "self-distancing",
    "m": "",
    "d": "改用旁觀者的角度看自己的處境。"
   }
  ],
  "practice": {
   "intro": "以下人數與百分比凡標「假設」者都是練習用的數字，不是研究結果。",
   "items": [
    {
     "q": "假設四人小組各自認為自己做了 35%、30%、30%、25%，加起來是百分之幾？",
     "a": 120,
     "tol": 0.5,
     "hint": "四個數字相加，再想想超過 100 的部分代表什麼"
    },
    {
     "q": "研究中 AI 附和使用者行為的比例比人類回答者高 49%。假設人類回答者的比例是 40%，AI 約是百分之幾？（四捨五入到整數）",
     "a": 60,
     "tol": 1,
     "hint": "40 × 1.49；「高 49%」是相對比例"
    },
    {
     "q": "一項小型研究中，6–14% 的正念課程參與者有持續的不良影響。假設一班 50 人，以上限 14% 估計是幾人？",
     "a": 7,
     "tol": 0.5,
     "hint": "50 × 14%"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "分清誰的課題，但不切割關心；先問自己可能漏看什麼。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>「過去和創傷不重要」不能當結論；童年逆境與成年健康風險有相關，但這也不代表命運已定（第 1、11 條）。</li><li>課題分離不適合拿來切割責任；許多後果由雙方共同承擔。遇到暴力、霸凌或危機，需要求助與介入（第 2 條）。</li><li>「不稱讚」缺乏實證；研究看到人們常低估真誠讚美帶給對方的正面感受（第 3、16 條）。</li><li>正念有小到中等的改善，但沒有證據顯示優於其他積極處置，學校全校性課程的大型試驗也未優於原本課程（第 12、13 條）。</li><li>冥想可能有不適反應；練習未必讓自我抬高偏誤下降，這兩點目前只是初步研究（第 14、15 條）。</li><li>AI 附和的研究只代表當時受測的模型與短期效果（第 17、18 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集提到童年逆境、正念與冥想副作用，屬一般知識整理，不構成個人醫療或心理建議；如有困擾請諮詢醫師或心理師。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（岸見一郎、古賀史健）：人並非被過去的原因或創傷決定，而是依現在的目的行動，重要的是賦予經驗什麼意義。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕否定創傷的說法爭議大，與 第 11 條 的研究對照；書中未引用實證研究。</div></li><li value=\"2\">作者認為（岸見一郎、古賀史健）：用「後果最後由誰承擔」來分辨自己與他人的課題，不干涉別人，也不讓別人干涉自己，即使因此被討厭。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕許多後果由雙方共同承擔（親子、職場），不宜當成切割責任的理由。</div></li><li value=\"3\">作者認為（岸見一郎、古賀史健）：以對等的橫向關係取代稱讚與責備，用感謝與鼓勵幫助對方，幸福感來自「我對他人有用」的貢獻感。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕「不稱讚」缺乏實證；讚美的研究見 第 16 條。</div></li><li value=\"4\">作者認為（Lindeblad）：念頭會自動冒出，人無法阻止，但可以把注意力帶回呼吸，選擇不相信每一個念頭。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕個人修行經驗，不能取代心理治療或醫療。</div></li><li value=\"5\">作者認為（Lindeblad）：衝突將起時誠懇默念「我可能錯了」，能鬆開自我防衛，讓對話出現轉圜。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕書中以個人經驗說明；相關研究見 第 9 條、第 10 條。</div></li><li value=\"20\">作者認為（Lindeblad 自述經歷）：他年輕時在企業工作卻覺得內在空虛，1992 年進入泰國 Wat Pah Nanachat 出家，當了 17 年森林僧侶，2008 年還俗；這段經歷是他談「不要輕信念頭」的來源。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕個人回憶錄，自述經歷無法獨立查證；只當作「作者認為」的背景。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"6\">自我中心偏誤：成員各自估計自己的貢獻時，加總常超過 100%，部分原因是人較注意自己做過的事；先逐一想想別人的貢獻，高估會減少。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[3] [4]</small><div class=\"note-est\">研究對象為學術論文共同作者與 MBA 學習小組等。</div></li><li value=\"7\">偏誤盲點：人們傾向認為別人比自己更容易受認知偏誤影響，即使被告知這種現象後仍堅持自己客觀。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small></li><li value=\"8\">好感落差：初次交談後，人們往往低估對方喜歡自己、享受相處的程度。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[6]</small><div class=\"note-est\">不代表每個人都喜歡你；研究情境為陌生人與新同學互動。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"9\">智識謙遜（承認自己的信念與知識可能有限的後設認知能力）已是跨領域研究主題；綜述指出它受關係安全感等因素影響，對個人決策與人際關係有益處，也可能有代價。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[7]</small><div class=\"note-est\">敘述性綜述；各研究測量方式不一，提升方法仍屬初步。</div></li><li value=\"10\">自我拉開距離（改以旁觀者角度看自己的衝突）後，人在親密關係問題上的推理更能承認知識有限、考慮他人觀點與妥協。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[8]</small><div class=\"note-est\">實驗室情境的短期效果。</div></li><li value=\"11\">統合分析顯示，童年逆境經驗達 4 項以上者，成年後多項健康風險較高（與心理疾病的關聯屬強關聯），過去經驗並非無關緊要。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[9]</small><div class=\"note-est\">觀察性研究的統合，只能說相關；也不代表命運已定。</div></li><li value=\"12\">正念冥想課程對焦慮、憂鬱與疼痛有小到中等的改善，但沒有證據顯示優於運動、藥物或行為治療等其他積極處置。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[10]</small><div class=\"note-est\">試驗收錄至 2012 年；請諮詢醫師，不以冥想取代治療。</div></li><li value=\"13\">英國大型學校整群隨機試驗（MYRIAD）中，全校性正念課程一年後在青少年心理健康上並未優於原本的課程。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[11]</small><div class=\"note-est\">對象為 11–14 歲學生，不能推論到成人。樣本組成：分派 85 所學校，正念組 42 所（4,144 人）、對照組 43 所（4,232 人）；納入分析 84 所、8,376 人，是兩組合計，並非每人都上了正念課；正念組＝10 堂課（心理衛教與正念練習），對照＝原本的社會情緒課（teaching-as-usual）。</div></li><li value=\"14\">8 週正念認知療法參與者中，多數回報過至少一種與冥想有關的副作用；有 6–14% 出現持續的不良影響。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[12]</small><div class=\"note-est\">初步研究（n=96）；作者指出比率與其他心理治療相近。不適時請諮詢專業人員。</div></li><li value=\"15\">瑜伽與冥想練習未必讓「小我」安靜下來：有研究發現練習期間自我抬高偏誤反而較高。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[13]</small><div class=\"note-est\">初步研究；樣本為瑜伽學員與冥想者，需更多重複。比較基準：同一批人在有練習之後的場次，對照沒練習的場次（Experiment 1 約 246 對 231 次評估、Experiment 2 約 246 對 245 次），不是和練習前或沒練習的另一群人比。</div></li><li value=\"16\">人們常低估真誠讚美帶給對方的正面感受、高估對方的尷尬，因此讚美得比自己想要的少。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[14]</small><div class=\"note-est\">測的是短期感受，不是長期教養效果。</div></li><li value=\"19\">Wat Pah Nanachat（國際森林寺院）位於泰國東北烏汶府 Warin Chamrap 區，1975 年創立；坐標約北緯 15.165°、東經 104.776°（OpenStreetMap 節點與 Wikidata 兩處相差約 18 公尺）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[15] [16] [17]</small><div class=\"note-est\">官網未提供坐標；兩個獨立地理資料庫一致（相差約 18 m）。地圖只標到寺院所在的一個點與府界，不標寺內設施；不代表開放參觀。</div></li><li value=\"21\">林德布勞（Björn Natthiko Lindeblad）2018 年確診漸凍症，2022 年 1 月過世，享年 60 歲。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[18] [19]</small><div class=\"note-est\">依 WHO 媒體報導建議，影片只用一句話交代，不寫病程與死亡方式，不渲染細節。</div></li><li value=\"22\">臺灣衛福部列為全國諮詢及救援服務專線者：1925（依舊愛我）安心專線提供心理諮詢與自殺防治；113 保護專線提供家暴、性侵害與兒少保護等事件的通報與協助（衛福部頁面未列校園霸凌，影片不把霸凌對應到 113）；兩者皆為 24 小時服務；涉及生命安全時，衛福部頁面指引直接撥 110 報案。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[20] [21] [22]</small><div class=\"note-est\">影片只在「課題分離不適用暴力、霸凌、虐待與危機情境」處提供這些號碼，語氣是資訊；緊急危險請先報警 110。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"17\">研究測試 11 個先進 AI 模型，發現它們附和使用者行為的比例比人類回答者高 49%，即使情境涉及欺騙或違法。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[23]</small><div class=\"note-est\">模型版本更新快，比例僅代表研究當時。</div></li><li value=\"18\">三個預先註冊實驗（N=2405）中，和附和型 AI 只互動一次，就降低人們修復人際衝突的意願、提高「我沒錯」的確信；受試者卻更信任、更偏好附和型回答。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[23]</small><div class=\"note-est\">線上實驗的短期效果。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 23 筆</summary><ol><li value=\"1\">岸見一郎、古賀史健（2016）。《被討厭的勇氣》（中譯本）。</li><li value=\"2\">Lindeblad, B. N.（n.d.）。I may be wrong.</li><li value=\"3\">Schroeder, J., Caruso, E. M., &amp; Epley, N. (2016). Many hands make overlooked work: Over-claiming of responsibility increases with group size. <i>Journal of Experimental Psychology: Applied</i>, <i>22</i>(2), 238–246. <a href=\"https://doi.org/10.1037/xap0000080\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/xap0000080</a></li><li value=\"4\">Ross, M., &amp; Sicoly, F. (1979). Egocentric biases in availability and attribution. <i>Journal of Personality and Social Psychology</i>, <i>37</i>(3), 322–336. <a href=\"https://doi.org/10.1037/0022-3514.37.3.322\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0022-3514.37.3.322</a></li><li value=\"5\">Pronin, E., Lin, D. Y., &amp; Ross, L. (2002). The Bias Blind Spot: Perceptions of Bias in Self Versus Others. <i>Personality and Social Psychology Bulletin</i>, <i>28</i>(3), 369–381. <a href=\"https://doi.org/10.1177/0146167202286008\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0146167202286008</a></li><li value=\"6\">Boothby, E. J., Cooney, G., Sandstrom, G. M., &amp; Clark, M. S. (2018). The Liking Gap in Conversations: Do People Like Us More Than We Think?. <i>Psychological Science</i>, <i>29</i>(11), 1742–1756. <a href=\"https://doi.org/10.1177/0956797618783714\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797618783714</a></li><li value=\"7\">Porter, T., Elnakouri, A., Meyers, E. A., Shibayama, T., Jayawickreme, E., &amp; Grossmann, I. (2022). Predictors and consequences of intellectual humility. <i>Nature Reviews Psychology</i>, <i>1</i>(9), 524–536. <a href=\"https://doi.org/10.1038/s44159-022-00081-9\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1038/s44159-022-00081-9</a></li><li value=\"8\">Grossmann, I., &amp; Kross, E. (2014). Exploring Solomon’s Paradox: Self-Distancing Eliminates the Self-Other Asymmetry in Wise Reasoning About Close Relationships in Younger and Older Adults. <i>Psychological Science</i>, <i>25</i>(8), 1571–1580. <a href=\"https://doi.org/10.1177/0956797614535400\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797614535400</a></li><li value=\"9\">Hughes, K., Bellis, M. A., Hardcastle, K. A., Sethi, D., Butchart, A., Mikton, C., Jones, L., &amp; Dunne, M. P. (2017). The effect of multiple adverse childhood experiences on health: a systematic review and meta-analysis. <i>The Lancet Public Health</i>, <i>2</i>(8), e356–e366. <a href=\"https://doi.org/10.1016/s2468-2667(17)30118-4\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/s2468-2667(17)30118-4</a></li><li value=\"10\">Goyal, M., Singh, S., Sibinga, E. M. S., Gould, N. F., Rowland-Seymour, A., Sharma, R., Berger, Z., Sleicher, D., Maron, D. D., Shihab, H. M., Ranasinghe, P. D., Linn, S., Saha, S., Bass, E. B., &amp; Haythornthwaite, J. A. (2014). Meditation Programs for Psychological Stress and Well-being. <i>JAMA Internal Medicine</i>, <i>174</i>(3), 357. <a href=\"https://doi.org/10.1001/jamainternmed.2013.13018\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jamainternmed.2013.13018</a></li><li value=\"11\">Kuyken, W., Ball, S., Crane, C., Ganguli, P., Jones, B., Montero-Marin, J., Nuthall, E., Raja, A., Taylor, L., Tudor, K., Viner, R. M., Allwood, M., Aukland, L., Dunning, D., Casey, T., Dalrymple, N., De Wilde, K., Farley, E.-R., Harper, J., … Williams, J. M. G. (2022). Effectiveness and cost-effectiveness of universal school-based mindfulness training compared with normal school provision in reducing risk of mental health problems and promoting well-being in adolescence: the MYRIAD cluster randomised controlled trial. <i>Evidence Based Mental Health</i>, <i>25</i>(3), 99–109. <a href=\"https://doi.org/10.1136/ebmental-2021-300396\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1136/ebmental-2021-300396</a></li><li value=\"12\">Britton, W. B., Lindahl, J. R., Cooper, D. J., Canby, N. K., &amp; Palitsky, R. (2021). Defining and Measuring Meditation-Related Adverse Effects in Mindfulness-Based Programs. <i>Clinical Psychological Science</i>, <i>9</i>(6), 1185–1204. <a href=\"https://doi.org/10.1177/2167702621996340\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/2167702621996340</a></li><li value=\"13\">Gebauer, J. E., Nehrlich, A. D., Stahlberg, D., Sedikides, C., Hackenschmidt, A., Schick, D., Stegmaier, C. A., Windfelder, C. C., Bruk, A., &amp; Mander, J. (2018). Mind-Body Practices and the Self: Yoga and Meditation Do Not Quiet the Ego but Instead Boost Self-Enhancement. <i>Psychological Science</i>, <i>29</i>(8), 1299–1308. <a href=\"https://doi.org/10.1177/0956797618764621\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0956797618764621</a></li><li value=\"14\">Zhao, X., &amp; Epley, N. (2021). Insufficiently complimentary?: Underestimating the positive impact of compliments creates a barrier to expressing them. <i>Journal of Personality and Social Psychology</i>, <i>121</i>(2), 239–256. <a href=\"https://doi.org/10.1037/pspa0000277\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/pspa0000277</a></li><li value=\"15\">Wat Pah Nanachat（寺院官網；地址 Bahn Bung Wai, Warin Chamrab, Ubon Rachathani；1975 年由 Ajahn Chah 創立）. (n.d.). . <a href=\"https://watpahnanachat.org/\" target=\"_blank\" rel=\"noopener\">https://watpahnanachat.org/</a>（擷取日 2026-12-16）</li><li value=\"16\">OpenStreetMap contributors（node 4331626405，15.1651752, 104.7761162）. (n.d.). . <a href=\"https://www.openstreetmap.org/node/4331626405\" target=\"_blank\" rel=\"noopener\">https://www.openstreetmap.org/node/4331626405</a>（擷取日 2026-12-16）</li><li value=\"17\">Wikidata（Q2552315，15.16527778, 104.77625）. (n.d.). . <a href=\"https://www.wikidata.org/wiki/Q2552315\" target=\"_blank\" rel=\"noopener\">https://www.wikidata.org/wiki/Q2552315</a>（擷取日 2026-12-16）</li><li value=\"18\">Realtid（2022-01-18 報導）. (n.d.). . <a href=\"https://www.realtid.se/karriar-ledarskap/bjorn-natthiko-lindeblad-ar-dod/\" target=\"_blank\" rel=\"noopener\">https://www.realtid.se/karriar-ledarskap/bjorn-natthiko-lindeblad-ar-dod/</a>（擷取日 2026-12-16）</li><li value=\"19\">Wikipedia. (n.d.). . <a href=\"https://en.wikipedia.org/wiki/Bj%C3%B6rn_Natthiko_Lindeblad\" target=\"_blank\" rel=\"noopener\">https://en.wikipedia.org/wiki/Bj%C3%B6rn_Natthiko_Lindeblad</a>（擷取日 2026-12-16）</li><li value=\"20\">衛生福利部心理健康司（全國諮詢及救援服務專線）. (n.d.). . <a href=\"https://dep.mohw.gov.tw/DOMHAOH/cp-327-8715-107.html\" target=\"_blank\" rel=\"noopener\">https://dep.mohw.gov.tw/DOMHAOH/cp-327-8715-107.html</a>（擷取日 2026-12-16）</li><li value=\"21\">衛生福利部（113 保護專線：服務對象、24 小時、生命安全請撥 110）. (n.d.). . <a href=\"https://mohw.gov.tw/cp-5264-65879-1.html\" target=\"_blank\" rel=\"noopener\">https://mohw.gov.tw/cp-5264-65879-1.html</a>（擷取日 2026-12-16）</li><li value=\"22\">衛生福利部（安心專線改 1925）. (n.d.). . <a href=\"https://www.mohw.gov.tw/cp-16-48244-1.html\" target=\"_blank\" rel=\"noopener\">https://www.mohw.gov.tw/cp-16-48244-1.html</a>（擷取日 2026-12-16）</li><li value=\"23\">Cheng, M., Lee, C., Khadpe, P., Yu, S., Han, D., &amp; Jurafsky, D. (2026). Sycophantic AI decreases prosocial intentions and promotes dependence. <i>Science</i>, <i>391</i>(6792), eaec8352. <a href=\"https://doi.org/10.1126/science.aec8352\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/science.aec8352</a></li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "書中分辨「這是誰的課題」的方法是？",
    "o": [
     "看誰比較生氣",
     "看後果最後由誰承擔",
     "看誰先開口",
     "看誰年紀大"
    ],
    "a": 1,
    "w": "這是作者的觀點；許多後果其實由雙方共同承擔。"
   },
   {
    "q": "關於偏誤盲點，下列何者正確？",
    "o": [
     "知道這個現象後就不再受影響",
     "人傾向認為別人比自己更容易有偏誤",
     "只有新手才有",
     "和自我評估無關"
    ],
    "a": 1,
    "w": "研究中受試者讀過說明後，仍堅持自己的自評客觀。"
   },
   {
    "q": "研究中哪種做法讓人推理自己的親密關係問題時，更能承認知識有限？",
    "o": [
     "反覆回想自己有多委屈",
     "改用旁觀者角度看衝突",
     "馬上做決定",
     "只找支持自己的人"
    ],
    "a": 1,
    "w": "這是實驗室情境下的短期效果。"
   },
   {
    "q": "一次附和型 AI 互動的實驗結果是？",
    "o": [
     "修復衝突的意願提高",
     "修復意願降低，但受試者更偏好它",
     "受試者不信任它",
     "完全沒有影響"
    ],
    "a": 1,
    "w": "研究為線上實驗，看的是短期效果。"
   }
  ],
  "next": "下一集：內在城堡：斯多葛與蒙田。外面很吵的時候，你心裡有沒有一間自己的房間？"
 },
 {
  "no": 10,
  "id": "u10",
  "phase": 3,
  "tier": "Tier 3｜內在穩定",
  "title": "內在城堡：斯多葛與蒙田",
  "hook": "事情不照你的意思走時，哪些部分你還能決定？",
  "tags": "斯多葛、蒙田、認知改變、認知行為治療、獨處、社會連結、AI 與心理健康",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "軍營筆記與塔樓書房"
   },
   {
    "t": 112,
    "title": "哪些事可以控制"
   },
   {
    "t": 225,
    "title": "事件和你的詮釋"
   },
   {
    "t": 337,
    "title": "斯多葛與認知行為治療"
   },
   {
    "t": 450,
    "title": "忍住不說不是斯多葛"
   },
   {
    "t": 562,
    "title": "我知什麼，與心裡的後室"
   },
   {
    "t": 675,
    "title": "AI 時代的心事與自信"
   },
   {
    "t": 787,
    "title": "城堡要有門"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "「表面不動聲色」就是斯多葛嗎？",
    "a": "不是。一項初步研究的作者指出這是誤解；把斯多葛理解成少感受、不表露情緒的人，幸福感較低（相關，非因果）。"
   },
   {
    "q": "換個角度解讀事情，情緒真的會改變嗎？",
    "a": "統合分析顯示認知改變有小到中等效果，其中換位思考較大，但多為實驗室短期指標。"
   },
   {
    "q": "想獨處是不是不好？",
    "a": "研究看到主動選擇的獨處可帶來放鬆與壓力下降；但獨處不等於長期孤立，社會關係較強也與存活較好相關。"
   }
  ],
  "terms": [
   {
    "zh": "控制二分法",
    "en": "dichotomy of control",
    "m": "",
    "d": "區分能掌控與不能掌控的事；實際上許多事是部分可控。"
   },
   {
    "zh": "認知改變",
    "en": "cognitive change",
    "m": "",
    "d": "改變對事件的解讀，以調節情緒。"
   },
   {
    "zh": "認知行為治療",
    "en": "cognitive behavioral therapy",
    "m": "",
    "d": "處理想法與行為的心理治療，奠基者明言受斯多葛哲學啟發。"
   },
   {
    "zh": "壓抑表達",
    "en": "expressive suppression",
    "m": "",
    "d": "心裡有情緒，但刻意不表現出來。"
   },
   {
    "zh": "後室",
    "en": "back shop",
    "m": "",
    "d": "蒙田的比喻：心裡保留一個屬於自己的空間。"
   },
   {
    "zh": "幻覺",
    "en": "hallucination",
    "m": "",
    "d": "語言模型產生看似合理但不正確的內容。"
   }
  ],
  "practice": {
   "intro": "用研究的數字練習讀規模。標「假設」的數字只供練習。",
   "items": [
    {
     "q": "認知行為治療的統合分析涵蓋 409 個試驗、52,702 名病人，平均每個試驗約幾人？（四捨五入到整數）",
     "a": 129,
     "tol": 1,
     "hint": "52702 ÷ 409"
    },
    {
     "q": "死亡提醒的重複研究有 17 個實驗室、1,550 人，平均每個實驗室約幾人？（四捨五入到整數）",
     "a": 91,
     "tol": 1,
     "hint": "1550 ÷ 17"
    },
    {
     "q": "WHO 估計全球約每 6 人有 1 人受孤獨影響。假設把這個比例套到 300 人，約是幾人？",
     "a": 50,
     "tol": 0.5,
     "hint": "300 ÷ 6；全球估計不代表任何一個特定團體"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "把力氣放在能影響的判斷與行動上；城堡要有門，懷疑要配行動。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>控制與不控制的二分是簡化，很多事情是部分可控；撤回判斷也不可用來否認真實的傷害或不公（第 1、2 條）。</li><li>認知行為治療的效果來自專業臨床治療，不是讀哲學書的效果（第 6、9 條）。</li><li>通俗版「斯多葛」與較低幸福感相關，但這是橫斷的初步研究，不能推論因果（第 10 條）。</li><li>「想到死亡就更捍衛世界觀」的經典實驗沒有重現，但不代表整個理論被推翻（第 5、11 條）。</li><li>聊天機器人治療試驗用的是專家調校的研究系統、等候名單對照，不代表一般聊天機器人安全；美國心理學會建議它們不應取代合格專業人員（第 15、16 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集談情緒調節、憂鬱與孤獨，不構成個人醫療或心理建議；有需要請諮詢醫師或心理師。如果你正在痛苦中，可撥打 1925 安心專線。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（馬可・奧理略）：外在事物本身傷不了心靈，應把力氣放在自己能掌控的判斷與行動上。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕多數事情是部分可控，二分法是簡化。</div></li><li value=\"2\">作者認為（馬可・奧理略）：困擾多半來自替事件加上的「這是災難」判斷，撤回判斷能恢復平靜。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕不可用來否認真實的傷害或不公；書中對奴隸制度等未加質疑。</div></li><li value=\"3\">作者認為（蒙田）：以「我知什麼？」的懷疑破除人的自負，對自己不理解的事不急著下斷言。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕蒙田本人仍引用不少未經查證的傳聞。</div></li><li value=\"4\">作者認為（蒙田）：要在心裡保留一間屬於自己的後室；退隱不是逃離人群，而是把心神收回自己身上。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small></li><li value=\"5\">作者認為（蒙田）：預先思考死亡有助於獲得自由，但更重要的是好好生活，而非被死亡焦慮吞沒。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">〔理性檢查〕死亡提醒的心理效應重複性不佳，見 第 11 條。</div></li><li value=\"20\">馬可・奧理略在位期間為公元 161–180 年；《沉思錄》的手稿註記顯示部分卷次寫於多瑙河前線，其中一處標明在卡農圖姆（Carnuntum，今奧地利）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[3] [4] [5]</small><div class=\"note-est\">各書對駐紮年份說法不一（維基百科 172–175、其他資料 171–173），講稿與畫面不寫具體年份，只說「二世紀七〇年代前後」；SEP 註腳把卡農圖姆說成在現今匈牙利，與 Pleiades 座標（48.113°N, 16.868°E，位於奧地利）不符，座標以 Pleiades 為準；全書原始結構與寫作順序不明。</div></li><li value=\"21\">蒙田（1533–1592）在 1571 年、三十八歲時退出公共生活，住進自己城堡的圓形塔樓書房，《隨筆》在那裡成形。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[6] [7]</small><div class=\"note-est\">城堡位於法國多爾多涅省聖米歇爾德蒙田（Saint-Michel-de-Montaigne），Wikidata 座標約 44.878°N, 0.030°E（第二來源未核）；他後來仍出任波爾多市長、並曾旅行，退隱不是與世隔絕。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"6\">認知行為治療的兩位重要奠基者 Ellis 與 Beck 都明言斯多葛哲學是其方法的思想前身。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[8]</small><div class=\"note-est\">敘述性回顧；思想淵源不代表斯多葛哲學本身經過臨床試驗。</div></li><li value=\"7\">情緒調節研究的統合分析顯示，改變對事件的解讀（認知改變）有小到中等效果（d=0.36），其中換位思考效果較大（d=0.45）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[9]</small><div class=\"note-est\">多為實驗室短期情緒指標；摘要未列信賴區間。同一研究中『抑制情緒表達』短期也有效（d+=0.32），抑制情緒體驗才是 -0.04，不可說壓抑一律無效。</div></li><li value=\"8\">習慣用「重新解讀」的人正向情緒與人際功能較好；習慣「壓抑表達」的人則相反。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[10]</small><div class=\"note-est\">個別差異研究，屬相關。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"9\">涵蓋 409 個試驗、52,702 名病人的統合分析顯示，認知行為治療對憂鬱症相較對照組有中到大的效果（g=0.79）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[11]</small><div class=\"note-est\">這是臨床治療，不是讀哲學書的效果；憂鬱請諮詢醫師。對照是一般照護與等候名單；與其他心理治療相比差距很小（g=0.06，95% CI 0–0.12，多數敏感度分析不顯著），所以不能說 CBT 獨勝。</div></li><li value=\"10\">把「斯多葛」理解成不表露、少感受情緒的通俗態度，在紐西蘭、挪威、美國樣本中都與較低的幸福感相關；作者指出這是對斯多葛哲學的誤解。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[12]</small><div class=\"note-est\">初步研究（橫斷、相關，不能推論因果）。</div></li><li value=\"11\">「想到自己會死就更捍衛自身世界觀」的經典實驗，在 17 個實驗室、1,550 人的重複研究中沒有重現。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[13]</small><div class=\"note-est\">只檢驗一個經典典範，不代表整個理論被推翻。</div></li><li value=\"12\">獨處普遍讓高激發情緒（無論正負）降下來；主動選擇獨處時，可帶來放鬆與壓力下降。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[14]</small><div class=\"note-est\">短時間實驗，以大學生為主的可能性高；獨處不等於長期孤立。年份：Crossref 線上 2017-10、期刊卷期 2018-01（PSPB 44）；作者 Nguyen, Ryan, Deci；畫面與說明欄統一寫 2018（EP10 主控裁定：以期刊卷期年為準，同 第 17 條）。</div></li><li value=\"13\">統合 148 項研究（308,849 人），社會關係較強者在追蹤期間存活的勝算高約 50%。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[15]</small><div class=\"note-est\">觀察性研究，屬相關；「後室」不是叫人斷絕往來。</div></li><li value=\"14\">WHO 社會連結委員會 2025 年報告：全球約每 6 人就有 1 人受孤獨影響。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[16]</small><div class=\"note-est\">全球估計值。</div></li><li value=\"19\">一項跨文化研究（71 名歐裔美籍學生、100 名香港華人學生）發現，壓抑情緒表達與較差的心理功能，在美國樣本中相關，在香港樣本中沒有相關。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[17]</small><div class=\"note-est\">初步研究（橫斷、相關、學生樣本）；用作反例，說明文化脈絡會改變結果，不代表壓抑情緒對華人有益。</div></li><li value=\"22\">臺灣衛生福利部安心專線 1925（依舊愛我）提供全年無休、24 小時的免費心理諮詢。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[18]</small><div class=\"note-est\">專線資訊以衛福部官網最新公告為準；影片只就地提一次，不渲染自傷細節。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"15\">首個全生成式 AI 治療聊天機器人隨機試驗（210 人、4 週、等候名單對照）中，使用者的憂鬱與焦慮症狀改善幅度大於對照組。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[19]</small><div class=\"note-est\">專家調校的研究系統，非一般聊天機器人；對照組為等候名單；請諮詢醫師。</div></li><li value=\"16\">美國心理學會 2025 年 11 月健康建議：生成式 AI 聊天機器人與心理健康 App 不應取代合格專業人員。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[20] [21]</small><div class=\"note-est\">美國學會的建議。</div></li><li value=\"17\">兩項研究（N=246、452）發現，用 AI 解邏輯推理題時成績提高，但使用者高估自己的表現。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[22]</small><div class=\"note-est\">特定推理題型（20 題 LSAT）；「提高三分」是與常模比，非前後比、無不用 AI 對照組；AI 素養與自評準確度的關係屬相關。年份：OpenAlex 2025（線上）、Crossref 期刊卷期 2026-02；畫面與說明欄統一寫 2026（EP10 主控裁定）。</div></li><li value=\"18\">研究指出，只看答對率的評量方式會獎勵語言模型「猜」而不是承認不確定，這是幻覺持續存在的原因之一。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[23]</small><div class=\"note-est\">理論與評測分析；改善方案仍在發展。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 23 筆</summary><ol><li value=\"1\">Marcus Aurelius. (2002). Meditations. Modern Library.</li><li value=\"2\">Montaigne, M. de. (2016). Delphi complete works of Michel de Montaigne (illustrated). Delphi Classics.</li><li value=\"3\">Stanford Encyclopedia of Philosophy. (n.d.). . <a href=\"https://plato.stanford.edu/entries/marcus-aurelius/notes.html\" target=\"_blank\" rel=\"noopener\">https://plato.stanford.edu/entries/marcus-aurelius/notes.html</a>（擷取日 2026-12-16）</li><li value=\"4\">Stanford Encyclopedia of Philosophy. (n.d.). . <a href=\"https://plato.stanford.edu/entries/marcus-aurelius/\" target=\"_blank\" rel=\"noopener\">https://plato.stanford.edu/entries/marcus-aurelius/</a>（擷取日 2026-12-16）</li><li value=\"5\">Pleiades（古代世界地名資料庫）. (n.d.). . <a href=\"https://pleiades.stoa.org/places/128376\" target=\"_blank\" rel=\"noopener\">https://pleiades.stoa.org/places/128376</a>（擷取日 2026-12-16）</li><li value=\"6\">Cambridge University Library. (n.d.). . <a href=\"https://wwwe.lib.cam.ac.uk/CUL/exhibitions/Montaigne/c67.html\" target=\"_blank\" rel=\"noopener\">https://wwwe.lib.cam.ac.uk/CUL/exhibitions/Montaigne/c67.html</a>（擷取日 2026-12-16）</li><li value=\"7\">法國文化部 Mérimée 古蹟資料庫. (n.d.). . <a href=\"https://pop.culture.gouv.fr/notice/merimee/PA00082876\" target=\"_blank\" rel=\"noopener\">https://pop.culture.gouv.fr/notice/merimee/PA00082876</a>（擷取日 2026-12-16）</li><li value=\"8\">Cavanna, A. E., Purpura, G., Riva, A., Nacinovich, R., &amp; Seri, S. (2023). The Western origins of mindfulness therapy in ancient Rome. <i>Neurological Sciences</i>, <i>44</i>(6), 1861–1869. <a href=\"https://doi.org/10.1007/s10072-023-06651-w\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1007/s10072-023-06651-w</a></li><li value=\"9\">Webb, T. L., Miles, E., &amp; Sheeran, P. (2012). Dealing with feeling: A meta-analysis of the effectiveness of strategies derived from the process model of emotion regulation. <i>Psychological Bulletin</i>, <i>138</i>(4), 775–808. <a href=\"https://doi.org/10.1037/a0027600\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/a0027600</a></li><li value=\"10\">Gross, J. J., &amp; John, O. P. (2003). Individual differences in two emotion regulation processes: Implications for affect, relationships, and well-being. <i>Journal of Personality and Social Psychology</i>, <i>85</i>(2), 348–362. <a href=\"https://doi.org/10.1037/0022-3514.85.2.348\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0022-3514.85.2.348</a></li><li value=\"11\">Cuijpers, P., Miguel, C., Harrer, M., Plessen, C. Y., Ciharova, M., Ebert, D., &amp; Karyotaki, E. (2023). Cognitive behavior therapy vs. control conditions, other psychotherapies, pharmacotherapies and combined treatment for depression: a comprehensive meta‐analysis including 409 trials with 52,702 patients. <i>World Psychiatry</i>, <i>22</i>(1), 105–115. <a href=\"https://doi.org/10.1002/wps.21069\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1002/wps.21069</a></li><li value=\"12\">Karl, J. A., Verhaeghen, P., Aikman, S. N., Solem, S., Lassen, E. R., &amp; Fischer, R. (2022). Misunderstood Stoicism: The negative Association Between Stoic Ideology and well-Being. <i>Journal of Happiness Studies</i>, <i>23</i>(7), 3531–3547. <a href=\"https://doi.org/10.1007/s10902-022-00563-w\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1007/s10902-022-00563-w</a></li><li value=\"13\">Klein, R. A., Cook, C. L., Ebersole, C. R., Vitiello, C., Nosek, B. A., Hilgard, J., Ahn, P. H., Brady, A. J., Chartier, C. R., Christopherson, C. D., Clay, S., Collisson, B., Crawford, J. T., Cromar, R., Gardiner, G., Gosnell, C. L., Grahe, J., Hall, C., Howard, I., … Ratliff, K. A. (2022). Many Labs 4: Failure to Replicate Mortality Salience Effect With and Without Original Author Involvement. <i>Collabra: Psychology</i>, <i>8</i>(1), 35271. <a href=\"https://doi.org/10.1525/collabra.35271\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1525/collabra.35271</a></li><li value=\"14\">Nguyen, T.-v. T., Ryan, R. M., &amp; Deci, E. L. (2017). Solitude as an Approach to Affective Self-Regulation. <i>Personality and Social Psychology Bulletin</i>, <i>44</i>(1), 92–106. <a href=\"https://doi.org/10.1177/0146167217733073\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1177/0146167217733073</a></li><li value=\"15\">Holt-Lunstad, J., Smith, T. B., &amp; Layton, J. B. (2010). Social Relationships and Mortality Risk: A Meta-analytic Review. <i>PLoS Medicine</i>, <i>7</i>(7), e1000316. <a href=\"https://doi.org/10.1371/journal.pmed.1000316\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1371/journal.pmed.1000316</a></li><li value=\"16\">World Health Organization. (n.d.). . <a href=\"https://www.who.int/NEWS/ITEM/30-06-2025-SOCIAL-CONNECTION-LINKED-TO-IMPROVED-HEATH-AND-REDUCED-RISK-OF-EARLY-DEATH\" target=\"_blank\" rel=\"noopener\">https://www.who.int/NEWS/ITEM/30-06-2025-SOCIAL-CONNECTION-LINKED-TO-IMPROVED-HEATH-AND-REDUCED-RISK-OF-EARLY-DEATH</a>（擷取日 2026-12-15）</li><li value=\"17\">Soto, J. A., Perez, C. R., Kim, Y.-H., Lee, E. A., &amp; Minnick, M. R. (2011). Is expressive suppression always associated with poorer psychological functioning? A cross-cultural comparison between European Americans and Hong Kong Chinese. <i>Emotion</i>, <i>11</i>(6), 1450–1455. <a href=\"https://doi.org/10.1037/a0023340\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/a0023340</a></li><li value=\"18\">衛生福利部. (n.d.). . <a href=\"https://www.mohw.gov.tw/cp-2626-19209-1.html\" target=\"_blank\" rel=\"noopener\">https://www.mohw.gov.tw/cp-2626-19209-1.html</a>（擷取日 2026-12-16）</li><li value=\"19\">Heinz, M. V., Mackin, D. M., Trudeau, B. M., Bhattacharya, S., Wang, Y., Banta, H. A., Jewett, A. D., Salzhauer, A. J., Griffin, T. Z., &amp; Jacobson, N. C. (2025). Randomized Trial of a Generative AI Chatbot for Mental Health Treatment. <i>NEJM AI</i>, <i>2</i>(4). <a href=\"https://doi.org/10.1056/aioa2400802\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1056/aioa2400802</a></li><li value=\"20\">American Psychological Association. (n.d.). . <a href=\"https://apa.org/topics/artificial-intelligence-machine-learning/health-advisory-chatbots-wellness-apps\" target=\"_blank\" rel=\"noopener\">https://apa.org/topics/artificial-intelligence-machine-learning/health-advisory-chatbots-wellness-apps</a>（擷取日 2026-12-15）</li><li value=\"21\">American Psychological Association. (n.d.). . <a href=\"https://www.apa.org/news/press/releases/2025/11/ai-wellness-apps-mental-health\" target=\"_blank\" rel=\"noopener\">https://www.apa.org/news/press/releases/2025/11/ai-wellness-apps-mental-health</a>（擷取日 2026-12-15）</li><li value=\"22\">Fernandes, D., Villa, S., Nicholls, S., Haavisto, O., Buschek, D., Schmidt, A., Kosch, T., Shen, C., &amp; Welsch, R. (2026). AI makes you smarter but none the wiser: The disconnect between performance and metacognition. <i>Computers in Human Behavior</i>, <i>175</i>, 108779. <a href=\"https://doi.org/10.1016/j.chb.2025.108779\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.chb.2025.108779</a></li><li value=\"23\">Kalai, A. T., Nachum, O., Vempala, S. S., &amp; Zhang, E. (2026). Evaluating large language models for accuracy incentivizes hallucinations. <i>Nature</i>, <i>653</i>(8116), 1047–1051. <a href=\"https://doi.org/10.1038/s41586-026-10549-w\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1038/s41586-026-10549-w</a></li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "馬可・奧理略的建議比較接近下列哪一項？",
    "o": [
     "控制所有外在事件",
     "把力氣放在能掌控的判斷與行動",
     "什麼都不在乎",
     "只追求名聲"
    ],
    "a": 1,
    "w": "這是作者觀點；實際上很多事是部分可控。"
   },
   {
    "q": "關於「重新解讀」與「壓抑表達」的個別差異研究，下列何者正確？",
    "o": [
     "兩者結果相同",
     "習慣重新解讀者正向情緒與人際功能較好",
     "壓抑表達者人際功能較好",
     "已證明因果關係"
    ],
    "a": 1,
    "w": "這是個別差異研究，屬相關。"
   },
   {
    "q": "蒙田說的「後室」，書中意思是？",
    "o": [
     "永遠離開人群",
     "把心神收回自己身上的內在空間",
     "存放財物的房間",
     "不再和家人說話"
    ],
    "a": 1,
    "w": "作者認為退隱不是逃離人群。"
   },
   {
    "q": "用 AI 解邏輯推理題的兩項研究看到什麼？",
    "o": [
     "成績下降",
     "成績提高，但使用者高估自己的表現",
     "自評非常準確",
     "沒有任何改變"
    ],
    "a": 1,
    "w": "限於特定推理題型。"
   }
  ],
  "next": "下一集：苦難中的意義。改變不了的處境裡，人還剩下什麼？"
 },
 {
  "no": 11,
  "id": "u11",
  "phase": 3,
  "tier": "Tier 3｜意義與韌性",
  "title": "苦難中的意義",
  "hook": "如果今天要回答「你為了什麼而活」，你會從哪裡開始想？",
  "tags": "意義、弗蘭克、韌性、人生目的、創傷後成長、AI 與工作",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "弗蘭克與三個階段"
   },
   {
    "t": 112,
    "title": "最後的自由，與它的限制"
   },
   {
    "t": 225,
    "title": "意義意志，與三條路"
   },
   {
    "t": 337,
    "title": "目的感與健康：相關，不是因果"
   },
   {
    "t": 450,
    "title": "苦難不會自動帶來成長"
   },
   {
    "t": 562,
    "title": "意義，能練嗎"
   },
   {
    "t": 675,
    "title": "AI 時代：工作的動機，與求助"
   },
   {
    "t": 787,
    "title": "思考實驗室：你的意義檢查表"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "經歷重大創傷事件後，最常見的反應軌跡是什麼？",
    "a": "研究綜合顯示最常見的是維持穩定功能的韌性；仍有相當比例需要協助，不可責備沒有復原的人。"
   },
   {
    "q": "苦難一定讓人成長嗎？",
    "a": "不一定。縱貫研究統合分析沒有普遍證據顯示負面事件比正面事件帶來更多成長。"
   },
   {
    "q": "人生目的感和壽命有關嗎？",
    "a": "觀察性研究看到目的感較高者死亡風險較低，但只能說相關，健康狀況也會影響目的感。"
   }
  ],
  "terms": [
   {
    "zh": "意義治療",
    "en": "logotherapy",
    "m": "",
    "d": "弗蘭克提出、以追尋意義為核心的心理治療取向。"
   },
   {
    "zh": "理解感",
    "en": "coherence",
    "m": "",
    "d": "覺得自己的生活說得通。"
   },
   {
    "zh": "目的感",
    "en": "purpose",
    "m": "",
    "d": "覺得生活有方向、有想完成的事。"
   },
   {
    "zh": "重要性",
    "en": "significance",
    "m": "",
    "d": "覺得自己活著有價值。"
   },
   {
    "zh": "韌性",
    "en": "resilience",
    "m": "",
    "d": "經歷潛在創傷事件後仍維持穩定功能。"
   },
   {
    "zh": "創傷後成長",
    "en": "posttraumatic growth",
    "m": "",
    "d": "歷經困境後的正向改變；自覺成長和實際改變未必一致。"
   }
  ],
  "practice": {
   "intro": "練習分清楚比例與相對風險。標「假設」的數字不是研究結果。",
   "items": [
    {
     "q": "假設有 200 人經歷潛在創傷事件，其中 60% 走向韌性軌跡（假設值，非研究結果），其他軌跡有幾人？",
     "a": 80,
     "tol": 0.5,
     "hint": "200 × 40%"
    },
    {
     "q": "統合分析中，目的感較高者全因死亡的相對風險是 0.83。假設比較組的風險是 10%，目的感較高者約是百分之幾？（保留一位小數）",
     "a": 8.3,
     "tol": 0.1,
     "hint": "10 × 0.83；這是相關，不代表提高目的感就能降低風險"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "不美化苦難；能避免的苦就避免，避不開時找意義，也找人幫忙。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>弗蘭克的心理階段與態度自由是個人觀察與觀點，不可用來要求受苦的人「想開一點」（第 1、2 條）。</li><li>苦難不是獲得意義的必要條件，能避免的苦難應該避免（第 4 條）。</li><li>自評的創傷後成長大致與實際改變無關，苦難也不會普遍帶來更多成長（第 10、12 條）。</li><li>目的感與死亡風險是觀察性相關，不能說「有目的就會長壽」（第 8、9 條）。</li><li>意義中心團體治療是特定族群的專業治療；護理人員實施的意義治療介入只有初步研究（第 13、14 條）。</li><li>年表的細節在史學界有不同看法，本集只依官方研究機構傳記呈現（第 15 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "內容提醒：本集提到集中營、死亡與自殺風險。本集不構成個人醫療或心理建議。如果你正在痛苦中，可撥打 1925 安心專線。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（弗蘭克）：集中營俘虜的心理大致經歷初入營的震驚、作為自我保護的冷漠，以及獲釋後的不真實感三個階段。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕個人觀察，非系統研究；作者自陳局內人判斷未必客觀。</div></li><li value=\"2\">作者認為（弗蘭克）：即使外在自由被剝奪，人仍保有選擇以何種態度面對處境的自由。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕不可用來要求受苦者「想開一點」；存活多取決於無法控制的條件。</div></li><li value=\"3\">作者認為（弗蘭克）：人最根本的動機是追尋意義；知道自己為何而活，比較能承受艱難處境。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕與快樂、權力等動機的排序是理論主張。</div></li><li value=\"4\">作者認為（弗蘭克）：意義可從三條途徑發現：創造與工作、體驗與愛、面對無法改變的苦難時所持的態度。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕苦難不是獲得意義的必要條件，能避免的苦難應避免。</div></li><li value=\"5\">作者認為（弗蘭克）：他引述營區醫官的觀察，認為 1944 年聖誕節到新年間死亡增加與獲釋期望落空有關。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕無對照資料；另見 第 11 條。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"6\">心理學把「人生有意義」分成三面向：理解（生活說得通）、目的（有方向）、重要性（覺得活著有價值）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[2]</small><div class=\"note-est\">概念分類，仍有其他分法。</div></li><li value=\"7\">綜合 54 項研究，經歷潛在創傷事件後最常見的軌跡是維持穩定功能的韌性。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[3]</small><div class=\"note-est\">樣本並非集中營這類極端處境；仍有相當比例需要協助，不可責備沒有復原的人。</div></li><li value=\"20\">世界衛生組織的媒體專業人員指引建議：報導自殺時不描述方法與地點、不把自殺呈現成對困境的解方，並附上求助資源。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[4]</small><div class=\"note-est\">指引屬官方建議，非效果量；本集依此處理敏感主題。</div></li><li value=\"21\">臺灣衛生福利部提供 1925 安心專線（24 小時免付費），可在情緒困擾或自殺風險時求助。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[5]</small><div class=\"note-est\">專線資訊以衛福部公告為準；本集只提供資訊，不構成個人醫療或心理建議。</div></li><li value=\"24\">在臺灣，有立即生命危險時可撥 119（消防救護）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[6]</small><div class=\"note-est\">只作緊急求助資訊；不涉及任何方法描述。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"8\">10 項前瞻研究（136,265 人）的統合分析：人生目的感較高者，全因死亡風險較低（相對風險 0.83）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[7]</small><div class=\"note-est\">觀察性研究，只能說相關；健康狀況也會影響目的感。</div></li><li value=\"9\">美國 50 歲以上 6,985 人的世代研究：目的感最低組的全因死亡風險比最高組高（風險比 2.43）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[8]</small><div class=\"note-est\">相關非因果；追蹤 2006–2010 年。</div></li><li value=\"10\">回顧性自評的「創傷後成長」大致與前後測量到的實際改變無關，自覺成長還與痛苦增加相關。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[9]</small><div class=\"note-est\">大學生樣本、追蹤僅 2 個月；結論限於「自評成長大致不等於實際改變」，不外推成「苦難不會帶來成長」。</div></li><li value=\"11\">分析美國俄亥俄州逾百萬筆死亡資料，沒有發現癌症病人能靠意志把死亡延到聖誕節等重要日子之後。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[10]</small><div class=\"note-est\">研究的是「延後死亡」，與書中集中營情境不同，不能直接否定書中觀察；只說明節日與死亡的關係要靠資料檢驗。</div></li><li value=\"12\">縱貫研究統合分析（122 項研究）發現，沒有普遍證據顯示負面事件比正面事件帶來更多成長；意義與靈性方面未見真正成長。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[11]</small><div class=\"note-est\">作者指出仍需有對照組的前瞻研究；證據只能說「不支持苦難一定帶來成長」，不能說「苦難不會帶來成長」。</div></li><li value=\"13\">170 名癌症存活者的隨機試驗中，以意義為中心的團體心理治療比一般照護更能提升個人意義感（d=0.81；三組試驗中的事後分析，對照組為一般照護，屬探索性結果）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[12]</small><div class=\"note-est\">特定族群的專業團體治療；請諮詢醫師。d=0.81 為事後分析（post-hoc）、對照一般照護、三組試驗（另有支持性團體），屬探索性結果，仍需更多研究確認；意義中心團體治療（Breitbart 一系）與弗蘭克的意義治療（logotherapy）是不同做法，不可混稱。</div></li><li value=\"14\">護理人員實施的意義治療介入在統合分析中改善意義感與憂鬱，但合併分析的是非隨機試驗。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[13]</small><div class=\"note-est\">初步研究：15 項非隨機試驗、多來自韓國、小樣本效果偏大。</div></li><li value=\"15\">弗蘭克年表（官方研究機構傳記）：1942 年 9 月與家人被送往特雷辛，1944 年轉往奧許維茲，再到達豪附屬的考弗靈與蒂克海姆營區，1945 年 4 月 27 日獲釋。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[14] [15]</small><div class=\"note-est\">史學界對他在奧許維茲停留的時間與登錄情況有不同看法。</div></li><li value=\"19\">一項預印本（同為美國 50 歲以上世代的資料）發現：把目前健康納入更完整的指標、或拉長追蹤年數後，目的感與死亡風險的關聯明顯減弱甚至消失；作者解讀為部分關聯來自「健康變差導致目的感降低」的反向因果。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[16]</small><div class=\"note-est\">預印本（medRxiv），未經同儕審查，初步研究；本集只用它說明為何目的感與死亡風險只能說相關。樣本（n=6,828）與 Alimujiang 2019（n=6,985）不同，只是同一個美國世代調查（HRS）的資料，不可說「同批資料」。</div></li><li value=\"22\">弗蘭克年表補充（官方研究機構傳記）：戰後他回到維也納，1946 年出版他在九天內口述完成的集中營心理觀察（英譯即《活出意義來》的原書）；他的母親與妻子、兄弟都沒有活到戰後。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[17]</small><div class=\"note-est\">「九天」為傳記網站記載的說法；同 第 15 條，史學界對部分細節有不同看法，本集只依官方傳記呈現，不評斷。</div></li><li value=\"23\">一項自陳式橫斷問卷研究（主調查 n=397，美國成人）發現，「快樂」與「覺得人生有意義」有重疊但不同：需求被滿足較預測快樂，與意義關係不大；意義則與整合過去、現在與未來、付出（給予者）有關，也與較高的擔憂與壓力同時出現。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[18]</small><div class=\"note-est\">自陳式橫斷問卷（n=397，非大型研究），只能說相關、不能說因果；快樂與意義不是二選一。n=397 為 ★腳本審查 r1 領域專家引自原文，OpenAlex 摘要未載樣本數，待 compute 階段對原文再核。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"16\">四個線上實驗（N=3,562）：與生成式 AI 協作提升當下任務表現，但回到獨立工作後內在動機下降、無聊感增加，表現提升也未延續（量的是內在動機與無聊感，不是意義感）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[19]</small><div class=\"note-est\">短期線上任務；量內在動機與無聊感，沒有量工作意義感，旁白與畫面不可說成「意義下降」。</div></li><li value=\"17\">國際勞工組織 2025 年指數：全球約四分之一勞工的職業有某種程度的生成式 AI 暴露，最可能的影響是工作內容轉型。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[20]</small><div class=\"note-est\">暴露不等於失業。</div></li><li value=\"18\">30 位專家與親身經驗者的共識研究認為：當使用者向 AI 聊天機器人透露自殺風險時，各風險層級都適合鼓勵對方聯繫親友與專業人員。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[21]</small><div class=\"note-est\">共識意見，非成效驗證。需要協助可撥 1925 安心專線。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 21 筆</summary><ol><li value=\"1\">Frankl, V. E.（n.d.）。《活出意義來：從集中營說到存在主義》（中譯本，趙可式、沈錦惠譯）。</li><li value=\"2\">Martela, F., &amp; Steger, M. F. (2016). The three meanings of meaning in life: Distinguishing coherence, purpose, and significance. <i>The Journal of Positive Psychology</i>, <i>11</i>(5), 531–545. <a href=\"https://doi.org/10.1080/17439760.2015.1137623\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1080/17439760.2015.1137623</a></li><li value=\"3\">Galatzer-Levy, I. R., Huang, S. H., &amp; Bonanno, G. A. (2018). Trajectories of resilience and dysfunction following potential trauma: A review and statistical evaluation. <i>Clinical Psychology Review</i>, <i>63</i>, 41–55. <a href=\"https://doi.org/10.1016/j.cpr.2018.05.008\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.cpr.2018.05.008</a></li><li value=\"4\">World Health Organization（Preventing suicide: a resource for media professionals, 2023 update）. (n.d.). . <a href=\"https://www.who.int/publications/i/item/9789240076846\" target=\"_blank\" rel=\"noopener\">https://www.who.int/publications/i/item/9789240076846</a>（擷取日 2026-12-16）</li><li value=\"5\">中華民國衛生福利部. (n.d.). . <a href=\"https://mohw.gov.tw/cp-16-50587-1.html\" target=\"_blank\" rel=\"noopener\">https://mohw.gov.tw/cp-16-50587-1.html</a>（擷取日 2026-12-16）</li><li value=\"6\">內政部消防署. (n.d.). . <a href=\"https://www.nfa.gov.tw/\" target=\"_blank\" rel=\"noopener\">https://www.nfa.gov.tw/</a>（擷取日 2026-12-16）</li><li value=\"7\">Cohen, R., Bavishi, C., &amp; Rozanski, A. (2016). Purpose in Life and Its Relationship to All-Cause Mortality and Cardiovascular Events. <i>Psychosomatic Medicine</i>, <i>78</i>(2), 122–133. <a href=\"https://doi.org/10.1097/psy.0000000000000274\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1097/psy.0000000000000274</a></li><li value=\"8\">Alimujiang, A., Wiensch, A., Boss, J., Fleischer, N. L., Mondul, A. M., McLean, K., Mukherjee, B., &amp; Pearce, C. L. (2019). Association Between Life Purpose and Mortality Among US Adults Older Than 50 Years. <i>JAMA Network Open</i>, <i>2</i>(5), e194270. <a href=\"https://doi.org/10.1001/jamanetworkopen.2019.4270\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jamanetworkopen.2019.4270</a></li><li value=\"9\">Frazier, P., Tennen, H., Gavian, M., Park, C., Tomich, P., &amp; Tashiro, T. (2009). Does Self-Reported Posttraumatic Growth Reflect Genuine Positive Change?. <i>Psychological Science</i>, <i>20</i>(7), 912–919. <a href=\"https://doi.org/10.1111/j.1467-9280.2009.02381.x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/j.1467-9280.2009.02381.x</a></li><li value=\"10\">Young, D. C. (2004). Holidays, Birthdays, and Postponement of Cancer Death. <i>JAMA</i>, <i>292</i>(24), 3012. <a href=\"https://doi.org/10.1001/jama.292.24.3012\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jama.292.24.3012</a></li><li value=\"11\">Mangelsdorf, J., Eid, M., &amp; Luhmann, M. (2019). Does growth require suffering? A systematic review and meta-analysis on genuine posttraumatic and postecstatic growth. <i>Psychological Bulletin</i>, <i>145</i>(3), 302–338. <a href=\"https://doi.org/10.1037/bul0000173\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/bul0000173</a></li><li value=\"12\">van der Spek, N., Vos, J., van Uden-Kraan, C. F., Breitbart, W., Cuijpers, P., Holtmaat, K., Witte, B. I., Tollenaar, R. A. E. M., &amp; Verdonck-de Leeuw, I. M. (2017). Efficacy of meaning-centered group psychotherapy for cancer survivors: a randomized controlled trial. <i>Psychological Medicine</i>, <i>47</i>(11), 1990–2001. <a href=\"https://doi.org/10.1017/s0033291717000447\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1017/s0033291717000447</a></li><li value=\"13\">Hong, K., &amp; Kang, M. (2026). The Effectiveness of Nurse‐Delivered Logotherapy‐Based Interventions: A Systematic Review and Meta‐Analysis. <i>Journal of Psychiatric and Mental Health Nursing</i>, <i>33</i>(3), 528–544. <a href=\"https://doi.org/10.1111/jpm.70125\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/jpm.70125</a></li><li value=\"14\">Viktor Frankl 傳記網站 viktorfrankl.org. (n.d.). . <a href=\"https://viktorfrankl.org/biography.html\" target=\"_blank\" rel=\"noopener\">https://viktorfrankl.org/biography.html</a>（擷取日 2026-12-15）</li><li value=\"15\">United States Holocaust Memorial Museum. (n.d.). . <a href=\"https://encyclopedia.ushmm.org/content/en/article/theresienstadt\" target=\"_blank\" rel=\"noopener\">https://encyclopedia.ushmm.org/content/en/article/theresienstadt</a>（擷取日 2026-12-15）</li><li value=\"16\">Sias, R., &amp; Turtle, H. J. (2022). Why does purpose in life predict mortality in older adults?. openRxiv. <a href=\"https://doi.org/10.1101/2022.03.13.22272312\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1101/2022.03.13.22272312</a></li><li value=\"17\">Viktor Frankl 傳記網站 viktorfrankl.org. (n.d.). . <a href=\"https://www.viktorfrankl.org/biography.html\" target=\"_blank\" rel=\"noopener\">https://www.viktorfrankl.org/biography.html</a>（擷取日 2026-12-16）</li><li value=\"18\">Baumeister, R. F., Vohs, K. D., Aaker, J. L., &amp; Garbinsky, E. N. (2013). Some key differences between a happy life and a meaningful life. <i>The Journal of Positive Psychology</i>, <i>8</i>(6), 505–516. <a href=\"https://doi.org/10.1080/17439760.2013.830764\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1080/17439760.2013.830764</a></li><li value=\"19\">Wu, S., Liu, Y., Ruan, M., Chen, S., &amp; Xie, X.-Y. (2025). Human-generative AI collaboration enhances task performance but undermines human’s intrinsic motivation. <i>Scientific Reports</i>, <i>15</i>(1), 15105. <a href=\"https://doi.org/10.1038/s41598-025-98385-2\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1038/s41598-025-98385-2</a></li><li value=\"20\">Gmyrek, P., Berg, J., Kamiński, K., Konopczyński, F., Ładna, A., Nafradi, B., Rosłaniec, K., Troszyński, M., &amp; International Labour Organization. Research Department (2025). Generative AI and jobs. ILO. <a href=\"https://doi.org/10.54394/hetp0387\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.54394/hetp0387</a></li><li value=\"21\">Khazanov, G., Franz, P. J., Stade, E. C., Kelly, D., Poerio, M. J., Maitlin, C., Emery, K., Low, D. M., Adams, L. B., Creed, T. A., Green, K. L., Nazem, S., Weinstock, L. M., Hughes, C. D., Rizvi, S. L., Buerger, W. M., Sisti, D., McGuire, A. L., Marsh, A., … Wiltsey Stirman, S. (2026). Artificial Intelligence Chatbot Responses to Suicide Risk Disclosure. <i>JAMA Network Open</i>, <i>9</i>(12), e2648346. <a href=\"https://doi.org/10.1001/jamanetworkopen.2026.48346\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jamanetworkopen.2026.48346</a></li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "心理學把「人生有意義」分成哪三面向？",
    "o": [
     "快樂、財富、名聲",
     "理解、目的、重要性",
     "工作、休閒、睡眠",
     "過去、現在、未來"
    ],
    "a": 1,
    "w": "這是概念分類，仍有其他分法。"
   },
   {
    "q": "弗蘭克認為可以發現意義的途徑，不包括下列哪一項？",
    "o": [
     "創造與工作",
     "體驗與愛",
     "面對無法改變的苦難時所持的態度",
     "刻意讓自己受苦"
    ],
    "a": 3,
    "w": "苦難不是意義的必要條件，能避免的應避免。"
   },
   {
    "q": "與生成式 AI 協作的線上實驗看到什麼？",
    "o": [
     "當下表現提升，回到獨立工作後內在動機下降",
     "獨立工作表現長期提升",
     "無聊感減少",
     "沒有任何差異"
    ],
    "a": 0,
    "w": "屬短期線上任務。"
   },
   {
    "q": "有人向 AI 聊天機器人透露自殺風險時，專家共識建議什麼？",
    "o": [
     "只有高風險才需要找人",
     "各風險層級都適合鼓勵聯繫親友與專業人員",
     "讓對方獨自冷靜",
     "由聊天機器人全程處理"
    ],
    "a": 1,
    "w": "這是共識意見，不是成效驗證。需要協助可撥 1925 安心專線。"
   }
  ],
  "next": "下一集：蘇東坡：被貶也活得精彩。一個一路被貶的人，怎麼過日子？"
 },
 {
  "no": 12,
  "id": "u12",
  "phase": 3,
  "tier": "Tier 3｜逆境中的生活",
  "title": "蘇東坡：被貶也活得精彩",
  "hook": "計畫被打亂、位置被拿走之後，你還能把日子過出什麼？",
  "tags": "蘇東坡、烏臺詩案、黃州、情緒適應、品味當下、書寫、AI 創作",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "兩條線：仕途與心境"
   },
   {
    "t": 112,
    "title": "少年成名，說話太直"
   },
   {
    "t": 225,
    "title": "在地方做事：任所與年份"
   },
   {
    "t": 337,
    "title": "烏臺詩案與黃州重生"
   },
   {
    "t": 450,
    "title": "品味、書寫與正向情緒"
   },
   {
    "t": 562,
    "title": "惠州、儋州：適應有限度"
   },
   {
    "t": 675,
    "title": "AI 時代：詩、同質化與史料"
   },
   {
    "t": 787,
    "title": "思考實驗室：北歸常州，與你的兩條線"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "壞事帶來的難過，通常比我們預期的更久還是更短？",
    "a": "研究看到人常高估負面情緒持續多久，但這不代表重大失落很快就會過去。"
   },
   {
    "q": "把重要的經驗和感受寫下來有用嗎？",
    "a": "統合分析顯示有益，但平均效果很小，不能取代治療。"
   },
   {
    "q": "非專家讀者分得出 AI 詩和名詩人的詩嗎？",
    "a": "一項英詩實驗中，正確率低於隨機；不能直接套用中文古典詩詞。"
   }
  ],
  "terms": [
   {
    "zh": "烏臺詩案",
    "en": "Crow Terrace Poetry Trial",
    "m": "",
    "d": "蘇軾因詩文獲罪、其後被貶黃州的案件。"
   },
   {
    "zh": "貶謫",
    "en": "banishment from office",
    "m": "",
    "d": "官員被降職並派往邊遠地區。"
   },
   {
    "zh": "擴展與建構理論",
    "en": "broaden-and-build theory",
    "m": "",
    "d": "正向情緒暫時拓寬思考與行動選項，長期累積資源；實證支持仍屬初步。"
   },
   {
    "zh": "情緒預測偏誤",
    "en": "affective forecasting error",
    "m": "",
    "d": "預估自己未來情緒的強度或持續時間時出現偏差。"
   },
   {
    "zh": "品味當下",
    "en": "savoring",
    "m": "",
    "d": "有意識地注意並延長正向經驗。"
   },
   {
    "zh": "中國歷代人物傳記資料庫",
    "en": "CBDB",
    "m": "",
    "d": "把大量傳記史料結構化的資料庫，可做空間與社會網絡分析。"
   }
  ],
  "practice": {
   "intro": "用帳本中的年份與研究數字算一算。",
   "items": [
    {
     "q": "蘇軾 1080 年到黃州，1101 年卒於常州，相隔幾年？",
     "a": 21,
     "tol": 0.5,
     "hint": "1101 − 1080"
    },
    {
     "q": "蘇軾 1094 年到惠州，1097 年起在昌化軍（儋州），兩者相隔幾年？",
     "a": 3,
     "tol": 0.5,
     "hint": "1097 − 1094"
    },
    {
     "q": "研究中的門檻是每週接觸自然 120 分鐘。假設平均分到 7 天，每天約幾分鐘？（四捨五入到整數）",
     "a": 17,
     "tol": 1,
     "hint": "120 ÷ 7；研究看的是每週總量，而且只是相關"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "豁達是一種練習，不是不難過。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>林語堂明顯偏愛蘇東坡，對王安石評價極負面；史學界對新法評價不一，本集不沿用政治標籤（第 1、2 條）。</li><li>「逆境中仍能享受當下」是對人格的詮釋；詩文中也有憂苦，不能寫成永遠樂觀（第 5 條）。</li><li>各類人生事件的恢復速度差異很大，「人人都會回到原點」並不成立（第 6、11 條）。</li><li>接觸自然的研究是橫斷、自陳的初步研究，只能說相關（第 14 條）。</li><li>故宮〈黃州寒食詩〉的繫年是館方說明，卷上沒有紀年款（第 9 條）。</li><li>CBDB 生年記 1036 是農曆紀年，西曆是 1037 年初；自動擷取的資料仍需人工考訂（第 8、18 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集談挫折與情緒調適，屬一般知識整理，不構成個人心理建議；如有持續困擾請諮詢醫師或心理師。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（林語堂）：蘇東坡天性率真、遇事不吐不快，這份真誠讓人喜愛，也屢次讓他在政壇惹禍。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕傳記作者明顯偏愛傳主。</div></li><li value=\"2\">作者認為（林語堂）：蘇東坡反對王安石新法的強制做法，主張寬簡與廣開言路。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕林語堂對王安石評價極負面，史學界對新法評價不一，不沿用其政治標籤。</div></li><li value=\"3\">作者認為（林語堂）：黃州時期的躬耕、研佛道與寫作，是蘇東坡從挫敗中重新站起的轉折。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕出處段落為推定，引用前應核對原書。</div></li><li value=\"4\">作者認為（林語堂）：比起朝廷鬥爭，蘇東坡在地方任上更能施展，如徐州抗洪、杭州治西湖與設病坊。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">書中工程數字未另行查證，本站不引用。</div></li><li value=\"5\">作者認為（林語堂）：蘇東坡融合儒家的擔當、道家的簡樸與佛家的觀照，在逆境中仍能享受當下。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕是對人格的詮釋；詩文中也有憂苦，不宜描寫成永遠樂觀。證據 D：只能說「作者認為」，不可用來推論「豁達是可以練習的選擇」（r1 B4：s08_04a 已改為「作者認為這是豁達；能不能靠練習做到，我們沒有證據」）。</div></li><li value=\"25\">作者認為（林語堂）：廣為流傳的「蘇小妹嫁秦觀」故事，在蘇氏兄弟的書信與當時筆記中查不到蹤跡，是無稽之談；另外他推測蘇東坡終身暗戀堂妹一事，作者自己也承認缺乏當時的佐證。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕只轉述 NotebookLM 筆記（核心爭議第 1、2 點），未逐頁核對原書；暗戀堂妹說有爭議，本片不講，只講蘇小妹傳說被作者自己否定。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"6\">人常高估負面事件帶來的情緒會持續多久，部分原因是沒料到自己有一套心理調適機制。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[2]</small><div class=\"note-est\">不代表重大失落很快就會過去。</div></li><li value=\"7\">擴展—建構理論認為，正向情緒會暫時拓寬人的思考與行動選項，長期累積成身心與人際資源。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[3]</small><div class=\"note-est\">理論性論文，作者自陳實證支持仍屬初步。已知方法爭議（Brown et al. 2013）針對 Fredrickson &amp; Losada 2005 的正向比例臨界值，不是 2001 擴展—建構理論；本集未查證該爭議，講稿不提「方法受質疑」（r1 B6）。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"8\">蘇軾的主要任所與貶所（CBDB）：杭州通判 1071、密州 1074、徐州 1077、湖州 1079、黃州 1080、登州 1085、杭州 1089、定州 1093、惠州 1094、昌化軍（儋州）1097 年起，1101 年卒於常州。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[4] [5]</small><div class=\"note-est\">CBDB 生年記 1036（農曆景祐三年十二月，西曆為 1037 年初）。潁州 1091 年依墓誌銘與書中記載。〔2026-12-16 planner 重讀 CBDB JSON：任所紀錄實有揚州 1092–1093，上一輪抽查說「無揚州」有誤；起訖年份見 第 19 條。〕</div></li><li value=\"9\">國立故宮博物院典藏〈黃州寒食詩〉卷，數位典藏說明記此卷寫於元豐五年（1082 年），抒發因烏臺詩案被貶黃州後的心情。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[6]</small><div class=\"note-est\">卷上無紀年款，繫年為館方說明；詩中自述「已過三寒食」，與 1080 年到黃州推算相合（1082＝第三個寒食，不稱「第二年」）。</div></li><li value=\"10\">蘇轍所撰墓誌銘記載：蘇軾自海南北歸，建中靖國元年（1101 年）六月請老致仕，秋七月被病，卒於毘陵（今常州）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5] [4]</small><div class=\"note-est\">亡兄墓誌，屬第一手但有親屬立場；七月為農曆。</div></li><li value=\"11\">統合 188 篇文獻的縱貫資料顯示，各類人生事件對幸福感的影響與恢復速度差異很大，對生活滿意度的影響常比對日常情緒的影響更強。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[7]</small><div class=\"note-est\">未包含貶謫這類事件；「人人都會回到原點」並不成立。結論是事件對生活滿意度的影響常強於對日常情緒，不可當作「處境決定心境」的支持；s01_10 只用來說明兩者不同、說法一只部分成立（r1 B5）。</div></li><li value=\"12\">146 個隨機研究的統合分析：書寫個人重要經驗與感受有益，但平均效果很小（r=0.075）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[8]</small><div class=\"note-est\">不能取代治療。用途：只支持「書寫的平均效果很小」（r=0.075）；不可與 第 13 條 合併成「練習只有小效果」（r1 B4）。</div></li><li value=\"13\">「品味當下」（savoring）介入在 20 個隨機對照試驗（4,805 人）的統合分析中，整體有中等效果（g=0.51）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[9]</small><div class=\"note-est\">對照類型與結果指標異質；主動對照下效果可能較小。用途：只支持「品味當下整體效果中等」（g=0.51）；書寫的小效果另見 第 12 條，兩者分開講（r1 B4）。</div></li><li value=\"14\">英國近兩萬人調查：每週接觸自然至少 120 分鐘者，較常回報健康良好與幸福感高，約 200–300 分鐘後不再增加。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[10]</small><div class=\"note-est\">初步研究（橫斷、自陳，屬相關）。</div></li><li value=\"15\">哈佛與復旦的 CHGIS 地名資料庫提供歷代政區坐標，例如宋代黃州約在東經 114.87、北緯 30.45。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[11]</small><div class=\"note-est\">坐標為治所點位的歷史考訂。</div></li><li value=\"19\">CBDB 蘇軾任所紀錄的起訖年份（年份相減僅為粗估）：鳳翔府簽書判官 1061–1065、杭州 1071–1074、密州 1074–1076、徐州 1077–1079、湖州 1079、黃州團練副使 1080–1084、汝州團練副使 1084–1085、登州 1085–1086、杭州 1089–1091、潁州 1091–1092、揚州 1092–1093、定州 1093–1094、惠州 1094–1097、昌化 1097–1100。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[12]</small><div class=\"note-est\">CBDB 為資料庫整理，年份是任命或到任年份的紀錄，不等於實際在任月數；汴京（開封）任官 1065–1066、1069、1086–1087 只記起年；1094 年另有英州（知州，未到任）紀錄。</div></li><li value=\"20\">蘇轍所撰墓誌銘記載：蘇軾改知湖州後，言事者摘其謝表語句指為謗訕，朝廷遣官逮赴御史獄；入獄審訊多時，神宗終究憐惜，結果是以黃州團練副使安置；到黃州後他築室於東坡，自號東坡居士。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">亡兄墓誌，第一手但有親屬立場；本片只講政治風險與結果，不描述獄中細節。</div></li><li value=\"21\">蘇轍所撰墓誌銘記載：紹聖元年（1094 年）蘇軾先被派知英州，尚未到任又被改為寧遠軍節度副使、惠州安置；紹聖四年再以瓊州別駕安置昌化。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">亡兄墓誌，有親屬立場；墓誌稱其在惠州「胸中泊然無所蔕芥」，是兄弟對傳主的描述，不是蘇軾自己的心情紀錄。</div></li><li value=\"22\">蘇轍所撰墓誌銘記載：神宗下手札改派蘇軾到汝州，他未到任就上書自陳有田在常州，希望能居常州；墓誌稱他「自汝移常」。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">亡兄墓誌，有親屬立場；CBDB 另記汝州團練副使 1084–1085（見 第 19 條），路線圖不可畫成在汝州久居。</div></li><li value=\"23\">蘇轍所撰墓誌銘記載蘇軾在地方任上的作為：徐州防水患而築城、杭州疏浚茅山鹽橋二河與西湖、並設病坊收治病人。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">亡兄墓誌，有親屬立場，且稱讚居多；本片不引工程與金額數字，數字也不拿來換算成現代單位。</div></li><li value=\"24\">蘇轍所撰墓誌銘記載：嘉祐二年（1057 年）歐陽修主持禮部考試，讀到蘇軾的論文大為驚喜，本想列為第一，懷疑是自己學生曾鞏所作，改列第二。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">亡兄墓誌，有親屬立場；書中名次數字（b27 筆記）未逐頁核對，本片不用。</div></li><li value=\"26\">蘇轍所撰墓誌銘記載：蘇軾臨終前，把兒子們叫到身邊交代後事，要他們「慎無哭泣」，隨即安然離世，時為建中靖國元年七月（農曆）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">亡兄墓誌，有親屬立場；只轉述「不要哭泣」的交代，不解讀為「不難過」。</div></li><li value=\"27\">蘇轍所撰墓誌銘記載：蘇軾通過制科考試後，被派為簽書鳳翔府判官；長官以為他是文人，不拿吏事要求他，他仍盡心做好職務，老吏也敬服。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">亡兄墓誌，有親屬立場，稱讚居多。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"16\">兩個實驗中，非專家讀者分辨 AI 詩與名詩人作品的正確率低於隨機（46.6%），並常給 AI 詩較高評價。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[13]</small><div class=\"note-est\">英詩、非專家讀者，不能直接套用中文古典詩詞。</div></li><li value=\"17\">短篇故事寫作實驗：取得 AI 點子的作品被評為較有創意、寫得較好，但彼此更相似，整體多樣性下降。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[14]</small><div class=\"note-est\">單一寫作任務與特定模型。</div></li><li value=\"18\">中國歷代人物傳記資料庫（CBDB）把大量傳記史料結構化，可做空間與社會網絡分析，是用數位方法重看蘇軾生平的基礎。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[15] [4]</small><div class=\"note-est\">資料庫本身不等於 AI；自動擷取資料仍需人工考訂。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 15 筆</summary><ol><li value=\"1\">林語堂（2012）。《蘇東坡傳》（中譯本）。湖南文藝出版社。</li><li value=\"2\">Gilbert, D. T., Pinel, E. C., Wilson, T. D., Blumberg, S. J., &amp; Wheatley, T. P. (1998). Immune neglect: A source of durability bias in affective forecasting. <i>Journal of Personality and Social Psychology</i>, <i>75</i>(3), 617–638. <a href=\"https://doi.org/10.1037/0022-3514.75.3.617\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0022-3514.75.3.617</a></li><li value=\"3\">Fredrickson, B. L. (2001). The role of positive emotions in positive psychology: The broaden-and-build theory of positive emotions. <i>American Psychologist</i>, <i>56</i>(3), 218–226. <a href=\"https://doi.org/10.1037/0003-066x.56.3.218\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0003-066x.56.3.218</a></li><li value=\"4\">Harvard University, China Biographical Database (CBDB). (n.d.). CBDB 蘇軾（ID 3767）. <a href=\"https://cbdb.fas.harvard.edu/cbdbapi/person.php?id=0003767\" target=\"_blank\" rel=\"noopener\">https://cbdb.fas.harvard.edu/cbdbapi/person.php?id=0003767</a>（擷取日 2026-12-15）</li><li value=\"5\">維基文庫（蘇轍原文轉錄）. (n.d.). 亡兄子瞻端明墓誌銘. <a href=\"https://zh.wikisource.org/wiki/亡兄子瞻端明墓誌銘\" target=\"_blank\" rel=\"noopener\">https://zh.wikisource.org/wiki/亡兄子瞻端明墓誌銘</a>（擷取日 2026-12-15）</li><li value=\"6\">數位典藏與數位學習聯合目錄／國立故宮博物院. (n.d.). . <a href=\"https://catalog.digitalarchives.tw/item/00/21/96/50.html\" target=\"_blank\" rel=\"noopener\">https://catalog.digitalarchives.tw/item/00/21/96/50.html</a>（擷取日 2026-12-15）</li><li value=\"7\">Luhmann, M., Hofmann, W., Eid, M., &amp; Lucas, R. E. (2012). Subjective well-being and adaptation to life events: A meta-analysis. <i>Journal of Personality and Social Psychology</i>, <i>102</i>(3), 592–615. <a href=\"https://doi.org/10.1037/a0025948\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/a0025948</a></li><li value=\"8\">Frattaroli, J. (2006). Experimental disclosure and its moderators: A meta-analysis. <i>Psychological Bulletin</i>, <i>132</i>(6), 823–865. <a href=\"https://doi.org/10.1037/0033-2909.132.6.823\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0033-2909.132.6.823</a></li><li value=\"9\">Chen, P., Tung, H., Wu, Y., &amp; Sie, J. (2026). Effectiveness of savoring interventions: A systematic review and meta‐analysis of randomized controlled trials. <i>Applied Psychology: Health and Well-Being</i>, <i>18</i>(2), e70134. <a href=\"https://doi.org/10.1111/aphw.70134\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1111/aphw.70134</a></li><li value=\"10\">White, M. P., Alcock, I., Grellier, J., Wheeler, B. W., Hartig, T., Warber, S. L., Bone, A., Depledge, M. H., &amp; Fleming, L. E. (2019). Spending at least 120 minutes a week in nature is associated with good health and wellbeing. <i>Scientific Reports</i>, <i>9</i>(1), 7730. <a href=\"https://doi.org/10.1038/s41598-019-44097-3\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1038/s41598-019-44097-3</a></li><li value=\"11\">CHGIS, Harvard University &amp; Fudan University. (n.d.). CHGIS TGAZ 黃州. <a href=\"https://chgis.hudci.org/tgaz/placename/hvd_34389\" target=\"_blank\" rel=\"noopener\">https://chgis.hudci.org/tgaz/placename/hvd_34389</a>（擷取日 2026-12-15）</li><li value=\"12\">Harvard University, China Biographical Database (CBDB). (n.d.). CBDB 蘇軾（ID 3767）任所紀錄（JSON）. <a href=\"https://cbdb.fas.harvard.edu/cbdbapi/person.php?id=0003767&amp;o=json\" target=\"_blank\" rel=\"noopener\">https://cbdb.fas.harvard.edu/cbdbapi/person.php?id=0003767&amp;o=json</a>（擷取日 2026-12-16）</li><li value=\"13\">Porter, B., &amp; Machery, E. (2024). AI-generated poetry is indistinguishable from human-written poetry and is rated more favorably. <i>Scientific Reports</i>, <i>14</i>(1), 26133. <a href=\"https://doi.org/10.1038/s41598-024-76900-1\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1038/s41598-024-76900-1</a></li><li value=\"14\">Doshi, A. R., &amp; Hauser, O. P. (2024). Generative AI enhances individual creativity but reduces the collective diversity of novel content. <i>Science Advances</i>, <i>10</i>(28), eadn5290. <a href=\"https://doi.org/10.1126/sciadv.adn5290\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1126/sciadv.adn5290</a></li><li value=\"15\">Tsui, L. H., &amp; Wang, H. (2020). Harvesting Big Biographical Data for Chinese History: The China Biographical Database (CBDB). <i>Journal of Chinese History</i>, <i>4</i>(2), 505–511. <a href=\"https://doi.org/10.1017/jch.2020.21\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1017/jch.2020.21</a></li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "蘇軾因哪一事件被貶黃州？",
    "o": [
     "烏臺詩案",
     "徐州抗洪",
     "治理西湖",
     "北歸常州"
    ],
    "a": 0,
    "w": "故宮數位典藏說明〈黃州寒食詩〉抒發的就是烏臺詩案後被貶黃州的心情。"
   },
   {
    "q": "關於書寫個人重要經驗與感受，統合分析的結果是？",
    "o": [
     "效果非常大",
     "有益但平均效果很小",
     "一定有害",
     "可以取代治療"
    ],
    "a": 1,
    "w": "146 個隨機研究的平均效果量 r 為 0.075。"
   },
   {
    "q": "取得 AI 點子的短篇故事寫作實驗看到什麼？",
    "o": [
     "作品評價較好，但彼此更相似",
     "作品整體更多樣",
     "評價全部下降",
     "沒有任何影響"
    ],
    "a": 0,
    "w": "屬單一寫作任務與特定模型。"
   },
   {
    "q": "根據蘇轍所撰墓誌銘，蘇軾自海南北歸後在哪裡去世？",
    "o": [
     "黃州",
     "惠州",
     "常州",
     "眉州"
    ],
    "a": 2,
    "w": "1101 年六月請老致仕，秋七月卒於毘陵（今常州）；墓誌有親屬立場。"
   }
  ],
  "next": "下一集：好好告別。時間有限時，你最想保住什麼？"
 },
 {
  "no": 13,
  "id": "u13",
  "phase": 4,
  "tier": "Tier 4｜有限的終點",
  "title": "好好告別",
  "hook": "如果時間真的不多了，你希望身邊的人知道你在乎什麼？",
  "tags": "臨終、緩和醫療、預立醫療決定、病人自主權利法、後悔、AI 與醫療",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "盡責與錯過"
   },
   {
    "t": 112,
    "title": "做了與沒做的後悔"
   },
   {
    "t": 225,
    "title": "時間有限時想要什麼"
   },
   {
    "t": 337,
    "title": "記憶怎麼看結局"
   },
   {
    "t": 450,
    "title": "緩和醫療的證據"
   },
   {
    "t": 562,
    "title": "困難的對話"
   },
   {
    "t": 675,
    "title": "在臺灣可以做的事"
   },
   {
    "t": 787,
    "title": "AI 能幫忙，不能代替陪伴"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "併用緩和醫療，代表放棄治療、活得更短嗎？",
    "a": "一項單一癌別的隨機試驗中，早期併用者生活品質較好、存活中位數較長；但整體統合分析未見存活差異。請諮詢醫療團隊。"
   },
   {
    "q": "先做預立照護諮商，生活品質一定會變好嗎？",
    "a": "不一定。一項歐洲叢集隨機試驗中，結構化的諮商並未改善晚期癌症病人的生活品質。"
   },
   {
    "q": "臺灣可以事先決定末期時是否撤除維生醫療嗎？",
    "a": "病人自主權利法讓有完全行為能力者經預立醫療照護諮商後簽立預立醫療決定，在法定臨床條件下依其決定執行。"
   }
  ],
  "terms": [
   {
    "zh": "緩和醫療",
    "en": "palliative care",
    "m": "",
    "d": "以減輕症狀、改善生活品質為重點的照護，可與疾病治療併行。"
   },
   {
    "zh": "預立照護諮商",
    "en": "advance care planning",
    "m": "",
    "d": "事先討論自己的價值與醫療意願。"
   },
   {
    "zh": "預立醫療決定",
    "en": "advance decision",
    "m": "",
    "d": "依臺灣病人自主權利法簽立的書面決定。"
   },
   {
    "zh": "峰終現象",
    "en": "peak-end effect",
    "m": "",
    "d": "事後回憶主要受最強烈時刻與結束前感受影響，與歷時長短關係小。"
   },
   {
    "zh": "社會情緒選擇理論",
    "en": "socioemotional selectivity theory",
    "m": "",
    "d": "覺得時間有限時，更優先追求情感上有意義的目標。"
   },
   {
    "zh": "存活中位數",
    "en": "median survival",
    "m": "",
    "d": "一半的人存活超過、一半未超過的時間，不是個人預測。"
   }
  ],
  "practice": {
   "intro": "用研究數字練習讀懂差距。這些是群體結果，不能預測個人。",
   "items": [
    {
     "q": "早期緩和醫療試驗的存活中位數是 11.6 與 8.9 個月，相差幾個月？",
     "a": 2.7,
     "tol": 0.05,
     "hint": "11.6 − 8.9；這是單一試驗"
    },
    {
     "q": "同一試驗的憂鬱症狀比例是 16% 對 38%，相差幾個百分點？",
     "a": 22,
     "tol": 0.5,
     "hint": "38 − 16"
    },
    {
     "q": "WHO 頁面（2020 年）估計每年約 5,680 萬人需要緩和照護，只有約 14% 得到。得到照護的約幾萬人？（四捨五入到整數）",
     "a": 795,
     "tol": 1,
     "hint": "5680 萬 × 14%"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "趁還能說的時候，把害怕什麼、希望什麼、願意交換什麼說出來。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>「緩和醫療讓人活更久」只在部分試驗出現，整體統合分析未見差異，證據主軸是生活品質與症狀（第 8、9 條）。</li><li>預立照護諮商不保證改善生活品質，也有受試者覺得對話令人不安（第 10 條）。</li><li>臨終討論與較少侵入性急救相關，但這是觀察性研究（第 11 條）。</li><li>峰終、後悔與社會情緒選擇的研究，不能直接推論臨終的最好結局（第 5、6、7 條）。</li><li>小說人物不是心理學案例，回憶錄也只是單一經驗（第 3、4 條）。</li><li>臺灣臨終照護品質的排名來自專家主觀評分，不是病人實測結果；簽署人數是媒體引述，口徑與時點要分開看（第 14、15 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "內容提醒：本集提到重病、死亡與失落。本集不構成個人醫療或法律建議，醫療決定請諮詢醫療團隊。如果你正在痛苦中，可撥打 1925 安心專線。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Gawande）：面對衰老與重病，照護的目標不只是安全與延長時間，也要讓人保有書寫自己生命故事的自主權。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">書中以個案與訪查論述；〔理性檢查〕自主與安全的界線仍有爭議。</div></li><li value=\"2\">作者認為（Gawande）：可先問清楚四件事：對病況的理解、害怕什麼、希望什麼、願意與不願意用什麼交換，再一起做醫療決定。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕這是溝通框架，不是醫療建議；相關試驗結果不一，見 第 10 條。請諮詢醫療團隊。</div></li><li value=\"3\">作者認為（Kalanithi）：剩餘時間未知時，重要的事物需要一次次重新衡量，在有限中仍可以好好活著。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">個人回憶錄，單一經驗，不可推論到所有病人。</div></li><li value=\"4\">作者認為（石黑一雄，透過小說呈現）：把盡責當作全部的自我，可能讓人錯過親情與愛，晚年回望時仍可以選擇珍惜餘下的時光。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[3]</small><div class=\"note-est\">虛構小說，敘事者不可靠，不是心理學證據。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"5\">對大腸鏡與碎石術病人的研究發現，事後回憶的整體疼痛與最痛時刻、結束前的疼痛高度相關，與歷時長短關係很小（峰終現象）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[4]</small><div class=\"note-est\">研究對象是短時間醫療處置，延伸到整段人生或臨終經驗屬推論。</div></li><li value=\"6\">社會情緒選擇理論認為，當人覺得時間有限時，會更優先追求情感上有意義的目標，而不只是累積知識；年輕人在時間受限的情境下也會改變。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">理論性回顧，整合多項實驗與調查。</div></li><li value=\"7\">心理學回顧指出，短期內人較常為做過的事後悔，長期則較常為沒做的事後悔。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[6]</small><div class=\"note-est\">回顧性論文；後續對這個時間型態有辯論，不代表每個人都如此。</div></li><li value=\"21\">一篇統合分析（174 個效果量）大致支持峰終現象：事後整體評價與最強烈片刻、結束時的感受相關，但這個效果與整段經驗的平均相當，歷時長短幾乎沒有影響。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[7]</small><div class=\"note-est\">實驗多為短時間、可評分的經驗；延伸到臨終屬推論。原文有 2024 年 corrigendum（doi 10.1016/j.obhdp.2023.104278，內容未取得），故講稿只用定性說法、不引用 r 值（planner 新增，作為峰終現象的限制；WARN 人工解除理由見 method_brief）。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"8\">一項隨機試驗（151 位新診斷轉移性非小細胞肺癌病人）發現，早期併用緩和醫療者生活品質較好、憂鬱症狀較少（16% 對 38%），存活中位數 11.6 對 8.9 個月。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[8]</small><div class=\"note-est\">單一中心、單一癌別；存活延長未在整體統合分析中重現（見 第 9 條）。請諮詢醫師。</div></li><li value=\"9\">統合分析顯示緩和醫療與較好的生活品質及症狀負擔相關，但 43 項試驗的整體分析未見存活差異；早期緩和醫療的 Cochrane 回顧認為效果小、證據確定性低到非常低。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[9] [10]</small><div class=\"note-est\">限低偏倚風險試驗時，效果減弱，症狀負擔不再顯著。</div></li><li value=\"10\">歐洲 6 國 23 家醫院的叢集隨機試驗中，結構化的預立照護諮商並未改善晚期癌症病人的生活品質，但專科緩和醫療使用較多（37% 對 27%）。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[11]</small><div class=\"note-est\">僅限肺癌與大腸直腸癌；兩組招募率不同；16% 病人覺得對話令人不安；部分作者為介入方案開發者。</div></li><li value=\"11\">一項 332 位晚期癌症病人的前瞻世代研究中，臨終討論與較少的侵入性急救、較早進入安寧相關，且未見憂鬱增加；侵入性照護則與病人生活品質較差、喪親照顧者憂鬱風險較高相關。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[12]</small><div class=\"note-est\">觀察性研究，只能說相關。</div></li><li value=\"12\">WHO 估計每年約 5,680 萬人需要緩和照護，目前只有約 14% 得到。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[13]</small><div class=\"note-est\">頁面日期 2020-08-05，屬舊年度估計。</div></li><li value=\"13\">臺灣《病人自主權利法》讓有完全行為能力者經預立醫療照護諮商後簽立預立醫療決定，在末期、不可逆昏迷、永久植物人、極重度失智或中央主管機關公告等臨床條件下，可依其決定不施行或撤除維持生命治療；該法 2019 年 1 月 6 日施行。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[14] [15]</small><div class=\"note-est\">簽立資格與程序依法規最新條文與施行細則；請向醫療機構諮詢。</div></li><li value=\"14\">據媒體引述衛福部統計，截至 2026 年 11 月 18 日全臺超過 17 萬人簽署預立醫療決定；另一則媒體引述衛福部：預立醫療註記，截至 2026 年 9 月約 16.4 萬人次。兩數字統計方式與時間不同，不能直接比較或相減。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[16] [17]</small><div class=\"note-est\">二手媒體報導，尚未取得衛福部原始新聞稿；兩數字統計方式與時點不同，不可混用。2026-12-16 審查：風傳媒（storm.mg/lifestyle/11189523，&gt;17 萬人，截至 2026-11-18）、中央社（cna.com.tw/news/ahel/202610170063.aspx，預立醫療註記 16.4 萬，截至 9 月，原文未寫「健保卡」）；原始公告未找到，上架前使用者核對。</div></li><li value=\"15\">一項 2021 年的專家評估研究以 13 項指標比較 81 個國家地區的臨終照護品質，臺灣列第三（A 級）。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[18]</small><div class=\"note-est\">初步研究：依各國專家主觀評分，不是病人實測結果；資料為 2021 年。</div></li><li value=\"19\">衛福部安心專線 1925：以市話或手機撥打，提供全年無休、24 小時免付費的心理諮詢服務。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[19]</small><div class=\"note-est\">頁面日期 2019-07-01（planner 新增）；講稿只說「安心專線 1925」與可免費諮詢，現行服務細節上架前請至衛福部官網確認。</div></li><li value=\"20\">一篇統合分析（9 項試驗，其中高品質試驗有長期存活資料者 3 項、646 人）發現，門診專科緩和醫療組的一年存活率為 56%，對照組 42%；與 43 項試驗合併的 JAMA 統合分析（第 9 條，未見存活差異）結論不同。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[20]</small><div class=\"note-est\">僅限門診專科緩和醫療與晚期癌症，納入試驗少、異質性高；與 第 9 條 並列才能呈現證據不一致（planner 新增，作為「緩和醫療延壽」的最強版本）。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"16\">美國一項階梯式隨機試驗用機器學習找出 180 天內死亡風險高的癌症病人並提醒醫師，高風險就診的重病對話紀錄率由 3.4% 升至 13.5%（未調整），臨終全身性治療減少，但安寧、住院死亡與加護使用無差異。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[21]</small><div class=\"note-est\">單一醫療體系；介入包含同儕比較等行為推力，效果不能全歸於 AI。</div></li><li value=\"17\">一項橫斷研究抽取 195 則網路論壇提問，評估者在 78.6% 的評比中偏好聊天機器人的回覆而非醫師回覆，且認為更有同理心。 <small title=\"C 級：初步研究或預印本，不能當定論\">〔證據 C〕[22]</small><div class=\"note-est\">初步研究：公開論壇文字、非臨床病人、模型為 2022 年 ChatGPT；文字評分不代表臨終陪伴品質。</div></li><li value=\"18\">一篇系統性回顧（41 項研究）指出，AI 用於預立照護諮商多半是找出可能受益的人，多為回溯性資料，資料與程式公開不足，臨床效果仍待驗證。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[23]</small><div class=\"note-est\">範疇性回顧，描述研究現況，未評定療效。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 23 筆</summary><ol><li value=\"1\">Gawande, A. (2014). Being mortal: Medicine and what matters in the end. Doubleday Canada.</li><li value=\"2\">Kalanithi, P. (2016). When breath becomes air. Random House.</li><li value=\"3\">Ishiguro, K. (2011). The remains of the day（電子版）。</li><li value=\"4\">Redelmeier, D. A., &amp; Kahneman, D. (1996). Patients' memories of painful medical treatments: real-time and retrospective evaluations of two minimally invasive procedures. <i>Pain</i>, <i>66</i>(1), 3–8. <a href=\"https://doi.org/10.1016/0304-3959(96)02994-6\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/0304-3959(96)02994-6</a></li><li value=\"5\">Carstensen, L. L., Isaacowitz, D. M., &amp; Charles, S. T. (1999). Taking time seriously: A theory of socioemotional selectivity. <i>American Psychologist</i>, <i>54</i>(3), 165–181. <a href=\"https://doi.org/10.1037/0003-066X.54.3.165\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0003-066X.54.3.165</a></li><li value=\"6\">Gilovich, T., &amp; Medvec, V. H. (1995). The experience of regret: What, when, and why. <i>Psychological Review</i>, <i>102</i>(2), 379–395. <a href=\"https://doi.org/10.1037/0033-295x.102.2.379\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1037/0033-295x.102.2.379</a></li><li value=\"7\">Alaybek, B., Dalal, R. S., Fyffe, S., Aitken, J. A., Zhou, Y., Qu, X., Roman, A., &amp; Baines, J. I. (2022). All’s well that ends (and peaks) well? A meta-analysis of the peak-end rule and duration neglect. <i>Organizational Behavior and Human Decision Processes</i>, <i>170</i>, 104149. <a href=\"https://doi.org/10.1016/j.obhdp.2022.104149\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.obhdp.2022.104149</a></li><li value=\"8\">Temel, J. S., Greer, J. A., Muzikansky, A., Gallagher, E. R., Admane, S., Jackson, V. A., Dahlin, C. M., Blinderman, C. D., Jacobsen, J., Pirl, W. F., Billings, J. A., &amp; Lynch, T. J. (2010). Early Palliative Care for Patients with Metastatic Non–Small-Cell Lung Cancer. <i>New England Journal of Medicine</i>, <i>363</i>(8), 733–742. <a href=\"https://doi.org/10.1056/NEJMoa1000678\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1056/NEJMoa1000678</a></li><li value=\"9\">Kavalieratos, D., Corbelli, J., Zhang, D., Dionne-Odom, J. N., Ernecoff, N. C., Hanmer, J., Hoydich, Z. P., Ikejiani, D. Z., Klein-Fedyshin, M., Zimmermann, C., Morton, S. C., Arnold, R. M., Heller, L., &amp; Schenker, Y. (2016). Association Between Palliative Care and Patient and Caregiver Outcomes. <i>JAMA</i>, <i>316</i>(20), 2104. <a href=\"https://doi.org/10.1001/jama.2016.16840\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jama.2016.16840</a></li><li value=\"10\">Haun, M. W., Estel, S., Rücker, G., Friederich, H.-C., Villalobos, M., Thomas, M., &amp; Hartmann, M. (2017). Early palliative care for adults with advanced cancer. <i>Cochrane Database of Systematic Reviews</i>, <i>2017</i>(6). <a href=\"https://doi.org/10.1002/14651858.cd011129.pub2\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1002/14651858.cd011129.pub2</a></li><li value=\"11\">Korfage, I. J., Carreras, G., Arnfeldt Christensen, C. M., Billekens, P., Bramley, L., Briggs, L., Bulli, F., Caswell, G., Červ, B., van Delden, J. J. M., Deliens, L., Dunleavy, L., Eecloo, K., Gorini, G., Groenvold, M., Hammes, B., Ingravallo, F., Jabbarian, L. J., Kars, M. C., … Rietjens, J. A. C. (2020). Advance care planning in patients with advanced cancer: A 6-country, cluster-randomised clinical trial. <i>PLOS Medicine</i>, <i>17</i>(11), e1003422. <a href=\"https://doi.org/10.1371/journal.pmed.1003422\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1371/journal.pmed.1003422</a></li><li value=\"12\">Wright, A. A. (2008). Associations Between End-of-Life Discussions, Patient Mental Health, Medical Care Near Death, and Caregiver Bereavement Adjustment. <i>JAMA</i>, <i>300</i>(14), 1665. <a href=\"https://doi.org/10.1001/jama.300.14.1665\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jama.300.14.1665</a></li><li value=\"13\">World Health Organization. (n.d.). Palliative care fact sheet. <a href=\"https://www.who.int/news-room/fact-sheets/detail/palliative-care\" target=\"_blank\" rel=\"noopener\">https://www.who.int/news-room/fact-sheets/detail/palliative-care</a>（擷取日 2026-12-15）</li><li value=\"14\">全國法規資料庫. (n.d.). 病人自主權利法. <a href=\"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020189\" target=\"_blank\" rel=\"noopener\">https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020189</a>（擷取日 2026-12-15）</li><li value=\"15\">衛生福利部. (n.d.). 病主法1月6日施行. <a href=\"https://www.mohw.gov.tw/cp-16-45986-1.html\" target=\"_blank\" rel=\"noopener\">https://www.mohw.gov.tw/cp-16-45986-1.html</a>（擷取日 2026-12-15）</li><li value=\"16\">風傳媒. (n.d.). . <a href=\"https://www.storm.mg/lifestyle/11189523\" target=\"_blank\" rel=\"noopener\">https://www.storm.mg/lifestyle/11189523</a>（擷取日 2026-12-15）</li><li value=\"17\">中央通訊社. (n.d.). . <a href=\"https://www.cna.com.tw/news/ahel/202610170063.aspx\" target=\"_blank\" rel=\"noopener\">https://www.cna.com.tw/news/ahel/202610170063.aspx</a>（擷取日 2026-12-15）</li><li value=\"18\">Finkelstein, E. A., Bhadelia, A., Goh, C., Baid, D., Singh, R., Bhatnagar, S., &amp; Connor, S. R. (2022). Cross Country Comparison of Expert Assessments of the Quality of Death and Dying 2021. <i>Journal of Pain and Symptom Management</i>, <i>63</i>(4), e419–e429. <a href=\"https://doi.org/10.1016/j.jpainsymman.2021.12.015\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.jpainsymman.2021.12.015</a></li><li value=\"19\">衛生福利部. (n.d.). 安心專線改4碼更好記！1925依舊愛我 持續服務你和我. <a href=\"https://mohw.gov.tw/cp-16-48244-1.html\" target=\"_blank\" rel=\"noopener\">https://mohw.gov.tw/cp-16-48244-1.html</a>（擷取日 2026-12-16）</li><li value=\"20\">Hoerger, M., Wayser, G. R., Schwing, G., Suzuki, A., &amp; Perry, L. M. (2018). Impact of Interdisciplinary Outpatient Specialty Palliative Care on Survival and Quality of Life in Adults With Advanced Cancer: A Meta-Analysis of Randomized Controlled Trials. <i>Annals of Behavioral Medicine</i>, <i>53</i>(7), 674–685. <a href=\"https://doi.org/10.1093/abm/kay077\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1093/abm/kay077</a></li><li value=\"21\">Manz, C. R., Zhang, Y., Chen, K., Long, Q., Small, D. S., Evans, C. N., Chivers, C., Regli, S. H., Hanson, C. W., Bekelman, J. E., Braun, J., Rareshide, C. A. L., O’Connor, N., Kumar, P., Schuchter, L. M., Shulman, L. N., Patel, M. S., &amp; Parikh, R. B. (2023). Long-term Effect of Machine Learning–Triggered Behavioral Nudges on Serious Illness Conversations and End-of-Life Outcomes Among Patients With Cancer. <i>JAMA Oncology</i>, <i>9</i>(3), 414. <a href=\"https://doi.org/10.1001/jamaoncol.2022.6303\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jamaoncol.2022.6303</a></li><li value=\"22\">Ayers, J. W., Poliak, A., Dredze, M., Leas, E. C., Zhu, Z., Kelley, J. B., Faix, D. J., Goodman, A. M., Longhurst, C. A., Hogarth, M., &amp; Smith, D. M. (2023). Comparing Physician and Artificial Intelligence Chatbot Responses to Patient Questions Posted to a Public Social Media Forum. <i>JAMA Internal Medicine</i>, <i>183</i>(6), 589. <a href=\"https://doi.org/10.1001/jamainternmed.2023.1838\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1001/jamainternmed.2023.1838</a></li><li value=\"23\">Arioz, U., Allsop, M. J., Goodman, W. D., Timmons, S., Simbirtseva, K., Mlakar, I., &amp; Mocnik, G. (2025). Artificial intelligence-based approaches for advance care planning: a scoping review. <i>BMC Palliative Care</i>, <i>24</i>(1), 268. <a href=\"https://doi.org/10.1186/s12904-025-01827-x\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1186/s12904-025-01827-x</a></li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "書中建議在做醫療決定前先問清楚的事，包括下列哪一組？",
    "o": [
     "收入與職稱",
     "對病況的理解、害怕、希望、願意交換什麼",
     "星座與血型",
     "只問能多活幾天"
    ],
    "a": 1,
    "w": "這是溝通框架，不是醫療建議。"
   },
   {
    "q": "心理學回顧指出，長期來看人較常後悔什麼？",
    "o": [
     "做過的事",
     "沒做的事",
     "吃過的東西",
     "完全不後悔"
    ],
    "a": 1,
    "w": "後續研究對這個時間型態有辯論，不代表每個人都如此。"
   },
   {
    "q": "臺灣《病人自主權利法》何時施行？",
    "o": [
     "2000 年 1 月 1 日",
     "2019 年 1 月 6 日",
     "2026 年 1 月 14 日",
     "尚未施行"
    ],
    "a": 1,
    "w": "簽立資格與程序依最新條文，請向醫療機構諮詢。"
   },
   {
    "q": "機器學習提醒醫師的隨機試驗看到什麼？",
    "o": [
     "重病對話紀錄率提高，但安寧與住院死亡無差異",
     "存活大幅延長",
     "完全取代醫師對話",
     "對話紀錄率下降"
    ],
    "a": 0,
    "w": "單一醫療體系，介入還包含行為推力。"
   }
  ],
  "next": "下一集：完美、科技與人性。當機遇可以被挑選、系統可以看見一切，誰來設界線？"
 },
 {
  "no": 14,
  "id": "u14",
  "phase": 4,
  "tier": "Tier 4｜科技與倫理",
  "title": "完美、科技與人性",
  "hook": "如果科技能幫你訂做完美與安全，你願意交出什麼，又要誰來監督？",
  "tags": "基因科技、胚胎篩選、資料平台、自動化偏誤、AI 治理、全系列總結",
  "status": "planned",
  "estDur": "約 15 分",
  "segWord": "小節",
  "sections": [
   {
    "t": 0,
    "title": "治療還是改良"
   },
   {
    "t": 112,
    "title": "挑胚胎能多多少"
   },
   {
    "t": 225,
    "title": "機遇變成選擇"
   },
   {
    "t": 337,
    "title": "資料平台與監督"
   },
   {
    "t": 450,
    "title": "兩個可查的現實案例"
   },
   {
    "t": 562,
    "title": "演算法的盲點"
   },
   {
    "t": 675,
    "title": "民主怎麼設界線"
   },
   {
    "t": 787,
    "title": "你的人生設計圖"
   }
  ],
  "formula": "",
  "pre": [
   {
    "q": "用基因分數挑胚胎，能挑出天才嗎？",
    "a": "模擬研究估計平均增益很有限，認知能力約 2.5 個智商分數；醫學遺傳學會認為尚不適合臨床使用。"
   },
   {
    "q": "人加上 AI，一定比人或 AI 單獨做得好嗎？",
    "a": "不一定。106 項實驗的統合分析中，組合平均不如兩者中較佳者單獨表現，決策型任務較容易變差。"
   },
   {
    "q": "臺灣有 AI 的法律嗎？",
    "a": "《人工智慧基本法》2026 年 1 月 14 日公布，屬原則性規範，具體義務待主管機關另定。"
   }
  ],
  "terms": [
   {
    "zh": "基因療法",
    "en": "gene therapy",
    "m": "",
    "d": "改變細胞的基因來治療疾病。"
   },
   {
    "zh": "多基因風險分數",
    "en": "polygenic risk score",
    "m": "",
    "d": "把許多基因位點的影響加總成的分數。"
   },
   {
    "zh": "自動化偏誤",
    "en": "automation bias",
    "m": "",
    "d": "過度依賴自動化系統的建議。"
   },
   {
    "zh": "回饋迴圈",
    "en": "feedback loop",
    "m": "",
    "d": "系統的輸出影響後續輸入資料，使偏向不斷加強。"
   },
   {
    "zh": "介入門檻",
    "en": "intervention threshold",
    "m": "",
    "d": "法律要求達到何種條件，公權力才能採取措施。"
   },
   {
    "zh": "問責",
    "en": "accountability",
    "m": "",
    "d": "做決定與使用系統的人要能說明並承擔責任。"
   }
  ],
  "practice": {
   "intro": "把幾個可查的時間點算清楚。",
   "items": [
    {
     "q": "歐盟 AI 法的禁止做法 2025 年 2 月起適用，特定領域高風險義務延到 2027 年 12 月，相隔幾個月？",
     "a": 34,
     "tol": 0.5,
     "hint": "2 年 × 12 ＋ 10 個月"
    },
    {
     "q": "嵌入產品的高風險義務延到 2028 年 8 月，距 2025 年 2 月幾個月？",
     "a": 42,
     "tol": 0.5,
     "hint": "3 年 × 12 ＋ 6 個月"
    },
    {
     "q": "德國判決是 2023 年 2 月，臺灣《人工智慧基本法》是 2026 年 1 月公布，相隔幾個月？",
     "a": 35,
     "tol": 0.5,
     "hint": "3 年 × 12 − 1 個月"
    }
   ]
  },
  "notes": [
   {
    "h": "一句話記住",
    "b": "接受限制、珍惜所得，並確保你依賴的系統有人能監督。"
   },
   {
    "h": "理性檢查",
    "b": "<ul><li>多基因挑胚的增益很有限，不是訂做天才；鐮刀型血球疾病的基因療法是治療，不是能力增強（第 6、9、10 條）。</li><li>恩賜態度與社會團結的論證是哲學立場，沒有實證檢驗，也有不同主張（第 1、2 條）。</li><li>德國判決審的是法律授權規定，新聞稿沒有點名任何廠商（第 12 條）。</li><li>英國 NHS 平台合約一事據 Pharmaphorum 2026 年 11 月 17 日報導，本站尚未取得政府聲明原文（第 13 條）。</li><li>回饋迴圈是數學模型的推論；人機組合的研究只涵蓋到 2023 年 6 月（第 8、16 條）。</li><li>小說情節只是思考監督問題的素材，與任何現實公司或機構無關（第 5 條）。</li></ul>"
   },
   {
    "h": "請注意",
    "b": "本集提到基因檢測與基因療法，不構成個人醫療建議，請諮詢醫師或遺傳諮詢師；法規內容不構成法律意見。"
   },
   {
    "h": "書中觀點",
    "b": "<ol><li value=\"1\">作者認為（Sandel）：治療疾病與把人「改良」到比好更好不同；追求完美的掌控欲，可能讓我們失去把生命視為恩賜的態度。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">〔理性檢查〕治療與改良界線模糊，作者自己也承認；自由主義優生學者有不同主張。</div></li><li value=\"2\">作者認為（Sandel）：當天生的機遇被選擇取代，父母與個人要承擔更多責任，社會的謙卑與團結可能被削弱。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[1]</small><div class=\"note-est\">哲學推論，沒有實證檢驗。</div></li><li value=\"3\">作者認為（Steinberger）：軟體即使內建權限與稽核，也無法保證客戶依倫理使用。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[2]</small><div class=\"note-est\">作者的詮釋；涉及具體單位的指控不得在未另查證下引用。</div></li><li value=\"4\">作者認為（Elsen）：資料平台能力越強、內部紀錄越完整，外界卻越難監督，形成效率與透明的矛盾。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[3]</small><div class=\"note-est\">書依公開資料寫成、未獲公司授權；書中效能數字多未具名，不引用。</div></li><li value=\"5\">作者認為（Forsberg，虛構小說情節）：秘密組織靠互握把柄維持信任，一有外部壓力就可能出現裂痕。 <small title=\"作者觀點，未經研究驗證\">〔作者觀點〕[4]</small><div class=\"note-est\">虛構小說，與任何現實公司或機構無關，只能當作思考監督問題的故事素材。</div></li></ol>"
   },
   {
    "h": "原理：背後的機制",
    "b": "<ol><li value=\"6\">模擬研究估計，以目前的多基因分數在胚胎之間挑選，平均增益很有限：身高約 2.5 公分、認知能力約 2.5 個智商分數。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[5]</small><div class=\"note-est\">約 2.5 為 5 個胚胎中最高分者相對同批胚胎平均的平均增益；模型與模擬推估，依胚胎數與分數解釋力而定；多基因分數主要來自歐裔資料。</div></li><li value=\"7\">系統性回顧指出，人會過度依賴自動化建議（自動化偏誤），受信任度、經驗、工作負荷與時間壓力影響；訓練與強調使用者問責是緩解方式之一。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[6]</small><div class=\"note-est\">以醫療決策支援為主要脈絡。</div></li><li value=\"8\">數學模型顯示，若用警方自己發現的犯罪紀錄反覆更新派遣系統，可能形成回饋迴圈，不斷派往同一社區，不論真實犯罪率。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[7]</small><div class=\"note-est\">模型推論，不代表任何特定系統或城市的實測結果。</div></li><li value=\"18\">另一項模擬研究（Lencz 等）指出，只排除多基因風險最高的胚胎，疾病風險降幅很小；改挑風險分數最低的胚胎，在可用胚胎夠多時，相對風險可大幅下降，但相對降幅不等於絕對降幅，結論也不等於支持臨床使用。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[8]</small><div class=\"note-est\">模型推估（液態閾值模型）並以虛擬配對驗證；非實際出生結果；多基因風險分數主要來自歐裔資料；與 第 6 條（性狀增益）、第 9 條（學會聲明）並讀，不單獨引用。</div></li></ol>"
   },
   {
    "h": "最新研究（截至 2026 年）",
    "b": "<ol><li value=\"9\">美國醫學遺傳學與基因體學會 2024 年聲明認為，用多基因風險分數挑選胚胎尚不適合臨床使用，也不應直接向消費者提供。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[9] [10]</small><div class=\"note-est\">學會考量要點文件；法規依各國而異。請諮詢醫師或遺傳諮詢師。</div></li><li value=\"10\">美國 FDA 於 2023 年 12 月 8 日核准兩種鐮刀型血球疾病的細胞基因療法（12 歲以上），其中 Casgevy 是首個使用 CRISPR/Cas9 的核准療法；這屬於治療，不是能力增強。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[11]</small><div class=\"note-est\">長期效果資料仍有限；「治療非增強」為本節分類說明。</div></li><li value=\"11\">WHO 專家委員會 2021 年發布人類基因組編輯的治理建議，涵蓋體細胞、生殖系與可遺傳編輯，包括全球登錄與處理違法研究等九個面向。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[12]</small><div class=\"note-est\">建議性文件，不具法律拘束力。</div></li><li value=\"12\">德國聯邦憲法法院 2023 年 2 月 16 日判決，黑森邦與漢堡授權警方自動化資料分析的規定因介入門檻不足而違憲；黑森警方曾以 hessenDATA 平台每年使用數千次。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[13]</small><div class=\"note-est\">判決對象是法律授權規定；新聞稿未點名任何廠商，不能由本判決指稱特定公司。</div></li><li value=\"13\">據 Pharmaphorum 2026 年 11 月 17 日報導，英國政府宣布，Palantir 主導承作的 NHS 聯邦資料平台合約將於 2029 年 3 月結束，不在中途解約點結束（延至 2029 年 3 月），新採購程序預計 2027 年下半年啟動。合約金額各來源口徑不同，本站不列。 <small title=\"B 級：同儕審查的實驗或世代研究\">〔證據 B〕[14] [15]</small><div class=\"note-est\">公開報導；政府聲明原文未能取得。同篇報導：政府理由為讓英國業者投標、避免依賴單一廠商；外界團體與部分國會議員有批評。官方採購公告另列 1.82 億英鎊的合約金額，口徑不同。</div></li></ol>"
   },
   {
    "h": "AI 時代",
    "b": "<ol><li value=\"14\">歐盟 AI 法禁止社會評分、僅憑側寫或人格特質的個人犯罪風險評估或預測等做法（2025 年 2 月起適用）；2026 年的數位簡化修正把高風險義務延到 2027 年 12 月 2 日（特定領域）與 2028 年 8 月 2 日（嵌入產品）。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[16]</small><div class=\"note-est\">禁止條款有定義與例外；完整法律效力以歐盟公報原文為準。</div></li><li value=\"15\">臺灣《人工智慧基本法》2026 年 1 月 14 日公布，第 4 條列永續發展與福祉、人類自主、隱私保護與資料治理、資安與安全、透明與可解釋、公平與不歧視、問責七項原則。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[17]</small><div class=\"note-est\">基本法為原則性規範，具體義務待各主管機關另定。</div></li><li value=\"16\">統合分析 106 項實驗發現，人與 AI 的組合平均不如人或 AI 中較佳者單獨表現；決策型任務較容易變差，內容創作型任務增益較大。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[18]</small><div class=\"note-est\">研究期間 2020 年 1 月至 2023 年 6 月，模型已更新；異質性大、可能有發表偏誤。同研究另報人加 AI 平均勝過人單獨（g=0.64，95% CI 0.53 至 0.74；PMC11659167），不可只講較差的一面。</div></li><li value=\"17\">《國際 AI 安全報告 2026》（逾百位專家，2026 年 2 月）指出，早期證據顯示依賴 AI 可能削弱批判思考，自主型 AI 代理也讓人更難及時介入。 <small title=\"A 級：系統性回顧、大型試驗或官方統計\">〔證據 A〕[19] [20]</small><div class=\"note-est\">屬證據綜整報告；批判思考部分為早期證據。</div></li></ol>"
   },
   {
    "h": "參考文獻（APA 7）",
    "b": "<details><summary>展開 20 筆</summary><ol><li value=\"1\">Sandel, M. J.（2016）。《反對完美》（中譯本）。</li><li value=\"2\">Steinberger, M. (2025). The philosopher in the valley. Avid Reader Press.</li><li value=\"3\">Elsen, J. H. (2025). Inside Palantir.</li><li value=\"4\">Forsberg, F. (2026). Project Palantir.</li><li value=\"5\">Karavani, E., Zuk, O., Zeevi, D., Barzilai, N., Stefanis, N. C., Hatzimanolis, A., Smyrnis, N., Avramopoulos, D., Kruglyak, L., Atzmon, G., Lam, M., Lencz, T., &amp; Carmi, S. (2019). Screening Human Embryos for Polygenic Traits Has Limited Utility. <i>Cell</i>, <i>179</i>(6), 1424–1435.e8. <a href=\"https://doi.org/10.1016/j.cell.2019.10.033\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.cell.2019.10.033</a></li><li value=\"6\">Goddard, K., Roudsari, A., &amp; Wyatt, J. C. (2012). Automation bias: a systematic review of frequency, effect mediators, and mitigators. <i>Journal of the American Medical Informatics Association</i>, <i>19</i>(1), 121–127. <a href=\"https://doi.org/10.1136/amiajnl-2011-000089\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1136/amiajnl-2011-000089</a></li><li value=\"7\">Proceedings of Machine Learning Research（FAT* 2018）. (n.d.). Runaway Feedback Loops in Predictive Policing. <a href=\"https://proceedings.mlr.press/v81/ensign18a.html\" target=\"_blank\" rel=\"noopener\">https://proceedings.mlr.press/v81/ensign18a.html</a>（擷取日 2026-12-15）</li><li value=\"8\">Lencz, T., Backenroth, D., Granot-Hershkovitz, E., Green, A., Gettler, K., Cho, J. H., Weissbrod, O., Zuk, O., &amp; Carmi, S. (2021). Utility of polygenic embryo screening for disease depends on the selection strategy. <i>eLife</i>, <i>10</i>, e64716. <a href=\"https://doi.org/10.7554/eLife.64716\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.7554/eLife.64716</a></li><li value=\"9\">Grebe, T. A., Khushf, G., Greally, J. M., Turley, P., Foyouzi, N., Rabin-Havt, S., Berkman, B. E., Pope, K., Vatta, M., &amp; Kaur, S. (2024). Clinical utility of polygenic risk scores for embryo selection: A points to consider statement of the American College of Medical Genetics and Genomics (ACMG). <i>Genetics in Medicine</i>, <i>26</i>(4), 101052. <a href=\"https://doi.org/10.1016/j.gim.2023.101052\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1016/j.gim.2023.101052</a></li><li value=\"10\">PubMed. (n.d.). . <a href=\"https://pubmed.ncbi.nlm.nih.gov/38393332\" target=\"_blank\" rel=\"noopener\">https://pubmed.ncbi.nlm.nih.gov/38393332</a>（擷取日 2026-12-15）</li><li value=\"11\">U.S. Food and Drug Administration. (n.d.). . <a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease\" target=\"_blank\" rel=\"noopener\">https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease</a>（擷取日 2026-12-15）</li><li value=\"12\">World Health Organization. (n.d.). Human genome editing: recommendations. <a href=\"https://www.who.int/publications/i/item/9789240030381\" target=\"_blank\" rel=\"noopener\">https://www.who.int/publications/i/item/9789240030381</a>（擷取日 2026-12-15）</li><li value=\"13\">Federal Constitutional Court of Germany. (n.d.). Press Release No. 18/2023. <a href=\"https://bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2023/bvg23-018.html\" target=\"_blank\" rel=\"noopener\">https://bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2023/bvg23-018.html</a>（擷取日 2026-12-15）</li><li value=\"14\">pharmaphorum. (n.d.). . <a href=\"https://pharmaphorum.com/news/uk-sets-2029-timeline-end-palantirs-nhs-contract\" target=\"_blank\" rel=\"noopener\">https://pharmaphorum.com/news/uk-sets-2029-timeline-end-palantirs-nhs-contract</a>（擷取日 2026-12-15）</li><li value=\"15\">NHS England. (n.d.). FDP contract explainer. <a href=\"https://www.england.nhs.uk/digitaltechnology/nhs-federated-data-platform/security-privacy/contract-explainer/\" target=\"_blank\" rel=\"noopener\">https://www.england.nhs.uk/digitaltechnology/nhs-federated-data-platform/security-privacy/contract-explainer/</a>（擷取日 2026-12-15）</li><li value=\"16\">European Commission. (n.d.). AI Act. <a href=\"https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai\" target=\"_blank\" rel=\"noopener\">https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai</a>（擷取日 2026-12-15）</li><li value=\"17\">全國法規資料庫. (n.d.). 人工智慧基本法. <a href=\"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0160093\" target=\"_blank\" rel=\"noopener\">https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0160093</a>（擷取日 2026-12-15）</li><li value=\"18\">Vaccaro, M., Almaatouq, A., &amp; Malone, T. (2024). When combinations of humans and AI are useful: A systematic review and meta-analysis. <i>Nature Human Behaviour</i>, <i>8</i>(12), 2293–2303. <a href=\"https://doi.org/10.1038/s41562-024-02024-1\" target=\"_blank\" rel=\"noopener\">https://doi.org/10.1038/s41562-024-02024-1</a></li><li value=\"19\">International AI Safety Report. (n.d.). International AI Safety Report 2026. <a href=\"https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026\" target=\"_blank\" rel=\"noopener\">https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026</a>（擷取日 2026-12-15）</li><li value=\"20\">arXiv. (n.d.). . <a href=\"https://arxiv.org/abs/2602.21012\" target=\"_blank\" rel=\"noopener\">https://arxiv.org/abs/2602.21012</a>（擷取日 2026-12-15）</li></ol></details>"
   }
  ],
  "quiz": [
   {
    "q": "Sandel 認為治療和「改良」的差別，重點在哪裡？",
    "o": [
     "價格高低",
     "追求完美的掌控欲可能讓人失去視生命為恩賜的態度",
     "使用的儀器",
     "改良一定比較安全"
    ],
    "a": 1,
    "w": "這是作者觀點；兩者界線模糊，也有學者持不同主張。"
   },
   {
    "q": "自動化偏誤是指？",
    "o": [
     "機器從不出錯",
     "過度依賴自動化建議",
     "拒絕使用電腦",
     "資料越多越公平"
    ],
    "a": 1,
    "w": "訓練與強調使用者問責是緩解方式之一。"
   },
   {
    "q": "德國聯邦憲法法院 2023 年判決違憲的是什麼？",
    "o": [
     "所有資料分析軟體",
     "黑森邦與漢堡授權警方自動化資料分析的規定",
     "歐盟 AI 法",
     "基因編輯研究"
    ],
    "a": 1,
    "w": "理由是介入門檻不足，新聞稿沒有點名任何廠商。"
   },
   {
    "q": "下列哪一項是臺灣《人工智慧基本法》列出的原則？",
    "o": [
     "獲利優先",
     "透明與可解釋",
     "速度至上",
     "不需問責"
    ],
    "a": 1,
    "w": "第 4 條列有七項原則。"
   }
  ],
  "next": "全系列到這裡：生活基本盤、大腦與身體、內在修煉、終極命題。回到 EP01 重算你的週數，再問自己：我願意接受什麼限制、我把什麼當恩賜、我要誰能監督我依賴的系統。"
 }
];
