// Fake data for now. Later this will come from your backend API.

export type Trend = 'up' | 'down' | 'flat'

export interface Stat {
  id: string
  label: string
  value: string
  note: string
  trend: Trend
}

export interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  text: string
  chart?: number[] // optional mini chart inside an assistant message
}

export const stats: Stat[] = [
  { id: 'temp', label: 'Pump temperature', value: '72.4 °C', note: '1.2 vs yesterday', trend: 'up' },
  { id: 'hum', label: 'Humidity', value: '48 %', note: '0.6 vs yesterday', trend: 'down' },
  { id: 'press', label: 'Pressure', value: '3.2 bar', note: 'stable', trend: 'flat' },
  { id: 'tags', label: 'Tags reporting', value: '128 / 130', note: '2 stale', trend: 'flat' },
]

export const temperatureSeries: number[] = [
  70, 73, 72, 72, 76, 78, 75, 76, 79, 77, 73, 74, 75, 71, 68, 69, 70, 66, 65, 67, 64, 66, 69, 68, 67, 71, 75, 77, 74, 76, 79, 83, 80, 78, 82, 84, 81, 79, 80, 77,
]

export const humiditySeries: number[] = [
  50, 52, 48, 46, 47, 46, 41, 39, 40, 37, 35, 38, 34, 31, 34, 36, 33, 35, 41, 47, 45, 44, 48, 52, 54, 52, 49, 50, 53, 52, 47, 46, 49, 43, 40, 45, 37, 34, 33, 29,
]

export const initialMessages: ChatMessage[] = [
  { id: 1, role: 'user', text: 'Show me the temperature trend for pump 3 over the last 24 hours' },
  {
    id: 2,
    role: 'assistant',
    text: 'Pump 3 temperature peaked at 78.1 °C around 14:20, then settled near 72 °C.',
    chart: [60, 55, 58, 52, 57, 62, 66, 65, 72, 75, 73, 78, 80, 76, 74, 70, 66, 62, 60, 58, 55, 59, 56, 62],
  },
  { id: 3, role: 'user', text: 'What is humidity?' },
  { id: 4, role: 'assistant', text: 'Humidity (Zone A) is currently 48 %, down 0.6 points from yesterday’s average.' },
]

export const suggestions: string[] = ['Trend temperature (pump)', 'What is humidity?']

export const timeLabels: string[] = ['00:00', '06:00', '12:00', '18:00', '24:00']