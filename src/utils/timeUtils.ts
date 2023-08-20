export function calculateTimeDifference(difference: number) {
  const day = Math.floor(difference / 86400)
  const hour = Math.floor((difference % 86400) / 3600)
  const minute = Math.floor((difference % 3600) / 60)
  const second = difference % 60
  return { day, hour, minute, second }
}

function padTo2Digits(num: number) {
  return num.toString().padStart(2, '0')
}

export function formatDate(date: Date) {
  return (
    [date.getFullYear(), padTo2Digits(date.getMonth() + 1), padTo2Digits(date.getDate())].join(
      '-'
    ) +
    ' ' +
    [
      padTo2Digits(date.getHours()),
      padTo2Digits(date.getMinutes()),
      padTo2Digits(date.getSeconds())
    ].join(':')
  )
}

export function tsToStr(ts: number | string) {
  const tmp = Number(ts)
  if (tmp > 1683089705 * 1000) {
    const date = new Date(ts)
    return formatDate(date)
  } else {
    // ts 单位是 s
    const date = new Date(tmp * 1000)
    return formatDate(date)
  }
}

export function tsToFamiliarStr(ts: number | string, fullStr = false) {
  if (!ts) return ''
  const currentTs = Date.now() / 1000
  let tmp = Number(ts)
  if (tmp > 1683089705 * 1000) {
    tmp = tmp / 1000
  }
  const timeDifference = currentTs - tmp
  if (timeDifference < 60) {
    return '刚刚'
  } else if (timeDifference < 60 * 60) {
    return `${Math.floor(timeDifference / 60)}分钟前`
  } else if (timeDifference < 60 * 60 * 24) {
    return `${Math.floor(timeDifference / (60 * 60))}小时前`
  } else if (timeDifference < 60 * 60 * 24 * 5) {
    return `${Math.floor(timeDifference / (60 * 60 * 24))}天前`
  } else {
    const date = new Date(tmp * 1000)
    if (!fullStr) {
      if (date.getFullYear() === new Date().getFullYear()) {
        return formatDate(date).substring(5, 10)
      } else {
        return formatDate(date).substring(0, 10)
      }
    } else {
      return formatDate(date)
    }
  }
}

export function minutesToFuzzyStr(minutes: number) {
  if (minutes <= 30) {
    return '<半小时'
  } else if (minutes <= 60) {
    return '<1h'
  } else if (minutes <= 120) {
    return '<2h'
  } else {
    return Math.floor(minutes / 60) + '小时'
  }
}
