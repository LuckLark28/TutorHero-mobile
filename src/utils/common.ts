import currency from 'currency.js'
import type { ResponseWrapper } from '@/model'
import { showFailToast, showToast } from 'vant'

export function currencyStrFormat(value: string | number, symbol: string = '¥ ') {
  return currency(value, { symbol }).format()
}

export function currencyFormat(value: currency, symbol: string = '¥ ') {
  return value.format({ symbol })
}

export function getTopSafeArea(): number  {
  return parseInt(window.getComputedStyle(document.documentElement).getPropertyValue('--sat').replace('px', ''))
}


export function responseUnwrapper<T>(response: ResponseWrapper<T>): T | undefined {
  if (!response.success && response.code === 'A00004') {
    showFailToast('登录已失效');
    localStorage.clear()
    location.reload()
  } else if (!response.success) {
    showFailToast(response.msg)
  } else {
    return response.data
  }
}

export function stringEllipsis(value: string, wordCount: number): string {
  if (!value) return ''
  if (value.length > wordCount) {
    return value.slice(0, wordCount) + '...'
  }
  return value
}

export function getGBStringLen(value: string) {
  let len: number, code: number
  if (value == null || value == '') return 0
  len = value.length
  for (let i = 0; i < value.length; i++) {
    code = value.charCodeAt(i)
    if (code > 255) len++
  }
  return len
}

export function fileNameEllipsis(fileName: string, wordCount: number): string {
  if (!fileName) return ''
  const fileNameList = fileName.split('.')
  const fileRealName = fileNameList.slice(0, fileNameList.length - 1).join('.')
  if (fileRealName.length > wordCount) {
    const fileSuffix = fileNameList[fileNameList.length - 1]
    return (
      fileRealName.slice(0, wordCount - 3) +
      '...' +
      fileRealName.slice(fileRealName.length - 2, fileRealName.length) +
      '.' +
      fileSuffix
    )
  }
  return fileName
}

export const newWindowTo = (url: string) => {
  window.open(url, '_blank')
}

export function getRandomArrayElements<E>(arr: E[], count: number) {
  const shuffled = JSON.parse(JSON.stringify(arr)).slice(0)
  let i = arr.length
  const min = i - count
  let temp: E
  let index: number
  while (i-- > min) {
      index = Math.floor((i + 1) * Math.random());
      temp = shuffled[index];
      shuffled[index] = shuffled[i];
      shuffled[i] = temp;
  }
  return shuffled.slice(min);
}

export function developingNow() {
  showToast('该功能正在开发中, 敬请期待！')
}

