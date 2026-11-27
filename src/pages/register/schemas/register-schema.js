import z from 'zod'

const registerSchema = z.object({
  name: z.string().min(5, 'Nama minimal 5 karakter'),
  email: z.email('Email tidak valid'),
  password: z.string().min(8, 'Kata sandi harus memiliki minimal 8 karakter'),
})

export default registerSchema
