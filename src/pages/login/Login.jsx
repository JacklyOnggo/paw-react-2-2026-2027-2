import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { NavLink } from 'react-router'

import loginSchema from './schemas/login-schema'

const Login = () => {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data) => {
    setIsLoading(true)
    console.log(data)

    setTimeout(() => {
      setIsLoading(false)
    }, 5000)
  }

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md w-96">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p className="text-md text-slate-300">Buat akun baru untuk memulai</p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="floating-label group">
                <span className="group-focus-within:text-primary leading-none">
                  Email Anda
                </span>
                <input
                  type="email"
                  placeholder="nama@email.com"
                  className={`input input-md focus:input-primary ${errors.email ? 'input-error' : ''}`}
                  {...register('email')}
                />
              </label>
              {errors.email && (
                <p className="text-rose-500">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label className="floating-label group">
                <span className="group-focus-within:text-primary leading-none">
                  Kata Sandi
                </span>
                <input
                  type="password"
                  placeholder="Masukkan kata sandi Anda"
                  className={`input input-md focus:input-primary ${errors.password ? 'input-error' : ''}`}
                  {...register('password')}
                />
              </label>
              {errors.password && (
                <p className="text-rose-500">{errors.password.message}</p>
              )}
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="space-x-2">
                  <span className="loading loading-spinner loading-xs"></span>{' '}
                  <span>Loading...</span>
                </div>
              ) : (
                'Login'
              )}
            </button>
          </form>

          <div>
            Belum punya akun?{' '}
            <NavLink to="/register" className="text-primary">
              Daftar
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
