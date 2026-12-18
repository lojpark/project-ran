export type MilestoneIcon = 'heart' | 'rings' | 'home' | 'stroller'

type Milestone = {
  date: string
  title: string
  description: string
  icon: MilestoneIcon
}

export const milestones: Milestone[] = [
  { date: '2022-01-01', title: '첫 만남', description: '우리의 이야기가 시작된 날', icon: 'heart' },
  { date: '2024-05-25', title: '결혼', description: '평생을 함께하기로 약속한 날', icon: 'rings' },
  { date: '2026-02-13', title: '첫 보금자리', description: '우리만의 공간에서 시작된 새로운 일상', icon: 'home' },
  { date: '2026-12-18', title: '행복이의 탄생', description: '둘에서 셋으로, 더 커진 우리의 행복', icon: 'stroller' },
]
