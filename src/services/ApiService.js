import { BASE_URL } from 'constants/api.constant'
import BaseService from './BaseService'
import { useSelector } from 'react-redux'
import { decryptData } from 'utilities/Store_data';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
import CryptoJS from 'crypto-js';

// const db_name = parsed_data ? decryptData(parsed_data, SCHOOL_DATA_ENCRYPTION_KEY)?.db_name : "";
const secretKey = "your-secret-key";
const encryptData = (data) => {
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), secretKey).toString();
    return encrypted;
};
const ApiService = {
    fetchData: async (param) => {
        const s_data = localStorage.getItem('admin');
      const token2 = s_data ? JSON.parse(JSON.parse(s_data)?.auth)?.session?.token : '';
      console.log("admin----",token2);
        const parsed_data = s_data ? JSON.parse(JSON.parse(s_data)?.auth)?.user : '';
        

          
        const decrypted_data = parsed_data ? JSON.parse(CryptoJS.AES.decrypt(parsed_data, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : "";
        const db_name = decrypted_data ? decrypted_data?.db_name : "";        
        const data = param.data;
        console.log("mayuti9----",decrypted_data);
        const q_params = param ? {
            ...param,
            data: {
                ...data,
                session_data: decrypted_data
            }
        } : {
            data: {
                session_data: decrypted_data
            }
        };

        return new Promise((resolve, reject) => {
            BaseService(q_params).then(response => {
                resolve(response)
            }).catch(errors => {
                reject(errors)
            })
        })
    },
    getData: (params) => {
        return new Promise((resolve, reject) => {
            fetch(BASE_URL + params.url).then(res => {
                resolve(JSON.parse(res._bodyInit))
            }).catch(errors => {
                reject(errors)
            })
        })
    },
    postData: (params) => {
        return new Promise((resolve, reject) => {
            fetch(BASE_URL + params.url, {
                method: "POST",
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                // Adding body or contents to send
                body: JSON.stringify(params.data),
            }).then(res => {
                // console.warn(params.data);
                resolve(JSON.parse(res._bodyInit))
            }).catch(errors => {
                reject(errors)
            })
        })
    },
    fileUpload: (params) => {
        return new Promise((resolve, reject) => {
            fetch(BASE_URL + params.url, {
                method: "POST",
                // Adding body or contents to send
                body: params.data,
            }).then(res => {
                // console.warn(params.data);
                resolve(JSON.parse(res._bodyInit))
            }).catch(errors => {
                reject(errors)
            })
        })
    }
}

export default ApiService