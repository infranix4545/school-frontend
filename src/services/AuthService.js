import ApiService from './ApiService'

export async function apiSignIn(data) {
    return ApiService.fetchData({
        url: '/school-login',
        method: 'post',
        headers: {
            Accept: "applicaiton/json",
            "Content-Type": "application/json",
        },
        // withCredentials: true,
        // 'credentials': 'include',
        data
    })
}

export async function get_login_data_api(data) {
    return ApiService.fetchData({
        url: '/school-login',
        method: 'get',
        data
    })
}

export async function apiSignUp(data) {
    return ApiService.fetchData({
        url: '/sign-up',
        method: 'post',
        data
    })
}

export async function apiSignOut(data) {
    return ApiService.fetchData({
        url: '/sign-out',
        method: 'post',
        data
    })
}



export async function apiForgotPassword(data) {
  return ApiService.fetchData({
    url: "/send-admin-otp",
    method: "post",
    data,
  });
}
export async function apiResetPassword(data) {
  return ApiService.fetchData({
    url: "/reset-admin-password",
    method: "post",
    data,
  });
}

export async function apisendPassword(data) {
    return ApiService.fetchData({
        url: "/send-admin-password",
        method: "post",
        data,
    });
}