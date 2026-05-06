// import Cookies from 'js-cookie'

const TokenKey = 'regsystem_token'
const projectId = 'projectId'
const TransitPlatform = 'TransitPlatform'
const PersonnelFirstHint = 'personnelFirstHint'
export function getToken() {
  return sessionStorage.getItem(TokenKey)
}

export function setToken(token) {
  return sessionStorage.setItem(TokenKey, token)
}

export function removeToken() {
  return sessionStorage.removeItem(TokenKey)
}

export function setProjectId(id) {
  return sessionStorage.setItem(projectId, id)
}
export function getProjectId() {
  return sessionStorage.getItem(projectId)
}
export function removeProjectId() {
  return sessionStorage.removeItem(projectId)
}
export function setPersonnelFirstHint(val) {
  return sessionStorage.setItem(PersonnelFirstHint, val)
}
export function getPersonnelFirstHint() {
  return sessionStorage.getItem(PersonnelFirstHint)
}
export function setTransitPlatform(val) {
  return sessionStorage.setItem(TransitPlatform, val)
}
export function getTransitPlatform() {
  return sessionStorage.getItem(TransitPlatform)
}
export function removeTransitPlatform() {
  return sessionStorage.removeItem(TransitPlatform)
}
