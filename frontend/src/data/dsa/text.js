export function L(en, hi, hinglish) {
  return { en, hi, hinglish }
}

export function loc(value, language = 'en') {
  if (value == null) return ''
  if (typeof value === 'string') return value
  return value[language] || value.en || ''
}
