import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import registerSchema from "./schemas/register-schema";
import http from "../../utils/http";
import { useNavigate } from "react-router";

const Register = () => {
  const navigate = useNavigate();
  const [isSubmit, setIsSubmit] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmit(true);

    console.log(data);

    try {
      const response = await http.post("/register", data, {
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );

          setProgress(percent);
        },
      });

      if (response.status === 201) {
        navigate("/");
      }
    } catch (error) {
      const { _meta, errors } = error.response.data;

      for (const field in errors) {
        setError(field, { message: errors[field] });
      }
    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan lengkapi form dibawah ini</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <label className="floating-label flex flex-col">
              <span>Full Name</span>
              <input
                type="text"
                placeholder="Masukkan nama kamu"
                className="input input-md"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-rose-500">{errors.name.message}</p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Email</span>
              <input
                type="email"
                placeholder="Masukkan email"
                className="input input-md"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-rose-500">{errors.email.message}</p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input
                type="password"
                placeholder="Masukkan password"
                className="input input-md"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-rose-500">{errors.password.message}</p>
              )}
            </label>

            <div className="space-x-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmit}
              >
                {isSubmit ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : (
                  "Buat Akun"
                )}
              </button>
              <button type="reset" className="btn btn-outline">
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
