import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Get the client's IP address using a free IP service
 * Falls back to 'unknown' if the service is unavailable
 */
export async function getClientIP(): Promise<string> {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
    
    const response = await fetch('https://api.ipify.org?format=json', {
      method: 'GET',
      signal: controller.signal,
    })
    
    clearTimeout(timeoutId)
    
    if (!response.ok) {
      throw new Error('Failed to fetch IP')
    }
    
    const data = await response.json()
    const ip = data.ip || 'unknown'
    console.log('Client IP Address:', ip)
    return ip
  } catch (error) {
    console.warn('Failed to get client IP:', error)
    return 'unknown'
  }
}
