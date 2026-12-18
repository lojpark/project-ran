export const travelMap = { src: './travel/travel.svg', width: 663, height: 995 }

export type TravelRegion = {
  id: string
  name: string
  province: string
  src: string
  bounds: { x: number; y: number; width: number; height: number }
}

// 현재 지도(/travel/travel.svg)의 좌표와 원본 PNG의 투명 여백을 반영한 배치 범위입니다.
export const travelRegions: TravelRegion[] = [
  {
    id: 'suwon',
    name: '수원',
    province: '경기도',
    src: './travel/magnets-thin/suwon.png',
    bounds: { x: 186.62945, y: 260.46974, width: 66.78875, height: 59.91905 },
  },
  {
    id: 'seoul',
    name: '서울',
    province: '서울특별시',
    src: './travel/magnets-thin/seoul.png',
    bounds: { x: 136.63925, y: 187.72266, width: 83.4236, height: 61.85264 },
  },
  {
    id: 'incheon',
    name: '인천',
    province: '인천광역시',
    src: './travel/magnets-thin/incheon.png',
    bounds: { x: 52.58378, y: 156.94577, width: 101.75976, height: 119.56771 },
  },
  {
    id: 'boryeong',
    name: '보령',
    province: '충청남도',
    src: './travel/magnets-thin/boryeong.png',
    bounds: { x: 82.32688, y: 431.44425, width: 46.20226, height: 71.44849 },
  },
  {
    id: 'daejeon',
    name: '대전',
    province: '대전광역시',
    src: './travel/magnets-thin/daejeon.png',
    bounds: { x: 220.88389, y: 439.42882, width: 52.15772, height: 59.4598 },
  },
  {
    id: 'gangneung',
    name: '강릉',
    province: '강원특별자치도',
    src: './travel/magnets-thin/gangneung.png',
    bounds: { x: 435.56037, y: 144.2377, width: 92.07658, height: 84.25007 },
  },
  {
    id: 'geumsan',
    name: '금산',
    province: '충청남도',
    src: './travel/magnets-thin/geumsan.png',
    bounds: { x: 229.64393, y: 487.56691, width: 56.7721, height: 54.74453 },
  },
  {
    id: 'goseong',
    name: '고성',
    province: '강원특별자치도',
    src: './travel/magnets-thin/goseong.png',
    bounds: { x: 368.50967, y: 9.33991, width: 74.98067, height: 74.23086 },
  },
  {
    id: 'muju',
    name: '무주',
    province: '전북특별자치도',
    src: './travel/magnets-thin/muju.png',
    bounds: { x: 263.51537, y: 522.62187, width: 69.36199, height: 62.42579 },
  },
  {
    id: 'sokcho',
    name: '속초',
    province: '강원특별자치도',
    src: './travel/magnets-thin/sokcho.png',
    bounds: { x: 396.34837, y: 66.69801, width: 57.97045, height: 56.72823 },
  },
  {
    id: 'hongcheon',
    name: '홍천',
    province: '강원특별자치도',
    src: './travel/magnets-thin/hongcheon.png',
    bounds: { x: 294.79336, y: 143.70515, width: 146.03622, height: 79.58974 },
  },
  {
    id: 'jeongseon',
    name: '정선',
    province: '강원특별자치도',
    src: './travel/magnets-thin/jeongseon.png',
    bounds: { x: 429.6092, y: 219.91381, width: 69.7318, height: 85.42146 },
  },
  {
    id: 'pohang',
    name: '포항',
    province: '경상북도',
    src: './travel/magnets-thin/pohang.png',
    bounds: { x: 516.08113, y: 471.26835, width: 106.23071, height: 100.61566 },
  },
  {
    id: 'pyeongchang',
    name: '평창',
    province: '강원특별자치도',
    src: './travel/magnets-thin/pyeongchang.png',
    bounds: { x: 385.33153, y: 166.66829, width: 84.64647, height: 115.36105 },
  },
  {
    id: 'yeosu',
    name: '여수',
    province: '전라남도',
    src: './travel/magnets-thin/yeosu.png',
    bounds: { x: 260.64706, y: 761.48529, width: 54.90196, height: 59.29412 },
  },
  {
    id: 'yongin',
    name: '용인',
    province: '경기도',
    src: './travel/magnets-thin/yongin.png',
    bounds: { x: 229.31157, y: 262.32967, width: 56.17624, height: 63.67978 },
  },
  {
    id: 'chilgok',
    name: '칠곡',
    province: '경상북도',
    src: './travel/magnets-thin/chilgok.png',
    bounds: { x: 394.65217, y: 510.73913, width: 60.86957, height: 55.95652 },
  },
  {
    id: 'gyeryong',
    name: '계룡',
    province: '충청남도',
    src: './travel/magnets-thin/gyeryong.png',
    bounds: { x: 193.32016, y: 455.34566, width: 43.17802, height: 51.5669 },
  },
  {
    id: 'okcheon',
    name: '옥천',
    province: '충청북도',
    src: './travel/magnets-thin/okcheon.png',
    bounds: { x: 257.93316, y: 450.68868, width: 71.90776, height: 53.72537 },
  },
  {
    id: 'yangju',
    name: '양주',
    province: '경기도',
    src: './travel/magnets-thin/yangju.png',
    bounds: { x: 161.67936, y: 141.74928, width: 47.77781, height: 61.05322 },
  },
  {
    id: 'yeongdong',
    name: '영동',
    province: '충청북도',
    src: './travel/magnets-thin/yeongdong.png',
    bounds: { x: 277.40914, y: 473.728, width: 79.93171, height: 65.88657 },
  },
  {
    id: 'yeongju',
    name: '영주',
    province: '경상북도',
    src: './travel/magnets-thin/yeongju.png',
    bounds: { x: 421.19953, y: 314.11514, width: 58.51735, height: 85.30994 },
  },
]
