/* ============================================================
   玉米蛇型態圖鑑資料庫 / Corn Snake Morph Database
   ------------------------------------------------------------
   type 對應遺傳模式 / inheritance pattern:
     "recessive"     隱性
     "dominant"      顯性
     "incomplete"    不完全顯性／共顯性 (incomplete / co-dominant)
     "polygenic"     多基因／選育系 (polygenic / selectively bred line)
     "combo"         複合基因型 (combination of two+ genes)
   ============================================================ */

const MORPHS = [
  {
    id: "normal",
    category: "base",
    type: "wild",
    en: "Normal (Wild Type)",
    zh: "野生型",
    aka: "Classic Corn Snake",
    locus: "—",
    genotype: "+/+",
    descEn: "The unmodified wild-type coloration: a tan to orange-brown base overlaid with reddish-brown, black-edged saddles. Every named morph below is described relative to this baseline.",
    descZh: "未經修飾的野生原色：黃褐至橙褐色底色，搭配紅棕色、黑邊的鞍狀斑紋。下方所有型態皆以此為比較基準。"
  },

  /* ---------------- 單基因隱性 Single-gene recessive ---------------- */
  {
    id: "amelanistic",
    category: "single",
    type: "recessive",
    en: "Amelanistic (Amel)",
    zh: "阿米（紅化）",
    aka: "Red Albino",
    locus: "Amel",
    genotype: "amel/amel",
    descEn: "Lacks black (melanin) pigment entirely. Red and orange tones intensify while the snake appears to have red or pink eyes. One of the very first corn snake morphs ever established, and the building block for many combo morphs.",
    descZh: "完全缺乏黑色素，紅色與橙色因此更為鮮豔，眼睛呈紅色或粉紅色。是玉米蛇最早被固定的基因之一，也是許多複合型態的基礎。"
  },
  {
    id: "anerythristic",
    category: "single",
    type: "recessive",
    en: "Anerythristic (Anery / Type A)",
    zh: "安尼（黑化／去紅色素）",
    aka: "Black Albino",
    locus: "Anery A",
    genotype: "anery/anery",
    descEn: "Removes red/orange pigment, leaving a grayscale snake patterned in black, gray and white. Often nicknamed the 'black albino' even though true albinism isn't present.",
    descZh: "去除紅色與橙色色素，使蛇呈現黑、灰、白的灰階配色。常被稱為「黑化版阿米」，但其實並非真正的白化。"
  },
  {
    id: "charcoal",
    category: "single",
    type: "recessive",
    en: "Charcoal",
    zh: "碳黑",
    aka: "Anerythristic Type B",
    locus: "Anery B",
    genotype: "charcoal/charcoal",
    descEn: "A second, separate anerythristic-type gene. Removes red pigment but leaves more brown/gray tone than Anery A, with saddles that darken further with age.",
    descZh: "另一個獨立的去紅色素基因。同樣去除紅色色素，但保留較多棕灰色調，且鞍斑會隨年齡增長而加深。"
  },
  {
    id: "caramel",
    category: "single",
    type: "recessive",
    en: "Caramel",
    zh: "焦糖",
    aka: "",
    locus: "Caramel",
    genotype: "caramel/caramel",
    descEn: "Replaces black pigment with a warm tan/gold, leaving golden-yellow to caramel-brown tones and dark amber eyes.",
    descZh: "以溫暖的棕黃色取代黑色素，呈現金黃至焦糖棕的體色，眼睛則呈深琥珀色。"
  },
  {
    id: "lavender",
    category: "single",
    type: "recessive",
    en: "Lavender",
    zh: "薰衣草",
    aka: "",
    locus: "Lavender",
    genotype: "lav/lav",
    descEn: "Mutes both red and black pigment production, producing a soft pinkish-gray to lilac base color, often most pastel as a hatchling.",
    descZh: "同時抑制紅色與黑色素的形成，呈現柔和的粉灰至淺紫色，幼體時期顏色通常最為粉嫩。"
  },
  {
    id: "hypomelanistic",
    category: "single",
    type: "recessive",
    en: "Hypomelanistic (Hypo)",
    zh: "海波（低黑色素）",
    aka: "",
    locus: "Hypo",
    genotype: "hypo/hypo",
    descEn: "Reduces (but does not remove) black pigment, brightening the overall pattern and giving the snake pink-toned, unpigmented belly scales — a quick field clue used by breeders.",
    descZh: "減少（但不完全去除）黑色素，使整體圖案更明亮，腹部鱗片也因此偏粉色、無黑色素沉著——這是育種者常用來辨識的特徵。"
  },
  {
    id: "diffused",
    category: "single",
    type: "recessive",
    en: "Diffused",
    zh: "擴散",
    aka: "",
    locus: "Diffused",
    genotype: "dif/dif",
    descEn: "Causes pattern elements to bleed and merge into one another, especially noticeable on the belly checkering, which fuses into solid bands.",
    descZh: "使花紋彼此融合滲透，最明顯之處在於腹部原本棋盤狀的斑點會融合成連續的橫帶。"
  },
  {
    id: "motley",
    category: "single",
    type: "recessive",
    en: "Motley",
    zh: "摩特利",
    aka: "",
    locus: "Motley",
    genotype: "mot/mot",
    descEn: "Replaces the normal saddle pattern with a connected, often striped or blotched chain-like pattern, and removes the belly checkering.",
    descZh: "將原本一節一節的鞍狀斑紋改為相連的鏈狀或塊狀花紋，並去除腹部的棋盤格斑點。"
  },
  {
    id: "stripe",
    category: "single",
    type: "recessive",
    en: "Stripe",
    zh: "條紋",
    aka: "",
    locus: "Stripe",
    genotype: "stripe/stripe",
    descEn: "Collapses the saddle pattern into two (or four) unbroken stripes running the length of the body.",
    descZh: "將鞍狀斑紋收束成沿著身體延伸的二條（或四條）連續直紋。"
  },
  {
    id: "palmetto",
    category: "single",
    type: "recessive",
    en: "Palmetto",
    zh: "帕米托",
    aka: "",
    locus: "Palmetto",
    genotype: "palm/palm",
    descEn: "An extreme, patternless-leaning trait combined with Amelanistic in its founding line: produces white to pale-yellow snakes with scattered, broken flecks of pattern rather than full saddles.",
    descZh: "為一種極端的去花紋傾向基因，最初與阿米基因組合固定：呈現近乎全白至淺黃的體色，僅殘留零星破碎的斑點而非完整鞍斑。"
  },

  /* ---------------- 顯性 / 不完全顯性 Dominant / incomplete ---------------- */
  {
    id: "sunkissed",
    category: "single",
    type: "dominant",
    en: "Sunkissed",
    zh: "陽光",
    aka: "",
    locus: "Sunkissed",
    genotype: "Sk/+",
    descEn: "A dominant trait that brightens and warms the base color, often paired with a distinctive orange blush on the head, even in a single copy.",
    descZh: "顯性基因，只需一份基因即可表現，會使底色更明亮溫暖，頭部常出現特徵性的橙色暈染。"
  },
  {
    id: "tessera",
    category: "single",
    type: "incomplete",
    en: "Tessera",
    zh: "馬賽克",
    aka: "Tessellated",
    locus: "Tessera",
    genotype: "Tes/+",
    descEn: "An incompletely dominant trait that breaks the saddle pattern into a fine, mosaic-like network of connected marks; the look intensifies (and the homozygous form is typically not viable) in double dose.",
    descZh: "不完全顯性基因，會把鞍狀斑紋打碎成細密相連的馬賽克狀網紋；雙顯性（同型）效果更強，但通常無法存活。"
  },

  /* ---------------- 多基因／選育系 Polygenic / selectively bred ---------------- */
  {
    id: "bloodred",
    category: "single",
    type: "polygenic",
    en: "Bloodred",
    zh: "血紅",
    aka: "",
    locus: "polygenic",
    genotype: "selectively bred",
    descEn: "Not a single simple-Mendelian gene but a selectively bred line: removes belly checkering (similarly to Diffused) and intensifies red pigment into a deep, almost pattern-fused brick-red.",
    descZh: "並非單一孟德爾基因，而是經長期選育固定的血系：去除腹部棋盤斑（效果類似擴散基因），並使紅色素加深至近乎磚紅色、花紋幾乎融合的程度。"
  },
  {
    id: "strawberry",
    category: "single",
    type: "polygenic",
    en: "Strawberry",
    zh: "草莓",
    aka: "",
    locus: "polygenic",
    genotype: "selectively bred",
    descEn: "A selectively bred, high-red line (often built on an Amelanistic or Bloodred base) prized for a clean, candy-pink to strawberry-red saturation with minimal pattern noise.",
    descZh: "經選育而成的高紅度血系（通常以阿米或血紅為基礎），以乾淨的糖果粉至草莓紅飽和度、花紋雜訊極少而受到喜愛。"
  },

  /* ---------------- 複合型態 Combo morphs ---------------- */
  {
    id: "ghost",
    category: "combo",
    type: "combo",
    en: "Ghost",
    zh: "幽靈",
    aka: "Hypo + Anery",
    locus: "Hypo + Anery A",
    genotype: "hypo/hypo ; anery/anery",
    descEn: "Combines Hypomelanistic with Anerythristic: a pale, washed-out, almost translucent gray-and-cream snake — the palest of the classic two-gene combos.",
    descZh: "結合海波與安尼基因：呈現極淡、近乎半透明的灰白色調，是經典雙基因組合中色彩最淺的一種。"
  },
  {
    id: "snow",
    category: "combo",
    type: "combo",
    en: "Snow",
    zh: "雪花",
    aka: "Amel + Anery",
    locus: "Amel + Anery A",
    genotype: "amel/amel ; anery/anery",
    descEn: "Combines Amelanistic with Anerythristic, removing both black and red/orange pigment to leave a nearly patternless white to pale-pink snake with red or pink eyes.",
    descZh: "結合阿米與安尼基因，同時去除黑色素與紅橙色素，呈現幾乎無花紋的白色至淡粉紅色蛇體,並有紅色或粉紅色眼睛。"
  },
  {
    id: "butter",
    category: "combo",
    type: "combo",
    en: "Butter",
    zh: "奶油",
    aka: "Amel + Caramel",
    locus: "Amel + Caramel",
    genotype: "amel/amel ; caramel/caramel",
    descEn: "Combines Amelanistic with Caramel for a rich butter-yellow to golden snake with warm amber eyes.",
    descZh: "結合阿米與焦糖基因，呈現濃郁的奶油黃至金黃色蛇體，搭配溫暖的琥珀色眼睛。"
  },
  {
    id: "opal",
    category: "combo",
    type: "combo",
    en: "Opal",
    zh: "蛋白石",
    aka: "Hypo + Lavender",
    locus: "Hypo + Lavender",
    genotype: "hypo/hypo ; lav/lav",
    descEn: "Combines Hypomelanistic with Lavender for an opalescent, soft pink-gray sheen unlike either parent gene alone.",
    descZh: "結合海波與薰衣草基因，呈現出單一基因都無法達到的、帶蛋白光澤的柔和粉灰色調。"
  },
  {
    id: "pewter",
    category: "combo",
    type: "combo",
    en: "Pewter",
    zh: "白鑞",
    aka: "Charcoal + Caramel",
    locus: "Charcoal + Caramel",
    genotype: "charcoal/charcoal ; caramel/caramel",
    descEn: "Combines Charcoal with Caramel: a soft gray-gold snake that looks like the metal it's named for, lacking the deep contrast of either parent gene.",
    descZh: "結合碳黑與焦糖基因，呈現柔和的灰金色調，少了單一基因原有的強烈對比，外觀如同其名所指的金屬光澤。"
  },
  {
    id: "terrazzo",
    category: "combo",
    type: "combo",
    en: "Terrazzo",
    zh: "磨石子",
    aka: "Motley + Stripe",
    locus: "Motley + Stripe",
    genotype: "mot/mot ; stripe/stripe",
    descEn: "Combines Motley with Stripe: the two pattern-altering genes interact to create an irregular, fragmented mix of stripes and blotches reminiscent of terrazzo flooring.",
    descZh: "結合摩特利與條紋基因：兩個影響花紋的基因交互作用，呈現出不規則、破碎的條紋與塊斑混合圖案，外觀類似磨石子地板。"
  }
];

/* 遺傳模式中英文標籤與說明 / inheritance-type labels */
const GENE_TYPES = {
  wild:       { en: "Wild Type",            zh: "野生型",        tag: "WT" },
  recessive:  { en: "Recessive",            zh: "隱性",          tag: "R"  },
  dominant:   { en: "Dominant",             zh: "顯性",          tag: "D"  },
  incomplete: { en: "Incomplete Dominant",  zh: "不完全顯性",     tag: "ID" },
  polygenic:  { en: "Polygenic / Bred Line",zh: "多基因／選育系", tag: "P"  },
  combo:      { en: "Combo (Double Gene)",  zh: "複合型態",       tag: "C"  }
};
