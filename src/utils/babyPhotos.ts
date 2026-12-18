export type BabyPhotoRecord = {
  month: number
  file: Blob
  name: string
}

const DATABASE = 'our-daily-album-baby-photos'
const STORE = 'photos'

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    let blocked = false
    const request = indexedDB.open(DATABASE, 1)
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE, { keyPath: 'month' })
    }
    request.onsuccess = () => {
      if (blocked) request.result.close()
      else resolve(request.result)
    }
    request.onerror = () => reject(request.error)
    request.onblocked = () => {
      blocked = true
      reject(new Error('Photo storage is unavailable'))
    }
  })
}

async function withPhotos<T>(mode: IDBTransactionMode, operation: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await openDatabase()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE, mode)
      const request = operation(transaction.objectStore(STORE))
      let result: T
      request.onsuccess = () => { result = request.result }
      transaction.oncomplete = () => resolve(result)
      transaction.onerror = transaction.onabort = () => reject(transaction.error ?? new Error('Photo storage failed'))
    })
  } finally {
    database.close()
  }
}

export async function readBabyPhotos(): Promise<BabyPhotoRecord[]> {
  const records: unknown[] = await withPhotos('readonly', store => store.getAll())
  return records.filter((value): value is BabyPhotoRecord => {
    if (!value || typeof value !== 'object') return false
    const record = value as Partial<BabyPhotoRecord>
    return typeof record.month === 'number' && Number.isInteger(record.month)
      && record.month >= 1 && record.month <= 10
      && record.file instanceof Blob && record.file.size > 0
      && typeof record.name === 'string'
  })
}

export async function writeBabyPhoto(month: number, file: File): Promise<void> {
  await withPhotos('readwrite', store => store.put({ month, file, name: file.name } satisfies BabyPhotoRecord))
}

export async function removeBabyPhoto(month: number): Promise<void> {
  await withPhotos('readwrite', store => store.delete(month))
}
