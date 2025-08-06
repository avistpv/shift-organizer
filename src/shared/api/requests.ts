import api from './apiInstance'
import type {
  AvailabilityItem,
  EmployeeData,
  RotasData,
  ShiftCell,
  WeekData,
} from '../types'

// Функция для получения данных о сменах
export const getCells = async ({
  rota,
  employee,
}: {
  rota: number
  employee: number
}): Promise<ShiftCell[]> => {
  try {
    const response = await api.get<ShiftCell[]>('/cells', {
      withCredentials: true,
      params: { rota, employee },
    })
    console.log('Полученные данные смен:', response.data)

    // Сортируем данные по дате
    const sortedData = response.data.sort((a: ShiftCell, b: ShiftCell) => {
      if (!a.date || !b.date) return 0
      return new Date(a.date).getTime() - new Date(b.date).getTime()
    })

    return sortedData
  } catch (error) {
    console.error('Ошибка при получении данных:', error)
    throw error
  }
}

// Функция для получения данных о неделе
export const getWeek = async (): Promise<WeekData> => {
  try {
    const response = await api.get<WeekData>('/week', {
      withCredentials: true,
    })
    console.log('Полученные данные недели:', response.data)
    return response.data
  } catch (error) {
    console.error('Ошибка при получении данных недели:', error)
    throw error
  }
}

export const getRota = async (date: string): Promise<RotasData[]> => {
  try {
    const response = await api.get<RotasData[]>('/rotas', {
      withCredentials: true,
      params: { date },
    })
    console.log('Полученные данные ротации:', response.data)
    return response.data
  } catch (error) {
    console.error('Ошибка при получении данных ротации:', error)
    throw error
  }
}

export const getEmployee = async (): Promise<EmployeeData> => {
  try {
    const response = await api.get<EmployeeData>('/employee', {
      withCredentials: true,
    })
    console.log('Полученные данные сотрудника:', response.data)
    return response.data
  } catch (error) {
    console.error('Ошибка при получении данных сотрудника:', error)
    throw error
  }
}

// Функция для получения полных данных (смены + неделя)
export const getShiftData = async () => {
  try {
    const employee = await getEmployee()
    const week = await getWeek()
    const rota = await getRota(week.weekdays[0].date)
    const cells = await getCells({ rota: rota[0].id, employee: employee.id })

    return {
      cells,
      week,
      employee,
      rota,
    }
  } catch (error) {
    console.error('Ошибка при получении полных данных:', error)
    throw error
  }
}

export const isLoggedIn = async (): Promise<boolean> => {
  try {
    const response = await api.get('/is-logged-in', { withCredentials: true })
    console.log('Проверка аутентификации:', response.data)
    return response.data.authenticated
  } catch (error) {
    console.error('Ошибка при проверке аутентификации:', error)
    return false
  }
}

export const loggingIn = async (formData: {
  username: string
  password: string
  companyId: string
  rememberMe?: boolean
}): Promise<{ success: boolean; error?: string }> => {
  try {
    const response = await api.post('/login', formData, {
      withCredentials: true,
    })
    if (response.status >= 200 && response.status < 300) {
      console.log('Успешная авторизация:', response.data)
      return { success: true }
    } else {
      console.error('Ошибка авторизации:', response.statusText)
      return { success: false, error: response.statusText }
    }
  } catch (error) {
    console.error('Ошибка при авторизации:', error)
    return { success: false, error: 'Ошибка подключения к серверу' }
  }
}

export const loggingOut = async () => {
  try {
    const response = await api.post('/logout', {}, { withCredentials: true })
    if (response.status > 200 && response.status < 300) {
      console.log('Успешный выход из системы')
      return { success: true }
    } else {
      console.error('Ошибка при выходе из системы:', response.statusText)
      return { success: false, error: response.statusText }
    }
  } catch (error) {
    console.error('Ошибка при выходе из системы:', error)
    return { success: false, error: 'Ошибка подключения к серверу' }
  }
}

export const getAvailabilityRequests = async (
  employeeId: number,
  date: string
): Promise<AvailabilityItem[]> => {
  try {
    const response = await api.get('/requests', {
      withCredentials: true,
      params: { employee: employeeId, date: date },
    })
    console.log('Полученные запросы на доступность:', response.data)
    return response.data
  } catch (error) {
    console.error('Ошибка при получении запросов на доступность:', error)
    throw error
  }
}

export const getShiftNames = async (employeeId: number): Promise<string[]> => {
  try {
    const response = await api.get<string[]>('/availability-shifts-list', {
      withCredentials: true,
      params: { employee: employeeId },
    })
    console.log('Полученные названия смен:', response.data)
    return response.data
  } catch (error) {
    console.error('Ошибка при получении названий смен:', error)
    throw error
  }
}
