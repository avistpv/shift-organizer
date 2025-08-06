import sx from './schedule.module.scss'
import '../../../app/app.scss'
import { useEffect, useState } from 'react'
import type { ShiftCell, WeekData } from '../../../shared/types'
import { getShiftData } from '../../../shared'
import { ShiftCard } from './shiftCard'

function Schedule() {
  const [cells, setCells] = useState<ShiftCell[]>([])
  const [weekData, setWeekData] = useState<WeekData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await getShiftData()
        setCells(data.cells)
        setWeekData(data.week)
      } catch (err) {
        setError('Не удалось загрузить данные о сменах')
        console.error('Ошибка загрузки данных:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className={sx.scheduleContainer}>
      {/* <h1>Расписание смен</h1> */}

      {loading && <div className={sx.loading}>Загрузка данных...</div>}

      {error && <div className={sx.error}>Ошибка: {error}</div>}

      {!loading && !error && weekData && (
        <div className={sx.weekSchedule}>
          <div className={sx.weekNavigation}>
            <div className={sx.weekDates}>
              Неделя: {weekData.weekdays[0]?.date} -{' '}
              {weekData.weekdays[6]?.date}
            </div>
          </div>

          <div className={sx.weekGrid}>
            {weekData.weekdays.map((weekday) => (
              <ShiftCard key={weekday.date} weekday={weekday} cells={cells} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Schedule
