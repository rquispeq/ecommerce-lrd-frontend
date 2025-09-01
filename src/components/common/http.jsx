export const apiUrl = "http://localhost:8080/api"
export const adminToken = () => {
  const data = localStorage.getItem("adminInfo")
  const adminData = JSON.parse(data)
  return adminData?.token
}

export const userToken = () => {
  const data = localStorage.getItem("userInfo")
  const adminData = JSON.parse(data)
  return adminData?.token
}
