'use client';

import { useState, useEffect } from "react"

interface Todo {
  id: number
  text: string
  completed: boolean
}

interface Habit {
  id: number
  name: string
  streak: number
  lastCompleted: string
  completedToday: boolean
}

interface FocusTimer {
  minutes: number
  seconds: number
  isRunning: boolean
  isBreak: boolean
  session: number
}

interface Particle {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  color: string
}

// Added theme customization interface
interface ThemeSettings {
  particlesEnabled: boolean
  theme: "cool" | "warm" | "neutral"
  glassIntensity: "low" | "medium" | "high"
}

export default function GlassmorphismDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState("")
  const [habits, setHabits] = useState<Habit[]>([])
  const [newHabit, setNewHabit] = useState("")
  const [draggedTodo, setDraggedTodo] = useState<number | null>(null)
  const [focusTimer, setFocusTimer] = useState<FocusTimer>({
    minutes: 25,
    seconds: 0,
    isRunning: false,
    isBreak: false,
    session: 1,
  })
  const [particles, setParticles] = useState<Particle[]>([])
  // Added customization panel state
  const [showCustomization, setShowCustomization] = useState(false)
  const [themeSettings, setThemeSettings] = useState<ThemeSettings>({
    particlesEnabled: true,
    theme: "cool",
    glassIntensity: "medium",
  })
  const [weather, setWeather] = useState({
    city: "Loading...",
    temperature: "--",
    condition: "Loading",
    feelsLike: "--",
    icon: "🌤️",
    loading: true,
  })

  // Load theme settings from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("glassmorphism-theme")
    if (savedTheme) {
      setThemeSettings(JSON.parse(savedTheme))
    }
  }, [])

  // Save theme settings to localStorage
  useEffect(() => {
    localStorage.setItem("glassmorphism-theme", JSON.stringify(themeSettings))
  }, [themeSettings])

  useEffect(() => {
    // Initialize particles
    const initialParticles: Particle[] = []
    for (let i = 0; i < 15; i++) {
      initialParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 4 + 2,
        opacity: Math.random() * 0.3 + 0.1,
        color: ["#64ffda", "#81d4fa", "#b3e5fc", "#4fc3f7", "#1de9b6"][Math.floor(Math.random() * 5)],
      })
    }
    setParticles(initialParticles)

    // Animate particles
    const animateParticles = () => {
      setParticles((prev) =>
        prev.map((particle) => {
          let newX = particle.x + particle.vx
          let newY = particle.y + particle.vy
          let newVx = particle.vx
          let newVy = particle.vy

          if (newX <= 0 || newX >= window.innerWidth) {
            newVx = -newVx
            newX = Math.max(0, Math.min(window.innerWidth, newX))
          }
          if (newY <= 0 || newY >= window.innerHeight) {
            newVy = -newVy
            newY = Math.max(0, Math.min(window.innerHeight, newY))
          }

          return {
            ...particle,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
            opacity: 0.1 + Math.sin(Date.now() * 0.001 + particle.id) * 0.2,
          }
        }),
      )
    }

    const particleInterval = setInterval(animateParticles, 50)
    return () => clearInterval(particleInterval)
  }, [])

  // Added theme color schemes
  const getThemeColors = () => {
    switch (themeSettings.theme) {
      case "warm":
        return {
          primary: "from-orange-900 via-red-900 to-pink-900",
          secondary: "from-amber-800 via-orange-800 to-red-900",
          accent: "from-yellow-800/30 via-transparent to-red-800/30",
          textPrimary: "#fef3c7",
          textSecondary: "#fed7aa",
          textTertiary: "#fdba74",
          textAccent: "#fbbf24",
          borderColor: "rgba(251, 191, 36, 0.2)",
          borderHover: "rgba(251, 191, 36, 0.4)",
        }
      case "neutral":
        return {
          primary: "from-gray-900 via-slate-900 to-zinc-900",
          secondary: "from-slate-800 via-gray-800 to-zinc-800",
          accent: "from-gray-800/30 via-transparent to-slate-800/30",
          textPrimary: "#f1f5f9",
          textSecondary: "#cbd5e1",
          textTertiary: "#94a3b8",
          textAccent: "#e2e8f0",
          borderColor: "rgba(226, 232, 240, 0.2)",
          borderHover: "rgba(226, 232, 240, 0.4)",
        }
      default: // cool
        return {
          primary: "from-indigo-900 via-purple-900 to-pink-900",
          secondary: "from-teal-800 via-cyan-800 to-blue-900",
          accent: "from-orange-800/30 via-transparent to-purple-800/30",
          textPrimary: "#e0f2fe",
          textSecondary: "#b3e5fc",
          textTertiary: "#81d4fa",
          textAccent: "#64ffda",
          borderColor: "rgba(100, 255, 255, 0.2)",
          borderHover: "rgba(100, 255, 255, 0.4)",
        }
    }
  }

  const themeColors = getThemeColors()

  // Added glass intensity settings
  const getGlassStyles = () => {
    const baseStyles = {
      borderRadius: "24px",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
    }

    switch (themeSettings.glassIntensity) {
      case "low":
        return {
          ...baseStyles,
          background: "rgba(0, 0, 0, 0.1)",
          backdropFilter: "blur(15px)",
          border: `1px solid ${themeColors.borderColor}`,
        }
      case "high":
        return {
          ...baseStyles,
          background: "rgba(0, 0, 0, 0.25)",
          backdropFilter: "blur(35px)",
          border: `1px solid ${themeColors.borderColor}`,
        }
      default: // medium
        return {
          ...baseStyles,
          background: "rgba(0, 0, 0, 0.15)",
          backdropFilter: "blur(25px)",
          border: `1px solid ${themeColors.borderColor}`,
        }
    }
  }

  const toggleHabit = (id: number) => {
    setHabits((prev) =>
      prev.map((habit) => (habit.id === id ? { ...habit, completedToday: !habit.completedToday } : habit)),
    )
  }

  const addHabit = () => {
    if (newHabit.trim()) {
      setHabits((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: newHabit,
          streak: 0,
          lastCompleted: "",
          completedToday: false,
        },
      ])
      setNewHabit("")
    }
  }

  const toggleTodo = (id: number) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: newTodo,
          completed: false,
        },
      ])
      setNewTodo("")
    }
  }

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const handleDrop = (index: number) => {
    if (draggedTodo !== null && draggedTodo !== index) {
      const updatedTodos = [...todos]
      const [draggedTodoItem] = updatedTodos.splice(draggedTodo, 1)
      updatedTodos.splice(index, 0, draggedTodoItem)
      setTodos(updatedTodos)
    }
    setDraggedTodo(null)
  }

  const toggleTimer = () => {
    setFocusTimer((prev) => ({ ...prev, isRunning: !prev.isRunning }))
  }

  const resetTimer = () => {
    setFocusTimer({
      minutes: 25,
      seconds: 0,
      isRunning: false,
      isBreak: false,
      session: 1,
    })
  }

  // Real-time clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Weather fetching
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Try to get user's location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const { latitude, longitude } = position.coords
              try {
                // Using a free weather API (OpenWeatherMap alternative)
                const response = await fetch(
                  `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`,
                )
                const data = await response.json()

                // Get city name from reverse geocoding
                const geoResponse = await fetch(
                  `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
                )
                const geoData = await geoResponse.json()

                const weatherCode = data.current_weather.weathercode
                const getWeatherIcon = (code: number) => {
                  if (code === 0) return "☀️"
                  if (code <= 3) return "⛅"
                  if (code <= 48) return "☁️"
                  if (code <= 67) return "🌧️"
                  if (code <= 77) return "🌨️"
                  if (code <= 82) return "🌦️"
                  return "⛈️"
                }

                setWeather({
                  city: `${geoData.city || geoData.locality || "Your Location"}`,
                  temperature: Math.round(data.current_weather.temperature),
                  condition:
                    data.current_weather.weathercode === 0
                      ? "Clear"
                      : data.current_weather.weathercode <= 3
                        ? "Partly Cloudy"
                        : "Cloudy",
                  feelsLike: Math.round(data.current_weather.temperature + (Math.random() * 4 - 2)),
                  icon: getWeatherIcon(weatherCode),
                  loading: false,
                })
              } catch (error) {
                console.error("Weather fetch error:", error)
                setWeather({
                  city: "Weather Unavailable",
                  temperature: "--",
                  condition: "Unable to load",
                  feelsLike: "--",
                  icon: "🌤️",
                  loading: false,
                })
              }
            },
            () => {
              // Fallback if geolocation fails
              setWeather({
                city: "San Francisco, CA",
                temperature: 72,
                condition: "Partly Cloudy",
                feelsLike: 75,
                icon: "⛅",
                loading: false,
              })
            },
          )
        } else {
          // Fallback if geolocation not supported
          setWeather({
            city: "San Francisco, CA",
            temperature: 72,
            condition: "Partly Cloudy",
            feelsLike: 75,
            icon: "⛅",
            loading: false,
          })
        }
      } catch (error) {
        console.error("Weather error:", error)
        setWeather({
          city: "Weather Unavailable",
          temperature: "--",
          condition: "Unable to load",
          feelsLike: "--",
          icon: "🌤️",
          loading: false,
        })
      }
    }

    fetchWeather()
  }, [])

  // Focus timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (focusTimer.isRunning) {
      interval = setInterval(() => {
        setFocusTimer((prev) => {
          if (prev.seconds > 0) {
            return { ...prev, seconds: prev.seconds - 1 }
          } else if (prev.minutes > 0) {
            return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
          } else {
            // Timer finished
            const newSession = prev.session + 1
            const isBreakTime = !prev.isBreak
            return {
              minutes: isBreakTime ? 5 : 25, // 5 min break or 25 min focus
              seconds: 0,
              isRunning: false,
              isBreak: isBreakTime,
              session: newSession,
            }
          }
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [focusTimer.isRunning])

  // Load todos from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem("glassmorphism-todos")
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem("glassmorphism-todos", JSON.stringify(todos))
  }, [todos])

  // Load habits from localStorage
  useEffect(() => {
    const savedHabits = localStorage.getItem("glassmorphism-habits")
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits))
    }
  }, [])

  // Save habits to localStorage
  useEffect(() => {
    localStorage.setItem("glassmorphism-habits", JSON.stringify(habits))
  }, [habits])

  // Update habit streaks daily
  useEffect(() => {
    const updateHabitStreaks = () => {
      const today = new Date().toDateString()
      setHabits((prev) =>
        prev.map((habit) => {
          if (habit.completedToday && habit.lastCompleted !== today) {
            return {
              ...habit,
              streak: habit.streak + 1,
              lastCompleted: today,
              completedToday: false, // Reset for new day
            }
          }
          return habit
        }),
      )
    }

    // Check daily at midnight
    const now = new Date()
    const tomorrow = new Date(now)
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)
    const msUntilMidnight = tomorrow.getTime() - now.getTime()

    const timeout = setTimeout(() => {
      updateHabitStreaks()
      // Then set up daily interval
      setInterval(updateHabitStreaks, 24 * 60 * 60 * 1000)
    }, msUntilMidnight)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Dynamic theme-based background gradients */}
      <div className={`absolute inset-0 bg-gradient-to-br ${themeColors.primary}`}></div>
      <div
        className={`absolute inset-0 bg-gradient-to-tl ${themeColors.secondary} opacity-70 animate-gradient-shift`}
      ></div>
      <div className={`absolute inset-0 bg-gradient-to-r ${themeColors.accent} animate-gradient-pulse`}></div>

      {/* Conditional particle rendering based on settings */}
      {themeSettings.particlesEnabled && (
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute rounded-full animate-pulse"
              style={{
                left: `${particle.x}px`,
                top: `${particle.y}px`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                backgroundColor: particle.color,
                opacity: particle.opacity,
                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
                filter: "blur(1px)",
              }}
            />
          ))}
        </div>
      )}

      <div className="top-1/4 left-1/4 absolute bg-gradient-to-r from-cyan-400/20 to-blue-500/20 blur-3xl rounded-full w-64 h-64 animate-float"></div>
      <div className="right-1/4 bottom-1/4 absolute bg-gradient-to-r from-purple-400/20 to-pink-500/20 blur-3xl rounded-full w-80 h-80 animate-float-delayed"></div>
      <div className="top-1/2 right-1/3 absolute bg-gradient-to-r from-emerald-400/15 to-teal-500/15 blur-2xl rounded-full w-48 h-48 animate-float-slow"></div>
      <div className="bottom-1/3 left-1/2 absolute bg-gradient-to-r from-pink-400/15 to-rose-500/15 blur-2xl rounded-full w-56 h-56 animate-float-reverse"></div>

      {/* Added customization panel toggle button */}
      <button
        onClick={() => setShowCustomization(!showCustomization)}
        className="top-4 right-4 z-50 fixed bg-black/20 backdrop-blur-sm p-3 border border-cyan-400/30 hover:border-cyan-400/50 rounded-full adaptive-text-primary transition-all duration-300"
        style={{ color: themeColors.textAccent }}
      >
        ⚙️
      </button>

      {/* Added sliding customization panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-black/30 backdrop-blur-xl border-l border-cyan-400/20 transform transition-transform duration-300 z-40 ${showCustomization ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-xl" style={{ color: themeColors.textPrimary }}>
              Customize
            </h3>
            <button
              onClick={() => setShowCustomization(false)}
              className="text-2xl hover:scale-110 transition-transform duration-200"
              style={{ color: themeColors.textSecondary }}
            >
              ×
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block mb-3 font-medium text-sm" style={{ color: themeColors.textSecondary }}>
                Theme
              </label>
              <div className="space-y-2">
                {[
                  { value: "cool", label: "Cool (Blue/Cyan)", colors: "from-cyan-500 to-blue-500" },
                  { value: "warm", label: "Warm (Orange/Red)", colors: "from-orange-500 to-red-500" },
                  { value: "neutral", label: "Neutral (Gray)", colors: "from-gray-500 to-slate-500" },
                ].map((theme) => (
                  <button
                    key={theme.value}
                    onClick={() => setThemeSettings((prev) => ({ ...prev, theme: theme.value as any }))}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 flex items-center gap-3 ${
                      themeSettings.theme === theme.value
                        ? "border-cyan-400/50 bg-black/20"
                        : "border-gray-600/30 hover:border-gray-500/50"
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${theme.colors}`}></div>
                    <span className="text-sm" style={{ color: themeColors.textPrimary }}>
                      {theme.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block mb-3 font-medium text-sm" style={{ color: themeColors.textSecondary }}>
                Glass Effect Intensity
              </label>
              <div className="space-y-2">
                {[
                  { value: "low", label: "Subtle" },
                  { value: "medium", label: "Balanced" },
                  { value: "high", label: "Intense" },
                ].map((intensity) => (
                  <button
                    key={intensity.value}
                    onClick={() => setThemeSettings((prev) => ({ ...prev, glassIntensity: intensity.value as any }))}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 text-left ${
                      themeSettings.glassIntensity === intensity.value
                        ? "border-cyan-400/50 bg-black/20"
                        : "border-gray-600/30 hover:border-gray-500/50"
                    }`}
                  >
                    <span className="text-sm" style={{ color: themeColors.textPrimary }}>
                      {intensity.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="flex justify-between items-center">
                <span className="font-medium text-sm" style={{ color: themeColors.textSecondary }}>
                  Floating Particles
                </span>
                <button
                  onClick={() => setThemeSettings((prev) => ({ ...prev, particlesEnabled: !prev.particlesEnabled }))}
                  className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                    themeSettings.particlesEnabled ? "bg-cyan-500" : "bg-gray-600"
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
                      themeSettings.particlesEnabled ? "translate-x-7" : "translate-x-1"
                    }`}
                  ></div>
                </button>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="z-10 relative p-4 md:p-8">
        <div className="mx-auto max-w-6xl">
          <h1
            className="drop-shadow-2xl mb-8 font-bold text-4xl md:text-5xl text-center"
            style={{ color: themeColors.textPrimary }}
          >
            Personal Dashboard
          </h1>

          <div className="gap-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-8">
            {/* Profile Card */}
            <div className="p-6 hover:scale-105 transition-all duration-300 premium-glass-card transform">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 border-2 border-cyan-400/30 rounded-full w-20 h-20 overflow-hidden">
                  <img src="/Given_Kasonde.jpg" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <h2 className="mb-2 font-semibold adaptive-text-primary text-xl">Given Kasonde</h2>
                <p className="adaptive-text-secondary text-sm">
                  Passionate developer creating beautiful digital experiences
                </p>
              </div>
            </div>

            {/* Real-time Clock */}
            <div className="p-6 hover:scale-105 transition-all duration-300 premium-glass-card transform">
              <div className="text-center">
                <h3 className="mb-4 font-semibold adaptive-text-primary text-lg">Current Time</h3>
                <div className="mb-2 font-bold adaptive-text-accent text-3xl">{currentTime.toLocaleTimeString()}</div>
                <div className="adaptive-text-secondary">
                  {currentTime.toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>
            </div>

            {/* Weather Widget */}
            <div className="p-6 hover:scale-105 transition-all duration-300 premium-glass-card transform">
              <div className="text-center">
                <h3 className="mb-4 font-semibold adaptive-text-primary text-lg">Weather</h3>
                <div className="mb-2 text-4xl">{weather.icon}</div>
                <div className="mb-1 font-bold adaptive-text-accent text-2xl">{weather.temperature}°F</div>
                <div className="mb-1 adaptive-text-secondary text-sm">{weather.condition}</div>
                <div className="adaptive-text-tertiary text-xs">Feels like {weather.feelsLike}°F</div>
                <div className="mt-2 adaptive-text-tertiary text-xs">{weather.city}</div>
              </div>
            </div>

            {/* Habit Tracker */}
            <div className="lg:col-span-2 p-6 hover:scale-105 transition-all duration-300 premium-glass-card transform">
              <h3 className="mb-4 font-semibold adaptive-text-primary text-lg">Habit Tracker</h3>
              <div className="space-y-3 mb-4 max-h-32 overflow-y-auto premium-scrollbar">
                {habits.map((habit) => (
                  <div key={habit.id} className="flex justify-between items-center bg-black/10 p-3 rounded-lg">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleHabit(habit.id)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                          habit.completedToday
                            ? "bg-gradient-to-r from-green-400 to-emerald-500 border-green-400"
                            : "border-gray-500 hover:border-cyan-400"
                        }`}
                      >
                        {habit.completedToday && <span className="text-white text-xs">✓</span>}
                      </button>
                      <span className="adaptive-text-secondary">{habit.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="adaptive-text-tertiary text-xs">🔥 {habit.streak} days</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newHabit}
                  onChange={(e) => setNewHabit(e.target.value)}
                  placeholder="Add new habit..."
                  className="flex-1 bg-black/20 px-3 py-2 border border-cyan-400/30 focus:border-cyan-400/50 rounded-lg focus:outline-none adaptive-text-primary placeholder-gray-400"
                  onKeyPress={(e) => e.key === "Enter" && addHabit()}
                />
                <button
                  onClick={addHabit}
                  className="bg-gradient-to-r from-cyan-500 hover:from-cyan-600 to-blue-500 hover:to-blue-600 px-4 py-2 rounded-lg text-white transition-all duration-300"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Focus Timer */}
            <div className="p-6 hover:scale-105 transition-all duration-300 premium-glass-card transform">
              <h3 className="mb-4 font-semibold adaptive-text-primary text-lg">Focus Timer</h3>
              <div className="text-center">
                <div className="mb-4 font-bold adaptive-text-accent text-3xl">
                  {String(focusTimer.minutes).padStart(2, "0")}:{String(focusTimer.seconds).padStart(2, "0")}
                </div>
                <div className="mb-4 adaptive-text-secondary text-sm">
                  {focusTimer.isBreak ? "Break Time" : "Focus Time"} • Session {focusTimer.session}
                </div>
                <div className="flex justify-center gap-2">
                  <button
                    onClick={toggleTimer}
                    className="bg-gradient-to-r from-green-500 hover:from-green-600 to-emerald-500 hover:to-emerald-600 px-4 py-2 rounded-lg text-white transition-all duration-300"
                  >
                    {focusTimer.isRunning ? "Pause" : "Start"}
                  </button>
                  <button
                    onClick={resetTimer}
                    className="bg-gradient-to-r from-red-500 hover:from-red-600 to-pink-500 hover:to-pink-600 px-4 py-2 rounded-lg text-white transition-all duration-300"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            {/* To-Do List */}
            <div className="lg:col-span-2 p-6 hover:scale-105 transition-all duration-300 premium-glass-card transform">
              <h3 className="mb-4 font-semibold adaptive-text-primary text-lg">To-Do List</h3>
              <div className="space-y-2 mb-4 max-h-40 overflow-y-auto premium-scrollbar">
                {todos.map((todo, index) => (
                  <div
                    key={todo.id}
                    draggable
                    onDragStart={() => setDraggedTodo(index)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(index)}
                    className={`flex items-center gap-3 p-3 rounded-lg bg-black/10 cursor-move hover:bg-black/20 transition-all duration-300 ${
                      draggedTodo === index ? "opacity-50 scale-95" : ""
                    }`}
                  >
                    <button
                      onClick={() => toggleTodo(todo.id)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                        todo.completed
                          ? "bg-gradient-to-r from-green-400 to-emerald-500 border-green-400"
                          : "border-gray-500 hover:border-cyan-400"
                      }`}
                    >
                      {todo.completed && <span className="text-white text-xs">✓</span>}
                    </button>
                    <span
                      className={`flex-1 transition-all duration-300 ${
                        todo.completed ? "line-through opacity-60 adaptive-text-tertiary" : "adaptive-text-secondary"
                      }`}
                    >
                      {todo.text}
                    </span>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="text-red-400 hover:text-red-300 transition-colors duration-300"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  placeholder="Add new task..."
                  className="flex-1 bg-black/20 px-3 py-2 border border-cyan-400/30 focus:border-cyan-400/50 rounded-lg focus:outline-none adaptive-text-primary placeholder-gray-400"
                  onKeyPress={(e) => e.key === "Enter" && addTodo()}
                />
                <button
                  onClick={addTodo}
                  className="bg-gradient-to-r from-cyan-500 hover:from-cyan-600 to-blue-500 hover:to-blue-600 px-4 py-2 rounded-lg text-white transition-all duration-300"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="p-6 hover:scale-105 transition-all duration-300 premium-glass-card transform">
              <h3 className="mb-4 font-semibold adaptive-text-primary text-lg">Quick Links</h3>
              <div className="gap-3 grid grid-cols-2">
                {[
                  { name: "Gmail", icon: "📧", color: "from-red-500 to-pink-500" },
                  { name: "Calendar", icon: "📅", color: "from-blue-500 to-cyan-500" },
                  { name: "Drive", icon: "💾", color: "from-green-500 to-emerald-500" },
                  { name: "Notes", icon: "📝", color: "from-yellow-500 to-orange-500" },
                ].map((link) => (
                  <button
                    key={link.name}
                    className={`p-3 rounded-lg bg-gradient-to-r ${link.color} text-white hover:scale-105 transition-all duration-300 text-center`}
                  >
                    <div className="mb-1 text-2xl">{link.icon}</div>
                    <div className="font-medium text-xs">{link.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .premium-glass-card {
          background: ${getGlassStyles().background};
          backdrop-filter: ${getGlassStyles().backdropFilter};
          border: ${getGlassStyles().border};
          border-radius: ${getGlassStyles().borderRadius};
          box-shadow: ${getGlassStyles().boxShadow};
        }
        
        .premium-glass-card:hover {
          background: rgba(0, 0, 0, 0.2);
          border-color: ${themeColors.borderHover};
          box-shadow: 
            0 16px 48px rgba(0, 0, 0, 0.4),
            0 0 24px ${themeColors.borderColor},
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }
        
        .adaptive-text-primary {
          color: ${themeColors.textPrimary};
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
          animation: text-glow-primary 8s ease-in-out infinite;
        }
        
        .adaptive-text-secondary {
          color: ${themeColors.textSecondary};
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
          animation: text-glow-secondary 10s ease-in-out infinite;
        }
        
        .adaptive-text-tertiary {
          color: ${themeColors.textTertiary};
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
          animation: text-glow-tertiary 12s ease-in-out infinite;
        }
        
        .adaptive-text-accent {
          color: ${themeColors.textAccent};
          text-shadow: 0 2px 12px rgba(100, 255, 218, 0.3);
          animation: text-glow-accent 6s ease-in-out infinite;
        }
        
        .premium-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .premium-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 4px;
        }
        
        .premium-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, ${themeColors.textAccent}, ${themeColors.textTertiary});
          border-radius: 4px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .premium-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, ${themeColors.textSecondary}, ${themeColors.textTertiary});
        }
        
        @keyframes gradient-shift {
          0%, 100% { transform: translateX(0%) translateY(0%); }
          25% { transform: translateX(5%) translateY(-5%); }
          50% { transform: translateX(-5%) translateY(5%); }
          75% { transform: translateX(3%) translateY(-3%); }
        }
        
        @keyframes gradient-pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-180deg); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
          33% { transform: translateY(-15px) translateX(10px) rotate(120deg); }
          66% { transform: translateY(10px) translateX(-15px) rotate(240deg); }
        }

        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
          50% { transform: translateY(25px) translateX(20px) rotate(-180deg); }
        }
        
        @keyframes text-glow-primary {
          0%, 100% { color: ${themeColors.textPrimary}; text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5); }
          25% { color: ${themeColors.textSecondary}; text-shadow: 0 2px 12px rgba(100, 255, 218, 0.2); }
          50% { color: ${themeColors.textTertiary}; text-shadow: 0 2px 16px rgba(100, 255, 218, 0.3); }
          75% { color: ${themeColors.textAccent}; text-shadow: 0 2px 12px rgba(100, 255, 218, 0.2); }
        }
        
        @keyframes text-glow-secondary {
          0%, 100% { color: ${themeColors.textSecondary}; }
          33% { color: ${themeColors.textTertiary}; }
          66% { color: ${themeColors.textAccent}; }
        }
        
        @keyframes text-glow-tertiary {
          0%, 100% { color: ${themeColors.textTertiary}; }
          50% { color: ${themeColors.textAccent}; }
        }
        
        @keyframes text-glow-accent {
          0%, 100% { 
            color: ${themeColors.textAccent}; 
            text-shadow: 0 2px 12px rgba(100, 255, 218, 0.3);
          }
          50% { 
            color: ${themeColors.textSecondary}; 
            text-shadow: 0 2px 20px rgba(29, 233, 182, 0.5);
          }
        }
        
        .animate-gradient-shift {
          animation: gradient-shift 20s ease-in-out infinite;
        }
        
        .animate-gradient-pulse {
          animation: gradient-pulse 15s ease-in-out infinite;
        }
        
        .animate-float {
          animation: float 25s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 30s ease-in-out infinite 5s;
        }

        .animate-float-slow {
          animation: float-slow 35s ease-in-out infinite 2s;
        }

        .animate-float-reverse {
          animation: float-reverse 28s ease-in-out infinite 8s;
        }
      `}</style>
    </div>
  )
}
