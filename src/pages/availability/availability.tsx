import sx from './availability.module.scss'
import { useState, useEffect } from 'react'
import type { ShiftPreference, WeeklyPreferences } from '../../shared/types'
import { getAvailabilityRequests } from '../../shared'

interface AvailabilityProps {
  onSave?: (preferences: WeeklyPreferences) => void
  initialPreferences?: WeeklyPreferences
}

const emptyPreferences: WeeklyPreferences = {
  0: [],
  1: [],
  2: [],
  3: [],
  4: [],
  5: [],
  6: [],
}

const Availability = ({
  onSave,
  initialPreferences = emptyPreferences,
}: AvailabilityProps) => {
  const [preferences, setPreferences] =
    useState<WeeklyPreferences>(initialPreferences)
  const [hasChanges, setHasChanges] = useState(false)

  // Дни недели на русском языке
  const daysOfWeek = [
    { number: 0, name: 'Воскресенье', short: 'Вс' },
    { number: 1, name: 'Понедельник', short: 'Пн' },
    { number: 2, name: 'Вторник', short: 'Вт' },
    { number: 3, name: 'Среда', short: 'Ср' },
    { number: 4, name: 'Четверг', short: 'Чт' },
    { number: 5, name: 'Пятница', short: 'Пт' },
    { number: 6, name: 'Суббота', short: 'Сб' },
  ]

  // Опции смен
  const shiftOptions = [
    {
      value: 'morning' as ShiftPreference,
      label: 'Утро',
    },
    {
      value: 'afternoon' as ShiftPreference,
      label: 'День',
    },
    {
      value: 'evening' as ShiftPreference,
      label: 'Вечер',
    },
  ]

  useEffect(() => {
    const hasAnyChanges = Object.values(preferences).some(
      (dayPrefs) => dayPrefs && dayPrefs.length > 0
    )
    setHasChanges(hasAnyChanges)
  }, [preferences])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAvailabilityRequests(591094, '2025-08-10')
        // setPreferences(data)
        console.log('Загруженные пожелания:', data)
      } catch (error) {
        console.error('Ошибка загрузки пожеланий:', error)
      }
    }

    fetchData()
  }, [])

  const handleShiftSelect = (dayNumber: number, shiftType: ShiftPreference) => {
    setPreferences((prev) => {
      const currentPrefs = prev[dayNumber] || []
      const isSelected = currentPrefs.includes(shiftType)

      let newPrefs: ShiftPreference[]
      if (isSelected) {
        // Убираем смену из выбранных
        newPrefs = currentPrefs.filter((pref) => pref !== shiftType)
      } else {
        // Добавляем смену к выбранным
        newPrefs = [...currentPrefs, shiftType]
      }

      return {
        ...prev,
        [dayNumber]: newPrefs,
      }
    })
  }

  const handleSave = () => {
    if (onSave) {
      onSave(preferences)
    }
    console.log('Сохранены пожелания:', preferences)
  }

  const handleReset = () => {
    setPreferences(emptyPreferences)
  }

  const getCurrentWeekDates = () => {
    const today = new Date()
    const currentDay = today.getDay()
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - currentDay)

    return daysOfWeek.map((day) => {
      const date = new Date(startOfWeek)
      date.setDate(startOfWeek.getDate() + day.number)
      return {
        ...day,
        date: date.toLocaleDateString('ru-RU', {
          day: '2-digit',
          month: '2-digit',
        }),
      }
    })
  }

  const weekDates = getCurrentWeekDates()

  return (
    <div className={sx.availabilityContainer}>
      <h1 className={sx.title}>Пожелания по графику работы</h1>

      <div className={sx.weekGrid}>
        {weekDates.map((day) => (
          <div key={day.number} className={sx.dayCard}>
            <div className={sx.dayHeader}>
              <span className={sx.dayName}>{day.short}</span>
              <span className={sx.dayDate}>{day.date}</span>
            </div>

            <div className={sx.shiftOptions}>
              {shiftOptions.map((option) => {
                const isSelected =
                  preferences[day.number]?.includes(option.value) || false
                return (
                  <button
                    key={option.value}
                    className={`${sx.shiftOption} ${sx[option.value]} ${
                      isSelected ? sx.selected : ''
                    }`}
                    onClick={() => handleShiftSelect(day.number, option.value)}
                  >
                    <div className={sx.optionLabel}>{option.label}</div>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className={sx.actionButtons}>
        <button
          className={`${sx.button} ${sx.secondary}`}
          onClick={handleReset}
          disabled={!hasChanges}
        >
          Очистить все
        </button>
        <button
          className={sx.button}
          onClick={handleSave}
          disabled={!hasChanges}
        >
          Сохранить пожелания
        </button>
      </div>
    </div>
  )
}

export default Availability
