export type BannerCaption = {
  eyebrow?: string
  title: string
  subtitle?: string
  description?: string
}

export type StoryPhoto = {
  src: string
  alt: string
  objectPosition?: string
  type?: 'image' | 'video'
  poster?: string
  playbackSrc?: string
}

export type BannerImage = {
  src: string
  alt: string
  caption?: BannerCaption
  // Remove this flag when replacing a composed banner with its original photo.
  hasEmbeddedText?: boolean
  story?: {
    memo?: string
    photos?: StoryPhoto[]
  }
}

export const placeholderImages: BannerImage[] = [
  {
    src: './main_01.png',
    alt: '두 사람이 함께 찍은 사진이 담긴 커플 등록증서',
    caption: {
      eyebrow: '01',
      title: 'JANUARY',
      subtitle: 'Another Year Together',
      description: '함께 맞이하는 또 하나의 새로운 시작',
    },
    story: {
      photos: [
        { src: './main_sub_01_01.jpeg', alt: '1월의 추억, 첫 번째 사진' },
        { src: './main_sub_01_02.jpeg', alt: '1월의 추억, 두 번째 사진' },
        { src: './main_sub_01_03.jpeg', alt: '1월의 추억, 세 번째 사진' },
      ],
    },
  },
  {
    src: './main_02.jpeg',
    alt: '2번 배너 사진',
    caption: {
      eyebrow: '02',
      title: 'FEBRUARY',
      subtitle: 'Our First Costco Date',
      description: '첫 코스트코 나들이, 피자 한 조각의 행복',
    },
  },
  {
    src: './main_03.png',
    alt: '행궁동 성곽 앞에서 함께 찍은 사진',
    hasEmbeddedText: true,
    caption: {
      eyebrow: '03',
      title: 'MARCH',
      subtitle: 'Spring in Haenggung-dong',
      description: '따뜻한 햇살과 함께 시작된 봄',
    },
    story: {
      photos: [
        { src: './main_sub_03_01.jpeg', alt: '3월의 추억, 첫 번째 사진' },
        { src: './main_sub_03_02.jpeg', alt: '3월의 추억, 두 번째 사진' },
        { src: './main_sub_03_03.jpeg', alt: '3월의 추억, 세 번째 사진' },
        { src: './main_sub_03_04.jpeg', alt: '3월의 추억, 네 번째 사진' },
        { src: './main_sub_03_05.jpeg', alt: '3월의 추억, 다섯 번째 사진' },
      ],
    },
  },
  {
    src: './main_04.png',
    alt: '벚꽃이 핀 캠핑장에서 함께한 밤',
    hasEmbeddedText: true,
    caption: {
      eyebrow: '04',
      title: 'APRIL',
      subtitle: 'Cherry Blossom Camping',
      description: '벚꽃 아래에서 보낸 2박 3일',
    },
    story: {
      photos: [
        { src: './main_sub_04_01.jpeg', alt: '4월의 추억, 첫 번째 사진' },
        { src: './main_sub_04_02.jpeg', alt: '4월의 추억, 두 번째 사진' },
        { src: './main_sub_04_03.jpeg', alt: '4월의 추억, 세 번째 사진' },
        { src: './main_sub_04_04.jpeg', alt: '4월의 추억, 네 번째 사진' },
        { src: './main_sub_04_05.jpeg', alt: '4월의 추억, 다섯 번째 사진' },
        { src: './main_sub_04_06.jpeg', alt: '4월의 추억, 여섯 번째 사진' },
        { src: './main_sub_04_07.jpeg', alt: '4월의 추억, 일곱 번째 사진' },
        { src: './main_sub_04_08.jpeg', alt: '4월의 추억, 여덟 번째 사진' },
        { src: './main_sub_04_09.jpeg', alt: '4월의 추억, 아홉 번째 사진' },
      ],
    },
  },
  {
    src: './main_05.jpeg',
    alt: '행복이와 함께하는 특별한 두 번째 결혼기념일',
    caption: {
      eyebrow: '05',
      title: 'MAY',
      subtitle: 'Our 2nd Wedding Anniversary',
      description: '행복이와 함께하는 특별한 결혼기념일',
    },
  },
  {
    src: './main_06.png',
    alt: '6번 배너 사진',
    caption: {
      eyebrow: '06',
      title: 'JUNE',
      subtitle: 'The Birth of RANcasso',
      description: '피카소를 능가할 천재화가, 란카소의 탄생',
    },
  },
  {
    src: './main_07.png',
    alt: '7번 배너 사진',
    caption: {
      eyebrow: '07',
      title: 'JULY',
      subtitle: 'Summer Love',
      description: '한여름에도 달달한 우리',
    },
  },
  {
    src: './main_08.png',
    alt: '8번 배너 사진',
    caption: {
      eyebrow: '08',
      title: 'AUGUST',
      subtitle: 'A Midsummer Night in Suwon',
      description: '빛으로 물든 행궁동, 함께 걸었던 여름밤',
    },
  },
  {
    src: './main_09.png',
    alt: '9번 배너 사진',
    caption: {
      eyebrow: '09',
      title: 'SEPTEMBER',
      subtitle: 'Our Little Babymoon',
      description: '푸른  바다와 행복이, 셋은 처음인 강릉!',
    },
    story: {
      photos: [
        { src: './main_sub_09_01.jpeg', alt: '9월의 추억, 커튼과 가랜드로 꾸민 차박 공간' },
        { src: './main_sub_09_02.jpeg', alt: '9월의 추억, 함께 즐긴 오락실 게임' },
        { src: './main_sub_09_03.jpeg', alt: '9월의 추억, 함께한 아침 식사' },
        { src: './main_sub_09_04.mp4', alt: '9월의 추억, 네 번째 기록 영상', type: 'video', poster: './media/main_sub_09_04.jpg', playbackSrc: './media/main_sub_09_04.mp4' },
        { src: './main_sub_09_05.mp4', alt: '9월의 추억, 다섯 번째 기록 영상', type: 'video', poster: './media/main_sub_09_05.jpg', playbackSrc: './media/main_sub_09_05.mp4' },
      ],
    },
  },
  {
    src: './main_10.jpeg',
    alt: '10번 배너 사진',
    caption: {
      eyebrow: '10',
      title: 'OCTOBER',
      subtitle: 'A Magical Halloween',
      description: '마법과 추억으로 가득했던 미리할로윈',
    },
  },
  {
    src: './main_11.jpeg',
    alt: '11번 배너 사진',
    caption: {
      eyebrow: '11',
      title: 'NOVEMBER',
      subtitle: 'Waiting for Our Little Miracle',
      description: '행복이를 만나기 전, 가장아름다운 기다림',
    },
  },
  {
    src: './main_12.jpeg',
    alt: '12번 배너 사진',
    caption: {
      eyebrow: '12',
      title: 'DECEMBER',
      subtitle: 'Our Christmas Wish',
      description: '반짝이는 크리스마스 트리 아래, 행복이를 기다리며',
    },
  },
]

/*
교체 방법:
- 위 배열의 `src` 12개를 "원하는 이미지 URL 12개"로 바꾸면 끝입니다.
- alt는 이미지 설명(선택)이고, 필요 없으면 placeholder처럼 둬도 됩니다.
- caption의 eyebrow/title/subtitle/description으로 HTML 문구를 수정합니다.
- story.memo와 story.photos에 별도 한 줄 메모와 서브 사진을 넣을 수 있습니다.
  파일명은 public/main_sub_월_사진순서.확장자 형식입니다.
  예: main_sub_01_01.jpeg = 1월 첫 번째 사진. 사진 순서대로 photos에 등록합니다.
  등록한 사진 수만큼 PC에서는 최대 10장, 모바일에서는 앞의 3장까지 표시합니다.
  빈자리를 추가하지 않습니다.
  생략하면 그달의 대표 사진 세 장면과 caption.description을 사용합니다.
- 앨범 페이지는 대표 사진 원본을 맨 먼저, 서브 사진 전체를 번호 순서대로 표시합니다.
- 영상은 type: 'video'로 등록하고 poster에 미리보기 이미지를 지정합니다.
  playbackSrc로 브라우저용 재생 파일을 지정할 수 있으며 src 원본은 그대로 보관합니다.
- 기존 합성 이미지에는 hasEmbeddedText: true로 문구 중복을 방지합니다.
  글자 없는 원본 사진으로 src를 바꾼 뒤 이 표시를 제거하면 HTML 문구와
  CSS 하단 그라데이션이 함께 표시됩니다.
*/

