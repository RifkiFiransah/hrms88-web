import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const RedirectComponent = () => {
    const id_role = localStorage.getItem("id_role");
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Cek 1: Jika user TIDAK login dan BUKAN di halaman login, alihkan ke /login
        if (!id_role && location.pathname !== '/login' && location.pathname !== '/') {
            // Gunakan replace: true agar halaman login tidak bisa di-back
            navigate('/login', { replace: true });
            return; 
        }

        // Cek 2: Jika user SUDAH login tapi berada di halaman '/' atau '/login', alihkan ke dashboard role-nya.
        // Inilah yang mengatasi masalah pengalihan otomatis.
        if (id_role && (location.pathname === '/' || location.pathname === '/login')) {
            navigate(`/${id_role}/dashboard`, { replace: true });
            return;
        }

        // Cek 3 (Opsional): Mencegah role yang salah mengakses rute lain (misalnya Role 2 mencoba mengakses /1/dashboard)
        const pathSegments = location.pathname.split('/');
        const pathRole = pathSegments[1]; // Mengambil angka role dari URL

        if (id_role && pathRole && pathRole !== id_role) {
             // Jika URL tidak sesuai dengan ID role yang login, alihkan ke dashboard role yang benar
             navigate(`/${id_role}/dashboard`, { replace: true });
        }
        
    }, [id_role, navigate, location.pathname]);

    // Komponen ini tidak me-render apa pun, fungsinya hanya untuk redirect.
    return null; 
};

export default RedirectComponent;