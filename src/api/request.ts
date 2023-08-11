import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig
} from 'axios'
import qs from 'qs'

// HY 并没有什么实际的含义
export interface HTTPRequestInterceptors<T = AxiosResponse> {
  requestInterceptor?: (config: AxiosRequestConfig) => InternalAxiosRequestConfig
  requestInterceptorCatch?: (error: any) => any
  responseInterceptor?: (res: T) => T
  responseInterceptorCatch?: (error: any) => any
}

export interface HTTPRequestConfig<T = AxiosResponse> extends AxiosRequestConfig {
  interceptors?: HTTPRequestInterceptors<T>
}

export class HTTPRequest {
  instance: AxiosInstance
  interceptors?: HTTPRequestInterceptors

  constructor(config: HTTPRequestConfig) {
    this.instance = axios.create({
      baseURL: import.meta.env.VITE_APP_BASE_URL,
      ...config
    })
    this.interceptors = config.interceptors

    // 对象维度的 interceptor
    this.instance.interceptors.request.use(
      this.interceptors?.requestInterceptor,
      this.interceptors?.requestInterceptorCatch
    )
    this.instance.interceptors.response.use(
      this.interceptors?.responseInterceptor,
      this.interceptors?.responseInterceptorCatch
    )

    // 全局维度的 interceptor
    this.instance.interceptors.request.use(
      (config) => {
        const accessToken = localStorage.getItem('accessToken')
        if (accessToken) {
          config.headers.Authorization = accessToken
        }
        return config
      },
      (error) => {
        return error
      }
    )

    this.instance.interceptors.response.use(
      (res) => {
        return res.data
      },
      (error) => {
        return error
      }
    )
  }

  request<T>(config: HTTPRequestConfig<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      // 单个请求维度的 interceptor
      if (config.interceptors?.requestInterceptor) {
        config = config.interceptors.requestInterceptor(config)
      }

      this.instance
        .request<any, T>(config)
        .then((res) => {
          // 单个请求纬度的 response interceptor
          if (config.interceptors?.responseInterceptor) {
            res = config.interceptors.responseInterceptor(res)
          }
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  get<T>(config: HTTPRequestConfig<T>): Promise<T> {
    return this.request({
      ...config,
      method: 'GET',
      paramsSerializer: {
        serialize: (params: Record<string, any>): string => {
          return qs.stringify(params, { arrayFormat: 'repeat' })
        }
      }
    })
  }

  post<T>(config: HTTPRequestConfig<T>): Promise<T> {
    return this.request({
      ...config,
      method: 'POST'
    })
  }

  put<T>(config: HTTPRequestConfig<T>): Promise<T> {
    return this.request({
      ...config,
      method: 'PUT'
    })
  }

  delete<T>(config: HTTPRequestConfig<T>): Promise<T> {
    return this.request({
      ...config,
      method: 'DELETE',
      paramsSerializer: {
        serialize: (params: Record<string, any>): string => {
          return qs.stringify(params, { arrayFormat: 'repeat' })
        }
      }
    })
  }
}
