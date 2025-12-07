// import { useState, useEffect } from "react";
// import "./page-auth.css";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { AuthWrapper } from "./AuthWrapper";
// import { useNavigate } from "react-router-dom";

// const LoginPage = () => {
//   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
//   const [formData, setFormData] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();
//   const tokenlogin = localStorage.getItem("token");

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const togglePasswordVisibility = () => {
//     setShowPassword((prev) => !prev);
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setIsLoading(true);
    
//     try {
//       const response = await axios.post(`${API_BASE_URL}/login`, formData);
//       console.log("Response Login :", response);
//       const token = response.data.token;
//       const id_user = response.data.data.id_user;
//       const id_role = response.data.data.role;
//       const id_kantor = response.data.data.id_kantor;
//       const id_karyawan = response.data.data.id_karyawan;
//       const nama = response.data.data.nama;
//       const kantor_latitude = response.data.data.latitude;
//       const kantor_longitude = response.data.data.longitude;
//       const nama_kantor = response.data.data.nama_kantor;
//       const nama_gudang = response.data.data.nama_gudang;
//       const nama_unit = response.data.data.nama_unit;
//       const id_unit = response.data.data.id_unit;
//       const id_gudang = response.data.data.id_gudang;
      
//       localStorage.setItem("id_role", id_role);
//       localStorage.setItem("id_user", id_user);
//       localStorage.setItem("id_kantor", id_kantor);
//       localStorage.setItem("id_gudang", id_gudang);
//       localStorage.setItem("id_unit", id_unit);
//       localStorage.setItem("id_karyawan", id_karyawan);
//       localStorage.setItem("nama_lengkap", nama);
//       localStorage.setItem("kantor_latitude", kantor_latitude);
//       localStorage.setItem("kantor_longitude", kantor_longitude);
//       localStorage.setItem("nama_kantor", nama_kantor);
//       localStorage.setItem("nama_gudang", nama_gudang);
//       localStorage.setItem("nama_unit", nama_unit);
//       localStorage.setItem("token", token);
      
//       Swal.fire({
//         title: "Login Berhasil!",
//         text: `Selamat datang, ${nama}`,
//         icon: "success",
//         showConfirmButton: false,
//         timer: 2000,
//         position: "center",
//         timerProgressBar: true,
//       }).then(() => {
//         if (id_role != null) {
//           navigate(`/${id_role}/dashboard`);
//         }
//       });
//     } catch (error) {
//       console.error("Error Login :", error);
//       Swal.fire({
//         title: "Login Gagal",
//         text: "Periksa kembali username dan password Anda",
//         icon: "error",
//         showConfirmButton: false,
//         timer: 2000,
//         position: "center",
//         timerProgressBar: true,
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (tokenlogin) {
//       navigate(`/${localStorage.getItem("role")}/dashboard`);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   return (
//     <AuthWrapper>
//       {/* Logo Watermark Background */}
//       <div className="auth-watermark">
//         <img src="/assets/img/logos/delapanlogo.png" alt="watermark" />
//       </div>

//       <div className="auth-header">
//         <div className="auth-logo-main">
//           <img src="/assets/img/logos/delapanlogo.png" alt="company-logo" />
//         </div>
//         <h4 className="auth-title">Selamat Datang!</h4>
//         <p className="auth-subtitle">Silakan login ke akun Anda</p>
//       </div>

//       <form className="auth-form" onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label htmlFor="username" className="form-label">
//             <i className="bx bx-user"></i> Username
//           </label>
//           <input
//             type="text"
//             className="form-input"
//             id="username"
//             name="username"
//             onChange={handleChange}
//             placeholder="Masukkan username"
//             required
//             autoFocus
//           />
//         </div>

//         <div className="form-group">
//           <label htmlFor="password" className="form-label">
//             <i className="bx bx-lock-alt"></i> Password
//           </label>
//           <div className="password-input-wrapper">
//             <input
//               type={showPassword ? "text" : "password"}
//               id="password"
//               className="form-input"
//               name="password"
//               placeholder="Masukkan password"
//               onChange={handleChange}
//               required
//             />
//             <span
//               className="password-toggle"
//               onClick={togglePasswordVisibility}
//             >
//               <i className={`bx ${showPassword ? "bx-show" : "bx-hide"}`}></i>
//             </span>
//           </div>
//         </div>

//         <button 
//           className={`btn-login ${isLoading ? 'loading' : ''}`} 
//           type="submit"
//           disabled={isLoading}
//         >
//           {isLoading ? (
//             <>
//               <span className="spinner"></span>
//               Memproses...
//             </>
//           ) : (
//             <>
//               <i className="bx bx-log-in"></i>
//               Login
//             </>
//           )}
//         </button>
//       </form>

//       <div className="auth-footer">
//         <p>© 2025 Human Resource Management System</p>
//       </div>
//     </AuthWrapper>
//   );
// };

// export default LoginPage;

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
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const tokenlogin = localStorage.getItem("token");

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
    setIsLoading(true);
    
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, formData);
      console.log("Response Login :", response);
      const token = response.data.token;
      const id_user = response.data.data.id_user;
      const id_role = response.data.data.role;
      const id_kantor = response.data.data.id_kantor;
      const id_karyawan = response.data.data.id_karyawan;
      const nama = response.data.data.nama;
      const kantor_latitude = response.data.data.latitude;
      const kantor_longitude = response.data.data.longitude;
      const nama_kantor = response.data.data.nama_kantor;
      const nama_gudang = response.data.data.nama_gudang;
      const nama_unit = response.data.data.nama_unit;
      const id_unit = response.data.data.id_unit;
      const id_gudang = response.data.data.id_gudang;
      
      localStorage.setItem("id_role", id_role);
      localStorage.setItem("id_user", id_user);
      localStorage.setItem("id_kantor", id_kantor);
      localStorage.setItem("id_gudang", id_gudang);
      localStorage.setItem("id_unit", id_unit);
      localStorage.setItem("id_karyawan", id_karyawan);
      localStorage.setItem("nama_lengkap", nama);
      localStorage.setItem("kantor_latitude", kantor_latitude);
      localStorage.setItem("kantor_longitude", kantor_longitude);
      localStorage.setItem("nama_kantor", nama_kantor);
      localStorage.setItem("nama_gudang", nama_gudang);
      localStorage.setItem("nama_unit", nama_unit);
      localStorage.setItem("token", token);
      
      Swal.fire({
        title: "Login Berhasil!",
        text: `Selamat datang, ${nama}`,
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
        title: "Login Gagal",
        text: "Periksa kembali username dan password Anda",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
        position: "center",
        timerProgressBar: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (tokenlogin) {
      navigate(`/${localStorage.getItem("id_role")}/dashboard`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthWrapper>
      <div className="login-container">
        {/* Background dengan overlay */}
        <div className="login-background"></div>
        <div className="login-overlay"></div>

        {/* Login Card dengan Blur Effect */}
        <div className="login-card-wrapper">
          <div className="login-card">
            {/* Header */}
            <div className="login-header">
              <div className="login-logo">
                <img 
                  src="/assets/img/logos/delapanlogo.png" 
                  alt="company-logo"
                />
              </div>
              <h1 className="login-title">Selamat Datang</h1>
              <p className="login-subtitle">Human Resource Management System</p>
            </div>

            {/* Form */}
            <form className="login-form" onSubmit={handleSubmit}>
              {/* Username Input */}
              <div className="form-group">
                <label htmlFor="username" className="form-label form-label-login">
                  <i className="bx bx-user"></i>
                  <span>Username</span>
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    id="username"
                    name="username"
                    onChange={handleChange}
                    placeholder="Masukkan username Anda"
                    maxLength={20}
                    minLength={3}
                    required
                    autoFocus
                  />
                  <i className="bx bx-user-circle input-icon"></i>
                </div>
              </div>

              {/* Password Input */}
              <div className="form-group">
                <label htmlFor="password" className="form-label form-label-login">
                  <i className="bx bx-lock-alt"></i>
                  <span>Password</span>
                </label>
                <div className="input-wrapper password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    className="form-input"
                    name="password"
                    placeholder="Masukkan password Anda"
                    minLength={3}
                    maxLength={20}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={togglePasswordVisibility}
                  >
                    <i className={`bx ${showPassword ? "bx-show" : "bx-hide"}`}></i>
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                className={`btn-login ${isLoading ? 'loading' : ''}`} 
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Memproses...
                  </>
                ) : (
                  <>
                    <i className="bx bx-log-in"></i>
                    <span>Login</span>
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="login-footer">
              <p>© 2025 PT. Delapan Delapan Logistics</p>
            </div>
          </div>
        </div>
      </div>
    </AuthWrapper>
  );
};

export default LoginPage;