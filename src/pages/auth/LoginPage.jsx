// src/pages/auth/LoginPage.jsx
import { useState, useEffect } from "react";
import "./page-auth.css";
import axios from "axios";
import Swal from "sweetalert2";
import { AuthWrapper } from "./AuthWrapper";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const [formData, setFormData] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const tokenlogin = localStorage.getItem("token");
  // const id_role = localStorage.getItem("id_role");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, formData);
      console.log("Response Login :", response);
      const token = response.data.token;
      const id_user = response.data.data.id_user;
      const id_role = response.data.data.id_role;
      const id_bagian = response.data.data.id_bagian;
      const id_karyawan = response.data.data.id_karyawan;
      const nama = response.data.data.nama;
      const kantor_latitude = response.data.data.latitude;
      const kantor_longitude = response.data.data.longitude;
      const nama_kantor = response.data.data.nama_kantor;
      const nama_departemen = response.data.data.nama_departemen;
      const nama_bagian = response.data.data.nama_bagian;
      localStorage.setItem("id_role", id_role);
      localStorage.setItem("id_user", id_user);
      localStorage.setItem("id_bagian", id_bagian);
      localStorage.setItem("id_karyawan", id_karyawan);
      localStorage.setItem("nama_lengkap", nama);
      localStorage.setItem("kantor_latitude", kantor_latitude);
      localStorage.setItem("kantor_longitude", kantor_longitude);
      localStorage.setItem("nama_kantor", nama_kantor);
      localStorage.setItem("nama_departemen", nama_departemen);
      localStorage.setItem("nama_bagian", nama_bagian);
      localStorage.setItem("token", token);
      Swal.fire({
        title: "Login",
        text: `Login Berhasil, selamat datang ${nama}`,
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
        position: "center",
        timerProgressBar: true,
      }).then(() => {
        if (id_role != null) {
          navigate(`/${id_role}/dashboard`);
        }
      });
    } catch (error) {
      console.error("Error Login :", error);
      Swal.fire({
        title: "Login",
        text: `Login gagal, periksa kembali username dan password`,
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
        position: "center",
        timerProgressBar: true,
      });
    }
  };

  useEffect(() => {
    if (tokenlogin) {
      navigate(`/${localStorage.getItem("id_role")}/dashboard`);
    }
  }, []);

  return (
    <AuthWrapper>
      <form className="mb-3" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <input
            type="text"
            className="form-control"
            id="username"
            name="username"
            onChange={handleChange}
            placeholder="USERNAME"
            autoFocus
          />
        </div>

        <div className="mb-3 form-password-toggle">
          <div className="d-flex justify-content-between">
            <label className="form-label" htmlFor="password">
              Password
            </label>
          </div>
          <div className="input-group input-group-merge">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="form-control"
              name="password"
              placeholder="············"
              aria-describedby="password"
              onChange={handleChange}
            />
            <span
              className="input-group-text cursor-pointer"
              onClick={togglePasswordVisibility}
              style={{ userSelect: "none" }}
            >
              <i
                className={`icon-base bx ${
                  showPassword ? "bx-show" : "bx-hide"
                }`}
              ></i>
            </span>
          </div>
        </div>

        <div className="mt-5">
          <button className="btn btn-primary d-grid w-100" type="submit">
            Login
          </button>
        </div>
      </form>
    </AuthWrapper>
  );
};

export default LoginPage;
