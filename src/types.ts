export type Bindings = {
  DB: D1Database
}

export type Surah = {
  number: number
  name_id: string         // Indonesian transliteration
  name_ar: string         // Arabic name
  meaning_id: string
  ayah_count: number
  revelation: 'Makkiyah' | 'Madaniyah'
  juz_start: number
}
