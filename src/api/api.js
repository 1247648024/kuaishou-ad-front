import axios from 'axios'

// axios.defaults.baseURL = "http://localhost:8080/api"
axios.defaults.baseURL = "https://kuaishou.newtopad.com"
axios.defaults.timeout = 180000
axios.defaults.withCredentials = true
const defaultHeaders = {
    Accept: 'application/json, text/plain, */*; charset=utf-8',
    'Content-Type': 'application/json; charset=utf-8',
    Pragma: 'no-cache',
    'Cache-Control': 'no-cache'
}

const commonHeader = {'key': sessionStorage.getItem('key')}
// 设置默认头
Object.assign(axios.defaults.headers.common, Object.assign(defaultHeaders, commonHeader))


export const saveAd = (ad) => {
  return axios.post(`/api/ad`, ad, {'headers': {'key': sessionStorage.getItem('key')}})
}

export const getAdList = (page = 1, pageSize = 10, adid= '') => {
  return axios.get(`/api/ads?pageNumber=${page}&pageSize=${pageSize}&adid=${adid}`, {'headers': {'key': sessionStorage.getItem('key')}})
}

export const deleteAd = (id) => {
  return axios.delete(`/api/ad?id=${id}`, {'headers': {'key': sessionStorage.getItem('key')}})
}

export const saveAccountConfig = (ad) => {
  return axios.post(`/api/account-config`, ad, {'headers': {'key': sessionStorage.getItem('key')}})
}

export const exportExcelCreateTask = (month) => {
  return axios.post(`/api/export-excel-create-task`, {month: month}, {'headers': {'key': sessionStorage.getItem('key')}})
}

export const getExportExcelProgress = (exportKey) => {
  return axios.get(`/api/export-excel-progress?exportKey=${exportKey}`, {'headers': {'key': sessionStorage.getItem('key')}})
}

export function downloadZip(url, params = {}, fileName = 'download.zip') {
  return axios
    .get(url, {
      params,
      responseType: 'blob',
      timeout: 0,
      headers: {'key': sessionStorage.getItem('key')}
    })
    .then(res => {
      // 从响应头里拿后端给的文件名（可选）
      const disposition = res.headers['content-disposition']
      if (disposition) {
        const match = disposition.match(/filename\*=UTF-8''(.+)/)
        if (match && match[1]) fileName = decodeURIComponent(match[1])
      }

      // 创建 Blob 对象
      const blob = new Blob([res.data], { type: 'application/zip' })

      // 利用 <a> 标签下载
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // 释放内存
      URL.revokeObjectURL(link.href)
    })
}
