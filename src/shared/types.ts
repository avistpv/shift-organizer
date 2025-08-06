// Типы для системы управления сменами

export interface ShiftCell {
  id: number
  is_deleted: boolean
  version: number
  rota: number
  sub_rota: number | null
  shift: number
  day: number
  date: string // Формат: "YYYY-MM-DD"
  role: number
  employee: number
  first_name: string
  last_name: string
  username: string
  order: number
  planned_start: string // Формат: "HH:MM:SS"
  planned_end: string // Формат: "HH:MM:SS"
  planned_start_full: string | null // ISO строка или null
  planned_end_full: string | null // ISO строка или null
  manual_start: string | null // Формат: "HH:MM:SS" или null
  manual_end: string | null // Формат: "HH:MM:SS" или null
  manual_start_full: string | null // ISO строка или null
  manual_end_full: string | null // ISO строка или null
  clock_start: string | null // Формат: "HH:MM:SS" или null
  clock_end: string | null // Формат: "HH:MM:SS" или null
  clock_start_full: string | null // ISO строка или null (например: "2025-07-22T07:02:00+03:00")
  clock_end_full: string | null // ISO строка или null (например: "2025-07-22T15:00:00+03:00")
  cut_start: boolean
  cut_end: boolean
  waiting: number // Время ожидания в часах (float)
  break_duration: number // Продолжительность перерыва в часах (float)
  absence: string // Причина отсутствия (пустая строка если присутствует)
  work_code: number
  highlight: string // Цвет выделения (пустая строка если нет)
  notes: string // Заметки (пустая строка если нет)
  extras: unknown[] // Дополнительные данные (массив может содержать любые элементы)
  is_locked: boolean
}

export interface ShiftData {
  cells: ShiftCell[]
  week?: WeekData
}

// Типы для работы с неделей и календарем
export interface Holiday {
  id?: number
  name?: string
  date?: string
  // Добавьте дополнительные поля по необходимости
}

export interface Weekday {
  number: number // 0-6, где 0 = воскресенье
  short: string // Краткое название дня (например: "א'", "ב'")
  long: string // Полное название дня (например: "ראשון", "שני")
  date: DateString // Дата в формате "YYYY-MM-DD"
  holidays: Holiday[] // Массив праздников в этот день
}

export interface WeekNavigation {
  date: DateString // Дата начала недели
}

export interface WeekData {
  weekdays: Weekday[] // Массив дней недели (7 элементов)
  current: WeekNavigation // Текущая неделя
  previous: WeekNavigation // Предыдущая неделя
  next: WeekNavigation // Следующая неделя
  current_date: DateString // Дата текущей недели (дублирует current.date)
  previous_date: DateString // Дата предыдущей недели (дублирует previous.date)
  next_date: DateString // Дата следующей недели (дублирует next.date)
}

export interface RotasData {
  id: number
  application: number
  date: DateString
  is_published: boolean
  is_deleted: boolean
  is_default: boolean
  format: number
  notes: string
  version: number
  is_old: boolean
}

export interface EmployeeData {
  id: number
  user: {
    id: number
    username: string
    first_name: string
    last_name: string
    company: number
    profile: {
      parent_app: string
    }
    email: string
    phone_number: string
  }
  application: number
  group: number
  employees_group: number | null
  picture_url: string
  avatar_url: string | null
  roles: number[]
  locations: number[]
  cats: string
}

// Вспомогательные типы для удобства работы
export type TimeString = string // "HH:MM:SS"
export type DateString = string // "YYYY-MM-DD"
export type ISOString = string // ISO 8601 datetime string

// Константы для дней недели (0 = воскресенье, 1 = понедельник, и т.д.)
export const DayOfWeek = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
} as const

export type DayOfWeekType = (typeof DayOfWeek)[keyof typeof DayOfWeek]

// Статусы смены
export type ShiftStatus = 'planned' | 'in_progress' | 'completed' | 'absent'

// Вспомогательный интерфейс для работы с сотрудниками
export interface Employee {
  id: number
  first_name: string
  last_name: string
  username: string
}

// Вспомогательный интерфейс для ролей
export interface Role {
  id: number
  name?: string
}

// Интерфейс для расписания (rota)
export interface Rota {
  id: number
  name?: string
}

// Функции-хелперы для определения статуса смены
export function getShiftStatus(cell: ShiftCell): ShiftStatus {
  if (cell.absence) return 'absent'
  if (cell.clock_start && cell.clock_end) return 'completed'
  if (cell.clock_start && !cell.clock_end) return 'in_progress'
  return 'planned'
}

export function getFullName(cell: ShiftCell): string {
  return `${cell.first_name} ${cell.last_name}`
}

export function getShiftDuration(cell: ShiftCell): number | null {
  const start = cell.clock_start || cell.planned_start
  const end = cell.clock_end || cell.planned_end

  if (!start || !end) return null

  // Простой расчет продолжительности в часах
  const startTime = new Date(`1970-01-01T${start}`)
  const endTime = new Date(`1970-01-01T${end}`)

  // Если смена переходит через полночь
  if (endTime < startTime) {
    endTime.setDate(endTime.getDate() + 1)
  }

  return (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60)
}

// Функции-хелперы для работы с неделей
export function getWeekdayByDate(
  weekData: WeekData,
  date: DateString
): Weekday | undefined {
  return weekData.weekdays.find((day) => day.date === date)
}

export function getWeekdayByNumber(
  weekData: WeekData,
  dayNumber: number
): Weekday | undefined {
  return weekData.weekdays.find((day) => day.number === dayNumber)
}

export function hasHolidays(weekday: Weekday): boolean {
  return weekday.holidays.length > 0
}

export function getWeekDateRange(weekData: WeekData): {
  start: DateString
  end: DateString
} {
  const dates = weekData.weekdays.map((day) => day.date).sort()
  return {
    start: dates[0],
    end: dates[dates.length - 1],
  }
}

export function isCurrentWeek(weekData: WeekData, date: DateString): boolean {
  const { start, end } = getWeekDateRange(weekData)
  return date >= start && date <= end
}

export function getCellsForWeekday(
  cells: ShiftCell[],
  weekday: Weekday
): ShiftCell[] {
  return cells.filter((cell) => cell.date === weekday.date)
}

export function getCellsForDay(
  cells: ShiftCell[],
  dayNumber: number
): ShiftCell[] {
  return cells.filter((cell) => cell.day === dayNumber)
}

// Типы для компонента пожеланий по графику
export type ShiftPreference = 'morning' | 'afternoon' | 'evening'

export interface DayPreference {
  dayOfWeek: number // 0-6, где 0 = воскресенье
  preferences: ShiftPreference[] // массив выбранных смен для дня
}

export interface WeeklyPreferences {
  [key: number]: ShiftPreference[] // ключ - номер дня недели (0-6), значение - массив смен
}

export interface AvailabilityItem {
  id?: number
  application: number
  availability_shift: number
  date: DateString
  day: number
  employee: number
  is_default: boolean
  state: number
}
