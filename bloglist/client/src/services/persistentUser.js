const storageKey = 'loggedBlogappUser'

export const getUser = () => {
  const loggedUserJSON = window.localStorage.getItem(storageKey)
  if (!loggedUserJSON) return null

  try {
    const user = JSON.parse(loggedUserJSON)
    if (user?.token && user.id) return user
  } catch {
    removeUser()
    return null
  }

  removeUser()
  return null
}

export const saveUser = user => {
  window.localStorage.setItem(storageKey, JSON.stringify(user))
}

export const removeUser = () => {
  window.localStorage.removeItem(storageKey)
}
