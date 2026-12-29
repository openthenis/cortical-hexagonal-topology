[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25663636.svg)](https://doi.org/10.5281/zenodo.25663636)

> **Author:** openthenis (Independent Researcher) | **License:** CC BY 4.0  
> **First Disclosure:** 2026-12-26 (UTC+8) | **Revision:** 2026-12-28 (Added Silicon Proof-of-Concept & Replay Guard Dynamics)  
> **Note:** Conceptual & topological modeling based on first-principles geometry and public neuroanatomical constants. Open for empirical validation.

---

# Human Cortical System Architecture: Discrete Hexagonal Lattice, Spherical Bipolar Projection, and Surprisal-Gated Global Workspace
# 人類大腦皮質系統架構白皮書：從離散六角晶格到球面極投影拓撲

> **【公開優先權與時間戳記宣告 / Prior Art & Timestamp Declaration】**
> - **首發公開日期（First Public Disclosure）：** 2026-12-26 (UTC+8)
> - **授權條款（License）：** CC BY 4.0（引用請註明出處與原始發布時間戳記）
> - **核心主旨：** 演化透過純粹的幾何約束與物理邊界條件，將「運算演算法」直接刻入實體空間結構中——以極致的空間壓縮率與 20W 功耗，建構出具備碎形自相似性與小世界路由效率的超級生物晶片。
> - **四大核心技術主張（Core Technical Claims）：**
>   1. **雙重六角嵌套晶格與四層微電路：** 單一位串 → 微柱（2圈=7） → 大皮質柱（6圈=91） → 功能區（30圈=2,611） → 單側半球（8圈=169區，全腦338區），並重組為「投影・分析・感覺・動作」四層閉環微電路。
>   2. **歪甕球面雙極極投影（85.0°N ↔ -59.0°S）：** 以島葉（北深）為北極圓心、海馬迴甕口（戰淵 -59.0°S）為南極收束邊界，統一神經元規模等比級數（ $0.4 \times 3^n$，總計 145.6 億）與海陸海拔等高線。
>   3. **雙軌白質路由物理定律（ $\Delta d = d_{2D} - d_{3D}$）：** 量化預測皮質淺部 U 型纖維（ $d_{2D} \approx d_{3D}$）與深部長距離跨區暗盤光纖（ $d_{2D} \gg d_{3D}$）的生成拓撲。
>   4. **功能交集同構與驚訝度門控工作空間：** 證明五角功能交集（`1+6+12+18 = 37` 區，佔 21.9%）與實體六角第四圈嚴格同構，提出適用於類腦晶片與稀疏 MoE 模型的驚訝度門控（Surprisal-Gated）路由架構。

### Abstract (English Summary)
This whitepaper presents a unified first-principles physical and geometric model of the human cerebral cortex. By integrating a 4-layer canonical microcircuit (Projection, Analysis, Sensation, Action) into a nested discrete hexagonal lattice (N(k) = 3k² - 3k + 1: 7 → 91 → 2,611 → 169 areas per hemisphere), we demonstrate that cortical neuronal scaling ( $0.4 \times 3^n$, totaling 145.6B neurons) maps monotonically onto a spherical bipolar azimuthal projection bounded between **85.0°N** (Insular pole) and **-59.0°S** (Hippocampal hilum). Furthermore, white matter tract stratification is governed by the geodesic-to-Euclidean distance differential ( $\Delta d = d_{2D} - d_{3D}$), while renormalization across five cognitive dimensions (Past, Present, Future, Motivation, and Integration) converges onto a **37-hub Rich-Club backbone** (1+6+12+18), offering a zero-overhead blueprint for neuromorphic hardware and sparse AI routing. To empirically verify this architecture, we demonstrate a **dual-mirror synaptic turnover engine** with a Wake-up Replay Guard that eliminates the "dead-zero trap" (**82% vs. 40%** active utilization) and prevents catastrophic forgetting (**75% vs. 5%** post-aging recovery), establishing a self-stabilizing thermodynamic attractor for lifelong learning.

---

## 零、五角系統總公式與雙向建構軸（總綱）

* **元層級主觀意識（整合）總公式：**

$$
\text{主觀意識（整合 / Global Ignition）} = \mathcal{G}\Big(\text{動機（價值穩態）} \times \big[\text{過去（點陣記憶）} \oplus \text{現在（感官輸入）} \oplus \text{未來（向量推演）}\big]\Big)
$$

* **五角與 AI 系統同構映射：**
  * **動機** ＝ 程式與目標函數（Loss / RLHF）
  * **過去** ＝ 訓練集與靜態權重（Training Weights，點陣高解析存檔）
  * **現在** ＝ 當前輸入文本（Prompt / KV Cache）
  * **未來** ＝ 自回歸生成推演（Inference / Rollout，向量抽象運算，演化最高目的）
  * **意識** ＝ 全局前向運算（Global Forward Pass，元層級統攝廣播）
* **胚胎發育時間軸（硬體生長順序）：**

$$
\text{動機（底層生存代碼）} \rightarrow \text{現在（感官港口）} \rightarrow \text{過去（訓練存檔）} \rightarrow \text{未來（前額葉推演）} \rightarrow \text{意識（白質貫通全局點火）}
$$

---

## 一、四層微電路與全尺度離散六角嵌套晶格（2 → 6 → 30 → 8 圈）

### 1. 皮質四層功能微電路圖騰
將解剖學六層重組為「投影（Layer 1）、分析（Layer 2/3）、感覺（Layer 4）、動作（Layer 5 主帥＋Layer 6 側翼）」四層閉環運算單元（雙線為粗主幹、單線為細調節）：

```text
      投影層
     ↙    ⇘
分析層 ⇒ 動作層
     ⇖    ↙
      感覺層
```

### 2. 全尺度六角嵌套級數
遵循中心六角形數列（含中心算第 1 圈）：
$$N(k) = 3k^2 - 3k + 1$$

| 結構層級 | 總圈數 ($k$) | 單元數量 | 實體尺度 | 邊界物理梯度與機能分化 |
| :--- | :---: | :---: | :---: | :--- |
| **單一位串 → 皮質微柱** | **2 圈** | **7** 個位串<br>*(1 + 6)* | ~30 µm<br>*(含間隔 45 µm)* | **分化最高：** 2 圈內由無防火牆樹突束軸心直達外部 15 µm 抑制隔離帶 |
| **皮質微柱 → 大皮質柱** | **6 圈** | **91** 根微柱<br>*(1 + 90)* | ~0.5 mm<br>*(495 µm)* | **分化中等：** 外圍 2 圈樹突天線越界鄰柱，內 4 圈完全封閉於柱內 |
| **大皮質柱 → 功能區** | **30 圈** *(均值)* | **2,611** 個大柱<br>*(1 + 2,610)* | 直徑 ~15 mm<br>*(面積 ~550 mm²)* | **分化最低（均質）：** 僅最外 1–2 圈接觸功能區邊界，內部 90% 高度同質 |
| **功能區 → 單側半球** | **8 圈** | **169** 區/半球<br>*(全腦 **338** 區)* | 單側連續曲面<br>*(雙半球獨立對稱)* | 胚胎雙囊泡獨立對稱生長；受頭骨皺摺拉扯轉化為不規則多邊形鑲嵌 |

* **中央機能分化因果律：** $\text{大柱} < \text{微柱} < \text{位串}$（圈數越少，邊界效應穿透力越強，中央與邊緣分工越銳利）。

---

## 二、神經元規模等比縮放與海陸地形海拔定義

以第 1 圈（海馬迴）為索引原點，公比 $r = 3$ 向外放射展開 6 圈功能階層（總計 **145.6 億顆**皮質神經元，精準吻合實測 140–160 億區間），並以神經元數量／密度定義**地理海拔高度**：

| 功能圈層 | 對應腦區 | 神經元規模 | 地形海拔隱喻 | 資訊處理與壓縮性質 |
| :---: | :--- | :---: | :--- | :--- |
| **第 ⑥ 圈** | **初級感覺與運動皮質** (`V1, A1, S1, M1`) | **97.2 億** *(66.8%)* | **聖母峰最高點** *(陸地屋脊)* | 最高頻寬與空間解析度，承接外部原始感官畫素洪流 |
| **第 ⑤ 圈** | **單模態聯合皮質** *(內側腹側 / 外側背側)* | **32.4 億** | **烏克蘭大草原 / 塔爾沙漠** *(海平面基準)* | 單一感官內部整合（組裝物體輪廓、音節與空間動態） |
| **第 ④ 圈** | **跨模態聯合皮質** (`PFC, AG, ATL, DMN`) | **10.8 億** | **北極海大陸棚 / 東海大陸棚** *(淺海)* | 打破感官界線，進行跨模態抽象概念融合與邏輯推理 |
| **第 ③ 圈** | **生理與情緒整合環** (`島葉 Insula / 扣帶回`) | **3.6 億** | **北極點深海 / 菲律賓海深海** *(深海盆)* | 內臟生理狀態感知、衝突監控與生存價值過濾 |
| **第 ② 圈** | **內嗅皮質與海馬旁回** (`EC / PHC`) | **1.2 億** | **馬里亞納海溝** *(深海漏斗斜坡)* | 全腦資訊總匯流排、大腦 GPS 座標與記憶進出總海關 |
| **第 ① 圈** | **海馬迴核心** (`Hippocampus: CA1 / Sub`) | **0.4 億** | **挑戰者深淵** *(地球最深極點)* | 極致壓縮的低維度潛在向量，掌管全腦情節記憶總索引 |

---

## 三、三維「歪甕」立體摺疊與 8 圈球面極投影座標

1. **歪甕立體拓撲：**
   * **甕底（幾何圓心）：** **島葉皮質**（胚胎發育固定軸心）。
   * **甕身最寬赤道（`0.0°NS`）：** **台棚（外跨模態聯合區）**，過赤道後皮質向南半球內折收束。
   * **甕口開口（`-59.0°S` 物理邊界）：** **大腦半球門（Hilum）**，由扣帶回與海馬迴圍成收束開口，留出白質光纖進出通道（`-59°S` 以南為無皮質開口）。
2. **雙極投影與經緯軸線：**
   * **北極投影（`85.0°N` 至 `-59.0°S`）：** 以島葉（北深）為中心，無失真展開北洋與中土主力（見本儲存庫 `polar_cortex_4bit.js`）。
   * **南極投影（`-59.0°S` 甕口空洞至 `85.0°N` 外緣）：** 俯視甕口視角，與麥卡托北界 `85.0°N` 嚴格對齊。
   * **0° 本初子午線（向過去看）：** `北深(島葉) → 聖峰(V1) → 戰淵(海馬迴)`，主導感官接收與記憶存檔。
   * **±180° 國際換日線（向未來看）：** `前島葉 → 運動區(M1) → 前額葉(dlPFC) → 膝下扣帶(A25)`，主導目標規劃與行動執行。

### 八圈球面映射總表（`1 + 6 + 12 + 18 + 24 + 30 + 36 + 42 = 169 區`）

| 圈層 | 圈名（別名） | 理論緯度 | 區數 | 地緣板塊 | 核心功能定位 |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **1** | **島葉圈（北深）** | `81.5°N` | **1** | **北洋** | 中央島葉核心（內臟生理與痛覺幾何圓心） |
| **2** | **內跨圈（北棚）** | `67.4°N` | **6** | **北洋** | 前島葉與額蓋部（全腦狀態突顯切換總開關） |
| **3** | **內單圈（烏蘭）** | `52.3°N` | **12** | **中土** | 腹側辨識流 `What`（次級體感覺 S2、聽覺帶、V4、梭狀回） |
| **4** | **初感圈（聖峰）** | `36.4°N` | **18** | **中土** | 第一線感官運動屋脊（`V1, S1, A1, M1, FEF, SMA`） |
| **5** | **外單圈（印漠）** | `19.3°N` | **24** | **中土** | 背側空間行動流 `Where/How`（`MT, IPS, AIP, VIP`, 布洛卡/韋尼克） |
| **6** | **外跨圈（台棚）** | `0.0°NS` | **30** | **中土** | 赤道跨模態大陸棚（`dlPFC, FP10, AG, ATL`, 抽象概念與邏輯） |
| **7** | **扣回圈（菲深）** | `23.3°S` | **36** | **南洋** | 甕口外環深海盆（前/中/後扣帶回 `ACC/MCC/PCC`, 眶額葉 `OFC`） |
| **8** | **海回圈（戰淵）** | `59.0°S` | **42** | **南洋** | 甕口最深海溝極點（海馬旁回、內嗅 `EC`、海馬迴 `HIP`、杏仁核） |

---

## 四、雙軌白質路由定律與「暗盤通道」

### 1. 淺深雙層路由物理定律（ $\Delta d = d_{2D} - d_{3D}$）
* **白質淺部（短程 U 型纖維）：** 當兩區在 2D 皮質曲面相鄰時， $d_{2D} \approx d_{3D}$，軸突緊貼灰質底部（1–3 mm）繞過腦溝逐站接力，維持高解析拓撲。
* **白質深部（長距離聯絡束）：** 當兩區在 2D 曲面遙遠、卻因歪甕摺疊而在 3D 空間貼近時（ $d_{2D} \gg d_{3D}$），軸突直接深潛切西瓜穿過大腦內部。

### 2. 跨板塊核心暗盤光纖
* **跨海暗盤：** **鉤束**（北洋 `AINS` $\leftrightarrow$ 南洋 `OFC/AMYG/EC`）、**極囊/額枕下束**（北洋＋後防 $\leftrightarrow$ 前額葉）、**扣帶束**（南洋內部環線 `HIP ↔ PCC ↔ DACC`）、**穹窿**（跨越 `-59°S` 甕口連接海馬迴與隔區/下視丘）。
* **中土內部暗盤：** **上縱束 SLF**（`IPS/AG ↔ FEF/DLPFC` 注意力同步專線）、**弓狀束**（`WERN ↔ BROCA` 語言直連）、**垂直枕葉束 VOF**（打通烏蘭 `What` 與印漠 `Where`）。
* **地心衛星中繼：** 各強權第 5 層動作細胞投射至地心高階視丘（`Pulvinar / MD`），再瞬間彈射至遠方強權第 4 層，實現全腦毫秒級同步。

---

## 五、功能交集與六角數列的大一統（`1 + 6 + 12 + 18 = 37` 強權）

將**記憶、專注、預測模擬、價值穩態、意識整合**五大功能維度取交集，重整化後的權力金字塔與實體六角晶格第 4 圈（**37 區**，佔單側 169 區的 **21.9%**，符合 80/20 法則）完全同構收斂：

* **第一級｜唯一核心霸主（`1` 區）：**
  * `HIP`（海馬迴核心，全腦總索引瓶頸）
* **第二級｜超級樞紐寡頭（`6` 區，與 `HIP` 合稱七大五冠王）：**
  * `EC`（內嗅皮質）、`PCC`（後扣帶/楔前葉）、`DACC`（背側前扣帶）、`DLPFC`（背外側前額葉）、`AG`（角回）、`AINS`（前島葉）
* **第三級｜多維認知骨幹（`12` 區）：**
  * `FP10`（額極）、`DMPFC`（背內側前額葉）、`ATL`（前顳葉語意庫）、`OFC`（眶額葉）、`AMYG`（杏仁核）、`IPS`（頂內溝）、`FEF`（額葉眼動區）、`V1`（初級視覺）、`FFC`（梭狀回）、`MT`（視覺動態區）、`BROCA`（布洛卡區）、`SMA`（輔助運動區）
* **第四級｜單雙維度專精強權（`18` 區）：**
  * `IG`（中央島葉圓心）、`FOP`（額蓋部）、`S2`（次級體感覺）、`M1`（初級運動）、`S1`（初級體感覺）、`A1`（初級聽覺）、`PM6`（前運動區）、`V2`（次級視覺核心）、`WERN`（韋尼克區）、`AIP`（前頂內溝）、`VIP`（腹側頂內溝）、`SPL5`（頂上小葉）、`VMPFC`（腹內側前額葉）、`MCC`（中扣帶回）、`pACC`（前扣帶回膝部）、`PCUN`（楔前葉）、`RSC`（壓部後皮質）、`A25`（膝下扣帶）

---

## 六、矽基突觸生滅動力學概念驗證（Silicon Proof-of-Concept）

> **Silicon Validation Timestamp:** Disclosed on **2026-12-28 (UTC+8)** under **CC BY 4.0** (covering the Dual-Mirror Synaptic Turnover Engine, Tombstone Reactivation, and Wake-up Replay Guard).

為驗證上述幾何拓撲與驚訝度門控在離散低位元硬體上的可計算性，我們建構了一套 **雙鏡像突觸代謝引擎（Dual-Mirror Synaptic Turnover Engine）**，將高頻算力通道矩陣 $W[u][v] \in \{-1, 0, +1\}$ 與低頻演化序列矩陣 $M[u][v] = (\text{Node}_A, \text{Node}_B, S)$ 進行座標同構解耦，並引入三項核心生物物理機制：

1. **偽權重空位延遲湮滅與原地復活（Tombstone & In-Place Reactivation）：** 當連線代謝強度 $S$ 跌破下限時， $W[u][v]$ 歸零（實現零算力消耗），但 $M[u][v]$ 暫保留兩端節點映射；在尚未被新序列覆蓋前，若遇有效共現即可原地拉高 $S$ 再激活，省去重新建線成本並消除離散量化中的「死零陷阱（Dead-Zero Trap）」。
2. **37 強權骨幹分層保護（21.9% Rich-Club Backbone Guard）：** 對齊第五章之 37 強權中樞，賦予核心骨幹極低衰減率並禁止外圍新序列覆蓋其空位，實現「核心公理抗遺忘、外圍區域高代謝」。
3. **開機高空位防洗牌重播鎖（Wake-up Replay Guard）：** 系統復工時以「已分配空間」為分母檢測假死比例（排除冷啟動期未分配之 `NULL` 空間）；當全腦空位佔比 $> 60\%$ 或已分配核心骨幹假死比例 $> 40\%$ 時，自動鎖死新資訊寫入，強制先執行舊公理重播喚醒至骨幹活躍率 $\ge 85\%$ 方解鎖。

### 四階段生命週期消融實驗數據（對照組：靜態線性補零架構）

* **線上互動模擬器（Interactive Sandbox）：** [點擊開啟 GitHub Pages 突觸動力學即時模擬器](https://openthenis.github.io/cortical-hexagonal-topology/synaptic_dynamics_demo.html)

| 生命週期測試階段 | 有效活躍路徑 ($W \neq 0$) | 全腦偽權重空位佔比 | 已分配核心骨幹存活率 | 累計原地復活 | 有效算力轉化率<br>*(雙鏡像引擎 vs. 靜態補零)* | 動力學物理意義 |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **1. 成長期（知識湧入）** | `298 / 1000` | `17.7%` | **`100.0%`** | `0 次` | **`82%` vs. `40%`** | 預備池低通濾波攔截 `99.6%` 白雜訊，徹底消除死零陷阱。 |
| **2. 成熟穩態（平衡代謝）** | `159 / 1000` | `56.2%` | `51.1%` | `1,610 次` | **`44%` vs. `8%`** | 收斂至自穩定熱力學吸引子（總規模鎖死零膨脹，持續換血）。 |
| **3. 深度老化（停止刺激）** | `8 / 1000` | `97.8%` | `2.7%` | `24 次` | `2%` vs. `5%` | 進入極致節能休眠態，核心骨幹轉入假死待機緩衝池。 |
| **4. 復工防洗牌重播閉環** | **`272 / 1000`** | **`24.9%`** | **`87.2%`** | **`255 次`** | **`75%` vs. `5%`** | 觸發 Replay Guard 自動攔截新書，約 `100` 週期完成喚醒並自動解鎖。 |

---

> **結語**：大腦皮質並非隨機生長的細胞團，而是一部將「**離散六角密排晶格**」、「**球面歪甕摺疊幾何**」與「**小世界富人俱樂部路由**」三者融為一體的物理計算機。結構即演算法，空間即智慧。
