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
      navigate(`/${localStorage.getItem("role")}/dashboard`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthWrapper>
      {/* Logo Watermark Background */}
      <div className="auth-watermark">
        <img src="/assets/img/logos/delapanlogo.png" alt="watermark" />
      </div>

      <div className="auth-header">
        <div className="auth-logo-main">
          <img src="/assets/img/logos/delapanlogo.png" alt="company-logo" />
        </div>
        <h4 className="auth-title">Selamat Datang!</h4>
        <p className="auth-subtitle">Silakan login ke akun Anda</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username" className="form-label">
            <i className="bx bx-user"></i> Username
          </label>
          <input
            type="text"
            className="form-input"
            id="username"
            name="username"
            onChange={handleChange}
            placeholder="Masukkan username"
            required
            autoFocus
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">
            <i className="bx bx-lock-alt"></i> Password
          </label>
          <div className="password-input-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="form-input"
              name="password"
              placeholder="Masukkan password"
              onChange={handleChange}
              required
            />
            <span
              className="password-toggle"
              onClick={togglePasswordVisibility}
            >
              <i className={`bx ${showPassword ? "bx-show" : "bx-hide"}`}></i>
            </span>
          </div>
        </div>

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
              Login
            </>
          )}
        </button>
      </form>

      <div className="auth-footer">
        <p>© 2025 Human Resource Management System</p>
      </div>
    </AuthWrapper>
  );
};

export default LoginPage;

// // src/pages/auth/LoginPage.jsx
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
//   const navigate = useNavigate();
//   const tokenlogin = localStorage.getItem("token");
//   // const id_role = localStorage.getItem("role");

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
//         title: "Login",
//         text: `Login Berhasil, selamat datang ${nama}`,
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
//         title: "Login",
//         text: `Login gagal, periksa kembali username dan password`,
//         icon: "error",
//         showConfirmButton: false,
//         timer: 2000,
//         position: "center",
//         timerProgressBar: true,
//       });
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
//       <form className="mb-3" onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <label htmlFor="username" className="form-label">
//             Username
//           </label>
//           <input
//             type="text"
//             className="form-control"
//             id="username"
//             name="username"
//             onChange={handleChange}
//             placeholder="USERNAME"
//             autoFocus
//           />
//         </div>

//         <div className="mb-3 form-password-toggle">
//           <div className="d-flex justify-content-between">
//             <label className="form-label" htmlFor="password">
//               Password
//             </label>
//           </div>
//           <div className="input-group input-group-merge">
//             <input
//               type={showPassword ? "text" : "password"}
//               id="password"
//               className="form-control"
//               name="password"
//               placeholder="············"
//               aria-describedby="password"
//               onChange={handleChange}
//             />
//             <span
//               className="input-group-text cursor-pointer"
//               onClick={togglePasswordVisibility}
//               style={{ userSelect: "none" }}
//             >
//               <i
//                 className={`icon-base bx ${
//                   showPassword ? "bx-show" : "bx-hide"
//                 }`}
//               ></i>
//             </span>
//           </div>
//         </div>

//         <div className="mt-5">
//           <button className="btn btn-primary d-grid w-100" type="submit">
//             Login
//           </button>
//         </div>
//       </form>
//     </AuthWrapper>
//   );
// };

// export default LoginPage;
