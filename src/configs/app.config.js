import { BASE_USED_URL } from "constants/api.constant"

const appConfig = {
    apiPrefix: BASE_USED_URL,
    // apiPrefix: 'http://35.159.9.64:5500/v1',
    authenticatedEntryPath: '/school-profile',
    authenticatedAdminEntryPath: '/school-list',
    unAuthenticatedEntryPath: '/sign-in',
    tourPath: '/',
    enableMock: false
}

export default appConfig