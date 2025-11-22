import { useState, useEffect, useCallback } from 'react'
import { getUsers } from '@actions/userActions'

const useUserSearch = initialData => {
  const [users, setUsers] = useState(initialData)
  const [searchQuery, setSearchQuery] = useState('')
  const [isFirstLoad, setIsFirstLoad] = useState(true)

  const handleSearch = useCallback(query => {
    setSearchQuery(query)
    setIsFirstLoad(false)
  }, [])
  
  useEffect(() => {
    if (isFirstLoad)
      return
    
    if (searchQuery === '')
      getUsers().then(data => setUsers(data))
    else
      getUsers(searchQuery).then(data => setUsers(data))
  }, [searchQuery, isFirstLoad])

  return { users, handleSearch }
}

export default useUserSearch