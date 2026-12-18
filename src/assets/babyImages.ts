// baby_월번호.확장자 파일을 public 폴더에 저장하고 해당 개월에 연결합니다.
export const defaultBabyPhotos: Record<number, { src: string; name: string }> = {
  1: { src: './baby_01.png', name: 'baby_01.png' },
  2: { src: './baby_02.png', name: 'baby_02.png' },
}

// 개월별 카드에 표시할 짧은 문구입니다.
export const babyMemories: Record<number, string> = {
  1: '우리에게 찾아온 행복',
  2: '너를 알아가는 시간',
  3: '조금씩 자라는 설렘',
  4: '함께 쌓아가는 하루',
  5: '기다림도 소중한 추억',
  6: '한 뼘 더 가까워진 우리',
  7: '너를 위한 작은 준비',
  8: '만날 날을 그리며',
  9: '두근두근, 곧 만나자',
  10: '함께 시작할 새로운 이야기',
}
