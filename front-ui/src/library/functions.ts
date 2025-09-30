import { ErrorResponse } from "./interfaces";
import dayjs from "dayjs";
import LocalizedFormat from "dayjs/plugin/localizedFormat"
import RelativeTime from "dayjs/plugin/relativeTime"

dayjs.extend(LocalizedFormat)
dayjs.extend(RelativeTime)

export const ValidationError = (formik: any, response: ErrorResponse) => {
  if (response?.data?.validation && typeof response.data.validation === 'object') {
    formik.setErrors(response.data.validation);
  } else {
    console.log("ValidationError was called with invalid data:", response);
  }
}


export const inStorage = (key:string , value:string, remember:boolean = false) => {
    remember ? localStorage.setItem(key, value) : sessionStorage.setItem(key, value)
}

export const fromStorage = (key:string):string|null => {
    return localStorage.getItem(key) || sessionStorage.getItem(key)

}
export  const removeStorage = (key:string) => {
    localStorage.removeItem(key)
    sessionStorage.removeItem(key)

}

export const dtFormat = (dt:string , format:string = 'lll'):string => {
    return dayjs(dt).format(format)
}

export const dtFormNow = (dt:string ):string => {
    return dayjs(dt).fromNow()
}


export const imgUrl = (filename : string): string => 
    `${import.meta.env.VITE_API_URL}/image/${filename}`