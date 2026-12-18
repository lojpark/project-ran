import { useRef, useState } from 'react'
import { TravelMap } from './TravelMap'

type Wish = { id: string; text: string; done: boolean }
type Memories = { notes: [string, string]; wishes: Wish[] }
const STORAGE_KEY = 'our-daily-album:shared-memories:v1'

function readMemories(): Memories {
  const empty: Memories = { notes: ['', ''], wishes: [] }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    if (!saved || typeof saved !== 'object') return empty
    const notes: [string, string] = [0, 1].map(index => (
      typeof saved.notes?.[index] === 'string' ? saved.notes[index].slice(0, 120) : ''
    )) as [string, string]
    const wishes = Array.isArray(saved.wishes) ? saved.wishes.filter((wish: unknown): wish is Wish => {
      if (!wish || typeof wish !== 'object') return false
      const item = wish as Partial<Wish>
      return typeof item.id === 'string' && typeof item.text === 'string' && typeof item.done === 'boolean'
    }) : []
    return { notes, wishes }
  } catch {
    return empty
  }
}

export function SharedMemories() {
  const [memories, setMemories] = useState(readMemories)
  const [newWish, setNewWish] = useState('')
  const [storageError, setStorageError] = useState('')
  const [message, setMessage] = useState('')
  const wishInputRef = useRef<HTMLInputElement>(null)
  const completed = memories.wishes.filter(wish => wish.done).length

  const save = (next: Memories, announcement: string) => {
    setMemories(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setStorageError('')
      setMessage(announcement)
    } catch {
      setStorageError('이 브라우저에 저장하지 못했어요. 작성한 내용은 현재 화면에서만 유지됩니다.')
      setMessage('')
    }
  }

  return (
    <section className="sharedMemories" id="shared-memories" aria-label="우리의 여행과 약속">
      <div className="sharedMemoriesGrid">
        <TravelMap />

        <section className="memoryPanel" aria-labelledby="bucket-list-title">
          <header className="memoryPanelHeader">
            <div>
              <h2 id="bucket-list-title">우리의 버킷리스트</h2>
              <p>함께라서 더 기대되는 내일.</p>
            </div>
            <span className="wishCount" aria-label={`${memories.wishes.length}개 중 ${completed}개 완료`}>{completed} / {memories.wishes.length}</span>
          </header>
          <div className="wishCard">
            <label className="wishProgressLabel" htmlFor="wish-progress">차곡차곡, 함께 이룬 소원</label>
            <progress id="wish-progress" className="wishProgress" value={completed} max={memories.wishes.length || 1} />
            {memories.wishes.length ? (
              <ul className="wishList">
                {memories.wishes.map(wish => (
                  <li className={wish.done ? 'wishDone' : ''} key={wish.id}>
                    <label>
                      <input type="checkbox" checked={wish.done} onChange={(event) => save({
                        ...memories,
                        wishes: memories.wishes.map(item => item.id === wish.id ? { ...item, done: event.target.checked } : item),
                      }, event.target.checked ? '함께 이룬 소원에 체크했어요.' : '완료 표시를 해제했어요.')} />
                      <span>{wish.text}</span>
                    </label>
                    <button className="wishDelete" type="button" aria-label={`${wish.text} 삭제`} onClick={() => save({
                      ...memories,
                      wishes: memories.wishes.filter(item => item.id !== wish.id),
                    }, '버킷리스트에서 삭제했어요.')}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="wishEmpty">
                <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="m18 5 4 8 9 1-6.5 6.5 1.5 9-8-4.5-8 4.5 1.5-9L5 14l9-1Z" /></svg>
                <p>우리의 첫 번째 소원을 기다리고 있어요.</p>
              </div>
            )}
            <form className="wishAdd" onSubmit={(event) => {
              event.preventDefault()
              const text = newWish.trim()
              if (!text) return
              save({ ...memories, wishes: [...memories.wishes, { id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`, text, done: false }] }, '새로운 소원을 추가했어요.')
              setNewWish('')
              wishInputRef.current?.focus()
            }}>
              <input ref={wishInputRef} type="text" aria-label="버킷리스트에 추가할 일" placeholder="함께 이루고 싶은 일" value={newWish} maxLength={100} onChange={(event) => setNewWish(event.target.value)} />
              <button type="submit" disabled={!newWish.trim()}>추가</button>
            </form>
          </div>
        </section>
      </div>

      <p className="memoryStorageNote">버킷리스트에 작성한 내용은 이 브라우저에만 저장됩니다.</p>
      {storageError && <p className="memoryStorageError" role="alert">{storageError}</p>}
      <span className="storyAnnouncement" role="status">{message}</span>

    </section>
  )
}
