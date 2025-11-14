import CryptoJS from 'crypto-js';

export const encryptData = (key, data) => {
    const encrypted = CryptoJS.AES.encrypt(data, key).toString();
    return encrypted;
}

export const decryptData = async (data, key) => {
    try {
        const decrypted = await CryptoJS.AES.decrypt(data, key).toString(CryptoJS.enc.Utf8);
        return JSON.parse(decrypted);
    } catch (error) {
        console.log(error);
        localStorage.removeItem('admin');
        window.location.href = "/sign-in"
    }
}

export const get_trimmed_data = (data) => {
    return data
}