import { ossGetToken } from "@/api/qiniu"
import type { UploaderFileListItem } from "vant/lib/uploader/types"
import type { Numeric } from "vant/lib/utils"
import { responseUnwrapper } from "./common"
import * as qiniu from 'qiniu-js'
import type { Observable } from "qiniu-js/esm/utils"

export function getFileType(fileName: string): string {
  if (fileName.endsWith('.pdf')) return 'pdf'
  else if (fileName.endsWith('.zip') || fileName.endsWith('.rar')) return 'zip/rar'
  else if (
    fileName.endsWith('.jpg') ||
    fileName.endsWith('.jpeg') ||
    fileName.endsWith('.svg') ||
    fileName.endsWith('.png') ||
    fileName.endsWith('.JPG') ||
    fileName.endsWith('.PNG')
  )
    return 'image'
  else return 'unknown'
}

export function getAssetsFile(url: string): string {
  return new URL(`../assets/${url}`, import.meta.url).href
}

export function getOssFile(url: string): string {
  return import.meta.env.VITE_APP_STATIC_URL + url
}

export function mapFileTypeToDefaultIcon(mimeType: string): string {
  switch (mimeType) {
    case 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
    case 'application/vnd.ms-excel':
      return getAssetsFile('globalStatic/fileType/xlsx.svg')
    case 'application/pdf':
      return getAssetsFile('globalStatic/fileType/pdf.svg')
    case 'application/zip':
    case 'application/x-zip-compressed':
    case 'application/rar':
      return getAssetsFile('globalStatic/fileType/zip.svg')
    case 'application/msword':
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
      return getAssetsFile('globalStatic/fileType/word.svg')
    case 'video/mp4':
      return getAssetsFile('globalStatic/fileType/mp4.svg')
    case 'application/vnd.ms-powerpoint':
    case 'application/vnd.openxmlformats-officedocument.presentationml.presentation':
      return getAssetsFile('globalStatic/fileType/ppt.svg')
  }
  return getAssetsFile('globalStatic/fileType/unknown.svg')
}

export function mapFileNameToMimeType(fileName: string): string {
  if (fileName.endsWith('.pdf')) return 'application/pdf'
  else if (fileName.endsWith('.zip') || fileName.endsWith('.rar')) return 'application/zip'
  else if (
    fileName.endsWith('.jpg') ||
    fileName.endsWith('.jpeg') ||
    fileName.endsWith('.svg') ||
    fileName.endsWith('.png') ||
    fileName.endsWith('.JPG') ||
    fileName.endsWith('.PNG')
  )
    return 'image/jpeg'
  else if (fileName.endsWith('.doc') || fileName.endsWith('.docx')) return 'application/msword'
  else if (fileName.endsWith('.ppt') || fileName.endsWith('.pptx'))
    return 'application/vnd.ms-powerpoint'
  else if (fileName.endsWith('.xls') || fileName.endsWith('.xlsx'))
    return 'application/vnd.ms-excel'
  else return 'application/octet-stream'
}
