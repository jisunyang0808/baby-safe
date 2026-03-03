import { RecallItem, Ingredient, StatData } from "../types";

export const recallData: RecallItem[] = [
  {
    id: "1",
    productName: "유아용 실리콘 젖병",
    brand: "베이비드림",
    category: "젖병/식기",
    reason: "BPA 기준치 초과 검출",
    date: "2024-12-15",
    severity: "high",
    source: "한국소비자원",
    details:
      "해당 제품에서 환경호르몬 BPA가 기준치의 2배 이상 검출되어 긴급 리콜 조치되었습니다.",
  },
  {
    id: "2",
    productName: "아기 물티슈 순한결",
    brand: "클린베이비",
    category: "화장품/세제",
    reason: "메틸이소치아졸리논(MIT) 함유",
    date: "2024-11-28",
    severity: "medium",
    source: "식품의약품안전처",
    details:
      "피부 알레르기 유발 가능성이 있는 방부제 MIT가 검출되어 자진 리콜합니다.",
  },
  {
    id: "3",
    productName: "원목 딸랑이 세트",
    brand: "자연놀이",
    category: "장난감",
    reason: "소형 부품 질식 위험",
    date: "2024-11-20",
    severity: "high",
    source: "국가기술표준원",
    details:
      "작은 부품이 분리될 수 있어 36개월 미만 영유아에게 질식 위험이 있습니다.",
  },
  {
    id: "4",
    productName: "유아용 자외선 차단제",
    brand: "순수맘",
    category: "화장품/세제",
    reason: "표시 성분과 실제 성분 불일치",
    date: "2024-10-30",
    severity: "low",
    source: "식품의약품안전처",
    details:
      "제품 라벨에 표시된 성분과 실제 함유 성분이 다르게 확인되었습니다.",
  },
  {
    id: "5",
    productName: "접이식 유아 침대 가드",
    brand: "세이프슬립",
    category: "가구/침구",
    reason: "구조적 결함으로 인한 추락 위험",
    date: "2024-10-15",
    severity: "high",
    source: "한국소비자원",
    details:
      "고정 장치가 불안정하여 사용 중 접힐 수 있어 영유아 추락 위험이 있습니다.",
  },
  {
    id: "6",
    productName: "유아 레깅스 3종 세트",
    brand: "코튼키즈",
    category: "의류",
    reason: "폼알데히드 기준 초과",
    date: "2024-09-25",
    severity: "medium",
    source: "국가기술표준원",
    details:
      "섬유 제품에서 폼알데히드가 안전 기준치를 초과하여 검출되었습니다.",
  },
];

export const ingredientData: Ingredient[] = [
  {
    id: "1",
    name: "BPA (Bisphenol A)",
    nameKr: "비스페놀 A",
    riskLevel: "high",
    description:
      "내분비계 교란물질로, 호르몬 균형을 방해할 수 있습니다. 특히 영유아에게 더 큰 위험이 있습니다.",
    regulations:
      "젖병, 컵 등 영유아 식기류에서 사용 금지 (EU, 한국)",
    commonProducts: ["젖병", "플라스틱 식기", "캔 내부 코팅"],
  },
  {
    id: "2",
    name: "Phthalates",
    nameKr: "프탈레이트",
    riskLevel: "high",
    description:
      "플라스틱 유연제로 사용되며, 생식계 발달에 영향을 줄 수 있습니다.",
    regulations:
      "어린이용 장난감에서 DEHP, DBP, BBP 사용 금지",
    commonProducts: ["PVC 장난감", "비닐 매트", "일부 화장품"],
  },
  {
    id: "3",
    name: "Formaldehyde",
    nameKr: "폼알데히드",
    riskLevel: "medium",
    description:
      "피부 자극 및 알레르기를 유발할 수 있으며, 발암 물질로 분류됩니다.",
    regulations: "의류 75mg/kg 이하, 영유아 의류 20mg/kg 이하",
    commonProducts: ["의류", "침구", "가구"],
  },
  {
    id: "4",
    name: "MIT (Methylisothiazolinone)",
    nameKr: "메틸이소치아졸리논",
    riskLevel: "medium",
    description:
      "방부제로 사용되며 피부 알레르기 및 접촉성 피부염을 유발할 수 있습니다.",
    regulations:
      "유아용 물티슈 등 닦아내지 않는 제품에서 사용 금지",
    commonProducts: ["물티슈", "세정제", "샴푸"],
  },
  {
    id: "5",
    name: "Lead",
    nameKr: "납",
    riskLevel: "high",
    description:
      "신경계 발달에 영향을 미치며, 소량이라도 영유아에게 유해합니다.",
    regulations: "어린이 제품 90ppm 이하 (한국, 미국 CPSIA)",
    commonProducts: ["페인트", "일부 장난감", "저가 액세서리"],
  },
];

export const statData: StatData[] = [
  { label: "이번 달 리콜", value: 12, change: 3 },
  { label: "위험 등급", value: 5, change: -1 },
  { label: "모니터링 제품", value: 1243 },
  { label: "안전 인증 제품", value: 856, change: 24 },
];
