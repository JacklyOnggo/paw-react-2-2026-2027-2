import z from 'zod'

const loginSchema = z.object({
  email: z.email('Email tidak valid'),
  password: z.string().min(8, 'Kata sandi harus memiliki minimal 8 karakter'),
})

export default loginSchema
