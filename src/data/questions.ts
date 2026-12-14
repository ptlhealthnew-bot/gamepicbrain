export type GameMode = 'observation' | 'memory';

export type PuzzleCategory = 'ผลไม้' | 'ดอกไม้' | 'สิ่งของ' | 'รูปทรงเรขาคณิต';

export type ArtworkVariant = 'exact' | 'decoyA' | 'decoyB';

export type ArtworkId =
  | 'apple'
  | 'sunflower'
  | 'teapot'
  | 'star_circle'
  | 'orange'
  | 'clock'
  | 'lotus'
  | 'watermelon'
  | 'triangles'
  | 'umbrella'
  | 'grapes'
  | 'rose'
  | 'coffee_cup'
  | 'checker'
  | 'pineapple'
  | 'blue_flower'
  | 'house'
  | 'hexagon'
  | 'tulip'
  | 'target_rings';

export interface PuzzleQuestion {
  id: number;
  artworkId: ArtworkId;
  title: string;
  category: PuzzleCategory;
  hintClue: string;
}

export interface ShuffledOption {
  variant: ArtworkVariant;
  isCorrect: boolean;
}

export const MEMORY_PREVIEW_SECONDS = 4;

export const PUZZLE_QUESTIONS: PuzzleQuestion[] = [
  {
    id: 1,
    artworkId: 'apple',
    title: 'แอปเปิลแดง',
    category: 'ผลไม้',
    hintClue: 'สังเกตจำนวนใบไม้และทิศทางของก้าน',
  },
  {
    id: 2,
    artworkId: 'sunflower',
    title: 'ดอกทานตะวัน',
    category: 'ดอกไม้',
    hintClue: 'สังเกตจำนวนใบไม้และสีเกสรตรงกลาง',
  },
  {
    id: 3,
    artworkId: 'teapot',
    title: 'กาน้ำชาลายจุด',
    category: 'สิ่งของ',
    hintClue: 'สังเกตด้านของพวยกาและลายจุดบนตัวกา',
  },
  {
    id: 4,
    artworkId: 'star_circle',
    title: 'ดาวในวงกลม',
    category: 'รูปทรงเรขาคณิต',
    hintClue: 'สังเกตจำนวนแฉกของดาวและสีพื้นหลัง',
  },
  {
    id: 5,
    artworkId: 'orange',
    title: 'ส้มสีทอง',
    category: 'ผลไม้',
    hintClue: 'สังเกตสีของผลส้มและจำนวนใบด้านบน',
  },
  {
    id: 6,
    artworkId: 'clock',
    title: 'นาฬิกาปลุก',
    category: 'สิ่งของ',
    hintClue: 'สังเกตเข็มนาฬิกาและสีของกระดิ่งด้านบน',
  },
  {
    id: 7,
    artworkId: 'lotus',
    title: 'ดอกบัว',
    category: 'ดอกไม้',
    hintClue: 'สังเกตสีกลีบดอกบัวและรอยเว้าของใบบัว',
  },
  {
    id: 8,
    artworkId: 'watermelon',
    title: 'แตงโมผ่าซีก',
    category: 'ผลไม้',
    hintClue: 'สังเกตสีเนื้อแตงโมและจำนวนเมล็ด',
  },
  {
    id: 9,
    artworkId: 'triangles',
    title: 'สามเหลี่ยมซ้อน',
    category: 'รูปทรงเรขาคณิต',
    hintClue: 'สังเกตทิศทางของสามเหลี่ยมและสีด้านใน',
  },
  {
    id: 10,
    artworkId: 'umbrella',
    title: 'ร่มกันฝน',
    category: 'สิ่งของ',
    hintClue: 'สังเกตแถบสีบนร่มและปลายด้ามจับ',
  },
  {
    id: 11,
    artworkId: 'grapes',
    title: 'พวงองุ่น',
    category: 'ผลไม้',
    hintClue: 'สังเกตสีของผลองุ่นและตำแหน่งใบไม้',
  },
  {
    id: 12,
    artworkId: 'rose',
    title: 'ดอกกุหลาบ',
    category: 'ดอกไม้',
    hintClue: 'สังเกตสีดอกกุหลาบ ใบไม้ และหนามบนก้าน',
  },
  {
    id: 13,
    artworkId: 'coffee_cup',
    title: 'ถ้วยกาแฟอุ่น ๆ',
    category: 'สิ่งของ',
    hintClue: 'สังเกตด้านของหูถ้วยและลวดลายตรงกลาง',
  },
  {
    id: 14,
    artworkId: 'checker',
    title: 'ตารางสี 4 ช่อง',
    category: 'รูปทรงเรขาคณิต',
    hintClue: 'สังเกตตำแหน่งของสีทั้ง 4 ช่อง',
  },
  {
    id: 15,
    artworkId: 'pineapple',
    title: 'สับปะรด',
    category: 'ผลไม้',
    hintClue: 'สังเกตจำนวนใบจุกด้านบนและลายบนเปลือก',
  },
  {
    id: 16,
    artworkId: 'blue_flower',
    title: 'ดอกไม้ 5 กลีบ',
    category: 'ดอกไม้',
    hintClue: 'สังเกตจำนวนกลีบและรูปทรงของกลีบดอก',
  },
  {
    id: 17,
    artworkId: 'house',
    title: 'บ้านหลังน้อย',
    category: 'สิ่งของ',
    hintClue: 'สังเกตตำแหน่งปล่องไฟและสีหลังคา',
  },
  {
    id: 18,
    artworkId: 'hexagon',
    title: 'หกเหลี่ยมลายแถบ',
    category: 'รูปทรงเรขาคณิต',
    hintClue: 'สังเกตทิศทางของแถบสีขาวและสีพื้น',
  },
  {
    id: 19,
    artworkId: 'tulip',
    title: 'ดอกทิวลิป',
    category: 'ดอกไม้',
    hintClue: 'สังเกตสีกลีบดอก รูปร่างยอดดอก และใบไม้',
  },
  {
    id: 20,
    artworkId: 'target_rings',
    title: 'วงแหวน 3 ชั้น',
    category: 'รูปทรงเรขาคณิต',
    hintClue: 'สังเกตลำดับสีจากวงนอกเข้าสู่วงใน',
  },
];

export const PRAISE_MESSAGES = [
  'เก่งมากครับ/ค่ะ! ตอบถูกต้องแล้ว',
  'ยอดเยี่ยมเลย! สายตาเฉียบคมมาก',
  'ถูกต้องครับ/ค่ะ! สังเกตได้แม่นยำมาก',
  'เก่งจริง ๆ! จำรายละเอียดได้ครบถ้วน',
  'เยี่ยมมากครับ/ค่ะ! ไปต่อกันเลย',
];

export const ENCOURAGEMENT_MESSAGES = [
  'เกือบถูกแล้วครับ/ค่ะ ลองดูภาพอื่นอีกทีนะ',
  'ไม่เป็นไรครับ/ค่ะ ใจเย็น ๆ ลองสังเกตรายละเอียดดูใหม่',
  'ยังไม่ตรงครับ/ค่ะ ลองเลือกภาพที่เหลือดูนะครับ/คะ',
  'ลองเพ่งมองจุดเล็ก ๆ อีกนิดนะครับ/คะ คุณทำได้แน่นอน',
];

export function createShuffledOptions(): ShuffledOption[] {
  const variants: ArtworkVariant[] = ['exact', 'decoyA', 'decoyB'];
  for (let i = variants.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [variants[i], variants[j]] = [variants[j], variants[i]];
  }
  return variants.map((variant) => ({
    variant,
    isCorrect: variant === 'exact',
  }));
}
