import { useEffect, useState } from 'react'

const Home = () => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('paw2-user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Data paw2-user di localStorage tidak valid:', error)
        localStorage.removeItem('paw2-user')
      }
    }
  }, [])

  return (
    <div className='flex justify-center items-center w-screen flex-col'>
      <h1 className='text-2xl'>
        Selamat Datang, {user?.name}
      </h1>
    </div>
  )
}

export default Home
