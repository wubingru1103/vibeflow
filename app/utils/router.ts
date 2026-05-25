export interface RouteOptions {
  url: string
  params?: Record<string, any>
}

export function navigateTo(options: RouteOptions): void {
  const { url, params } = options
  let fullUrl = url
  if (params) {
    const query = Object.keys(params)
      .map(key => `${key}=${encodeURIComponent(params[key])}`)
      .join('&')
    fullUrl += `?${query}`
  }
  uni.navigateTo({ url: fullUrl })
}

export function navigateBack(delta: number = 1): void {
  uni.navigateBack({ delta })
}

export function switchTab(url: string): void {
  uni.switchTab({ url })
}

export function reLaunch(url: string): void {
  uni.reLaunch({ url })
}

export function redirectTo(options: RouteOptions): void {
  const { url, params } = options
  let fullUrl = url
  if (params) {
    const query = Object.keys(params)
      .map(key => `${key}=${encodeURIComponent(params[key])}`)
      .join('&')
    fullUrl += `?${query}`
  }
  uni.redirectTo({ url: fullUrl })
}
