import sx from './schedule.module.scss'
import type { ShiftCell } from '../../../shared'

interface ShiftCardProps {
  weekday: {
    date: string
    number: number
    holidays: { name?: string }[]
  }
  cells: ShiftCell[]
}

export const ShiftCard = ({ weekday, cells }: ShiftCardProps) => {
  // Функция для получения смен по дате
  const getCellsByDate = (date: string): ShiftCell[] => {
    return cells.filter((cell) => cell.date === date)
  }

  const formatDate = (dateString: string, locale: string = 'ru-RU'): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString(locale, {
      day: '2-digit',
      month: 'short',
    })
  }

  const getWeekdayName = (date: string, locale: string = 'ru-RU'): string => {
    const dateObject = new Date(date)
    return dateObject.toLocaleDateString(locale, { weekday: 'short' })
  }

  const formatTime = (timeString: string | null) => {
    if (!timeString) return '-'

    // Проверяем, если это время в формате HH:MM:SS
    if (timeString.match(/^\d{2}:\d{2}:\d{2}$/)) {
      return timeString.slice(0, 5) // Возвращаем только HH:MM
    }

    return new Date(timeString).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const formatTimeRange = (start: string | null, end: string | null) => {
    if (!start && !end) return 'выходной'

    return `${formatTime(start)} - ${formatTime(end)}`
  }

  const dayShifts = getCellsByDate(weekday.date)
  const hasShifts = dayShifts.length > 0

  return (
    <div
      key={weekday.number}
      className={`${sx.dayCard} ${hasShifts ? sx.hasShifts : sx.dayOff}`}
    >
      <div className={sx.dayHeader}>
        <div className={sx.dayDate}>{formatDate(weekday.date)}</div>
        <div className={sx.dayName}>{getWeekdayName(weekday.date)}</div>
      </div>

      <div className={sx.dayShifts}>
        {hasShifts ? (
          dayShifts.map((cell) => (
            <div key={cell.id} className={sx.shiftTime}>
              {formatTimeRange(cell.planned_start, cell.planned_end)}
            </div>
          ))
        ) : (
          <div className={sx.noShift}>выходной</div>
        )}
      </div>

      {weekday.holidays.length > 0 && (
        <div className={sx.holidays}>
          {weekday.holidays.map((holiday, index) => (
            <div key={index} className={sx.holiday}>
              {holiday.name || 'Праздник'}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
