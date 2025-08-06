import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()
const PORT = process.env.API_PORT || 3003
const BASE_API_URL =
  process.env.BASE_API_URL || 'https://app.shiftorganizer.com'

// Функция для создания стандартных заголовков
const createStandardHeaders = () => ({
  Origin: BASE_API_URL,
  Accept: 'application/json, text/plain, */*',
  'Accept-Language': 'en-US,en;q=0.9,ru;q=0.8,he;q=0.7',
  'Cache-Control': 'no-cache',
  'If-Modified-Since': 'Mon, 26 Jul 1997 05:00:00 GMT',
  Pragma: 'no-cache',
  'Sec-Fetch-Dest': 'empty',
  'Sec-Fetch-Mode': 'cors',
  'Sec-Fetch-Site': 'same-origin',
  Referrer: BASE_API_URL + '/app/home',
  'Referrer-Policy': 'same-origin',
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
})

app.use(express.json())
app.use(cookieParser())
app.use(
  cors({
    credentials: true,
    origin: true, // Можно указать конкретный origin вашего фронтенда
  })
)

app.get('/week', async (req, res) => {
  try {
    const headers = createStandardHeaders()

    const response = await fetch(`${BASE_API_URL}/app/week/`, {
      method: 'GET',
      headers: {
        ...headers,
        Cookie: req.headers.cookie || '',
      },
      redirect: 'manual', // Не следуем редиректам
    })

    if (response.status >= 300 && response.status < 400) {
      return res.json({
        status: response.status,
        redirect: response.headers.get('location'),
        message: 'Redirect detected - authentication likely required',
      })
    }

    if (response.status === 200) {
      const data = await response.json()
      return res.json(data)
    }

    const data = await response.text()
    res.json({
      status: response.status,
      data: data.substring(0, 500) + '...', // Первые 500 символов
    })
  } catch (error) {
    console.error('Test request failed:', error)
    res.status(500).json({ error: error.message })
  }
})

app.get('/employee', async (req, res) => {
  try {
    const headers = createStandardHeaders()
    const response = await fetch(`${BASE_API_URL}/api/auth/employee/`, {
      method: 'GET',
      headers: {
        ...headers,
        Cookie: req.headers.cookie || '',
      },
      redirect: 'manual',
    })

    if (response.status >= 300 && response.status < 400) {
      return res.json({
        status: response.status,
        redirect: response.headers.get('location'),
        message: 'Redirect detected - authentication likely required',
      })
    }

    if (response.status === 200) {
      const data = await response.json()
      return res.json(data)
    }
  } catch (error) {
    console.error('Error fetching employee:', error)
    res.status(500).json({ error: error.message })
  }
})

app.get('/rotas', async (req, res) => {
  try {
    const headers = createStandardHeaders()
    const date = req.query.date as string

    const response = await fetch(`${BASE_API_URL}/api/rotas/?date=${date}`, {
      method: 'GET',
      headers: {
        ...headers,
        Cookie: req.headers.cookie || '',
      },
      redirect: 'manual',
    })

    if (response.status >= 300 && response.status < 400) {
      return res.json({
        status: response.status,
        redirect: response.headers.get('location'),
        message: 'Redirect detected - authentication likely required',
      })
    }

    if (response.status === 200) {
      const data = await response.json()
      return res.json(data)
    }
  } catch (error) {
    console.error('Error fetching rota:', error)
    res.status(500).json({ error: error.message })
  }
})

app.get('/cells', async (req, res) => {
  try {
    const headers = createStandardHeaders()
    const { rota, employee } = req.query

    const response = await fetch(
      `${BASE_API_URL}/api/cells/?rota=${rota}&employee=${employee}`,
      {
        method: 'GET',
        headers: {
          ...headers,
          Cookie: req.headers.cookie || '',
        },
        redirect: 'manual', // Не следуем редиректам
      }
    )

    if (response.status >= 300 && response.status < 400) {
      return res.json({
        status: response.status,
        redirect: response.headers.get('location'),
        message: 'Redirect detected - authentication likely required',
      })
    }

    if (response.status === 200) {
      const data = await response.json()
      return res.json(data)
    }

    const data = await response.text()
    res.json({
      status: response.status,
      data: data.substring(0, 500) + '...', // Первые 500 символов
    })
  } catch (error) {
    console.error('Test request failed:', error)
    res.status(500).json({ error: error.message })
  }
})

app.get('/requests', async (req, res) => {
  try {
    const headers = createStandardHeaders()
    const response = await fetch(
      `${BASE_API_URL}/api/requests/?employee=${req.query.employee}&date=${req.query.date}`,
      {
        method: 'GET',
        headers: {
          ...headers,
          Cookie: req.headers.cookie || '',
        },
        redirect: 'manual', // Не следуем редиректам
      }
    )

    if (response.status >= 300 && response.status < 400) {
      return res.json({
        status: response.status,
        redirect: response.headers.get('location'),
        message: 'Redirect detected - authentication likely required',
      })
    }

    if (response.status === 200) {
      const data = await response.json()
      return res.json(data)
    }
  } catch (error) {
    console.error('Error fetching requests:', error)
    res.status(500).json({ error: error.message })
  }
})

app.get('/availability-shifts-list', async (req, res) => {
  try {
    const headers = createStandardHeaders()
    const response = await fetch(
      `${BASE_API_URL}/api/availability-shifts-list/?employee=${req.query.employee}`,
      {
        method: 'GET',
        headers: {
          ...headers,
          Cookie: req.headers.cookie || '',
        },
        redirect: 'manual', // Не следуем редиректам
      }
    )

    if (response.status >= 300 && response.status < 400) {
      return res.json({
        status: response.status,
        redirect: response.headers.get('location'),
        message: 'Redirect detected - authentication likely required',
      })
    }

    if (response.status === 200) {
      return res.json(response.json())
    }
  } catch (error) {
    console.error('Error fetching availability shifts list:', error)
    res.status(500).json({ error: error.message })
  }
})

app.post('/logout', async (req, res) => {
  // Извлекаем csrftoken из строки куки
  const cookieString = req.headers.cookie || ''
  const csrfMatch = cookieString.match(/csrftoken=([^;]+)/)
  const csrftoken = csrfMatch ? csrfMatch[1] : null

  console.log('Logout request received with CSRF token:', csrftoken)

  try {
    const headers = createStandardHeaders()
    const response = await fetch(`${BASE_API_URL}/api/auth/logout/`, {
      method: 'POST',
      headers: {
        ...headers,
        Cookie: req.headers.cookie || '',
        ...(csrftoken && { 'x-csrftoken': csrftoken }),
        Referer: 'https://app.shiftorganizer.com/app/home',
      },
    })
    // Очищаем куки в браузере
    res.clearCookie('sessionid')
    res.clearCookie('csrftoken')
    res.clearCookie('django_language')

    res.json({
      status: response.status,
      message: 'Logout request sent',
    })
  } catch (error) {
    console.error('Logout request failed:', error)
    res.status(500).json({ error: error.message })
  }
})

app.post('/login', async (req, res) => {
  try {
    const page = await fetch(`${BASE_API_URL}/login/`)

    // Получаем все куки из заголовков ответа
    const setCookieHeaders = page.headers.get('set-cookie')
    // console.log('Cookies from response:', setCookieHeaders)

    // Извлекаем csrftoken из куки
    let csrfToken: string | null = null
    if (setCookieHeaders) {
      const csrfMatch = setCookieHeaders.match(/csrftoken=([^;]+)/)
      if (csrfMatch) {
        csrfToken = csrfMatch[1]
      }
    }

    const { companyId, username, password, rememberMe } = req.body

    const loginResponse = await fetch(`${BASE_API_URL}/api/auth/login/`, {
      headers: {
        accept: 'application/json, text/javascript, */*; q=0.01',
        'accept-language': 'en-US,en;q=0.9,ru;q=0.8,he;q=0.7',
        'cache-control': 'no-cache',
        'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
        pragma: 'no-cache',
        priority: 'u=1, i',
        'sec-ch-ua':
          '"Not)A;Brand";v="8", "Chromium";v="138", "Google Chrome";v="138"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"macOS"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'x-requested-with': 'XMLHttpRequest',
        cookie: `csrftoken=${csrfToken}; django_language=he`,
        Referer: BASE_API_URL + '/login/',
      },
      body: `company=${companyId}&username=${username}&password=${password}&remember_me=${rememberMe}&csrftoken=${csrfToken}`,
      method: 'POST',
    })

    // Получаем куки из ответа на логин
    const loginCookies =
      loginResponse.headers.getSetCookie?.() ||
      loginResponse.headers.get('set-cookie')?.split(', ') ||
      []
    console.log('Login cookies:', loginCookies)

    // Устанавливаем все полученные куки в браузере
    if (loginCookies && loginCookies.length > 0) {
      // Если это строка, разбиваем на массив
      const cookiesArray = Array.isArray(loginCookies)
        ? loginCookies
        : [loginCookies]

      // Устанавливаем каждую cookie как отдельный заголовок
      res.set('Set-Cookie', cookiesArray)
    }

    const data: { success?: boolean } = await loginResponse.json()

    // Проверяем успешность логина и добавляем соответствующее сообщение
    if (loginResponse.status === 200 && data.success !== false) {
      res.json({
        ...data,
        message: 'Успешный логин',
      })
    } else {
      res.json({
        ...data,
        message: 'Ошибка при логине',
      })
    }
  } catch (error) {
    console.error('Login request failed:', error)
    res.status(500).json({ error: error.message, message: 'Ошибка при логине' })
  }
})

app.get('/is-logged-in', async (req, res) => {
  try {
    const headers = createStandardHeaders()

    const response = await fetch(`${BASE_API_URL}/api/auth/is-logged-in/`, {
      method: 'GET',
      headers: {
        ...headers,
        Cookie: req.headers.cookie || '',
      },
    })

    const data = await response.json()

    // log('Is logged in response:', data)
    res.json(data)
  } catch (error) {
    console.error('Error checking login status:', error)
    res.status(500).json({ error: error.message })
  }
})

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    port: PORT,
  })
})

// Simple health check endpoint
app.get('/', (req, res) => {
  res.send('Proxy server is running')
})

// Start the server
app.listen(PORT, () => {
  console.log(`Proxy server listening on port ${PORT}`)
})

export default app
