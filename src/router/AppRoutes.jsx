import { Route, Routes } from "react-router-dom";
// import { DashboardPage } from "../pages/DashboardPage";
import { MaintenancePage } from "../pages/MaintenancePage";

import LoginPage from "../pages/auth/LoginPage";

import Role1Dashboard from "../pages/1/dashboard/DashboardPage";
import Role1Profile from "../pages/1/profile/indexPage";
import Role1Absensi from "../pages/1/absensi/indexPage";
import Role1CutiIzin from "../pages/1/cutiizin/indexPage";
import Role1CutiKaryawan from "../pages/1/cutiizinkaryawan/indexPage";
import Role1Gaji from "../pages/1/gaji/indexPage";
import Role1Gudang from "../pages/1/gudang/indexPage";
import Role1Kantor from "../pages/1/kantor/indexPage";
import Role1Unit from "../pages/1/unit/indexPage";
import Role1Shift from "../pages/1/shift/indexPage";
import Role1Karyawan from "../pages/1/karyawan/indexPage";
import Role1Report from "../pages/1/reportharian/indexPage";
import Role1Jadwal from "../pages/1/jadwal/indexPage";
import Role1JadwalPribadi from "../pages/1/jadwalpribadi/indexPage";
import Role1Reimbusment from "../pages/1/reimbusment/indexPage";
import Role1Pengumuman from "../pages/1/pengumuman/indexPage";
import Role1GajiKaryawan from "../pages/1/gajikaryawan/indexPage";
import Role1AbsensiKaryawan from "../pages/1/riwayatabsensikaryawan/indexPage";
import Role1JadwalKaryawan from "../pages/1/jadwalKaryawan/indexPage";
import Role1RekapKaryawan from "../pages/1/rekapKinerjaKaryawan/indexPage";
import Role1Tentang from "../pages/1/tentang/indexPage";
import Role1Bantuan from "../pages/1/bantuan/indexPage";

import Role2Dashboard from "../pages/2/dashboard/DashboardPage";
import Role2Profile from "../pages/2/profile/indexPage";
import Role2JadwalPribadi from "../pages/2/jadwalpribadi/indexPage";
import Role2Absensi from "../pages/2/absensi/indexPage";
import Role2AbsensiKaryawan from "../pages/2/absensikaryawan/indexPage";
import Role2Cuti from "../pages/2/cutiizin/indexPage";
import Role2CutiKaryawan from "../pages/2/cutiizinkaryawan/indexPage";
import Role2Report from "../pages/2/reportharian/indexPage";
import Role2ReportKaryawan from "../pages/2/reporthariankaryawan/indexPage";
import Role2Gaji from "../pages/2/gaji/indexPage";
import Role2GajiKaryawan from "../pages/2/gajikaryawan/indexPage";
import Role2Kantor from "../pages/2/kantor/indexPage";
import Role2Departemen from "../pages/2/departemen/indexPage";
import Role2Unit from "../pages/2/unit/indexPage";
import Role2Shift from "../pages/2/shift/indexPage";
import Role2Karyawan from "../pages/2/karyawan/indexPage";
import Role2Jadwal from "../pages/2/jadwal/indexPage";
import Role2JadwalKaryawan from "../pages/2/jadwalKaryawan/indexPage";
import Role2iwayatAbsensiKaryawan from "../pages/3/riwayatabsensikaryawan/indexPage";
import Role2Tentang from "../pages/2/tentang/indexPage";
import Role2Bantuan from "../pages/2/bantuan/indexPage";
import Role2RekapKaryawan from "../pages/2/rekapKinerjaKaryawan/indexPage";
import Role2Gudang from "../pages/2/gudang/indexPage";

import Role2Reimbusment from "../pages/2/reimbusment/indexPage";
import Role2ReimbusmentKaryawan from "../pages/2/reimbusmentkaryawan/indexPage";
import Role2Pengumuman from "../pages/2/pengumuman/indexPage";

import Role3Dashboard from "../pages/3/dashboard/DashboardPage";
import Role3Profile from "../pages/3/profile/indexPage";
import Role3JadwalPribadi from "../pages/3/jadwalpribadi/indexPage";
import Role3Absensi from "../pages/3/absensi/indexPage";
import Role3AbsensiKaryawan from "../pages/3/absensikaryawan/indexPage";
import Role3Cuti from "../pages/3/cutiizin/indexPage";
import Role3CutiKaryawan from "../pages/3/cutiizinkaryawan/indexPage";
import Role3Report from "../pages/3/reportharian/indexPage";
import Role3ReportKaryawan from "../pages/3/reporthariankaryawan/indexPage";
import Role3RekapKaryawan from "../pages/3/rekapKinerjaKaryawan/indexPage";
import Role3Gaji from "../pages/3/gaji/indexPage";
import Role3GajiKaryawan from "../pages/3/gajiKaryawan/indexPage";
import Role3Karyawan from "../pages/3/karyawan/indexPage";
import Role3Jadwal from "../pages/3/jadwal/indexPage";
import Role3JadwalKaryawan from "../pages/3/jadwalKaryawan/indexPage";
import Role3RiwayatAbsensiKaryawan from "../pages/3/riwayatabsensikaryawan/indexPage";
import Role3Shift from "../pages/3/shift/indexPage";
import Role3Bantuan from "../pages/3/bantuan/indexPage";
import Role3Tentang from "../pages/3/tentang/indexPage";

import Role3Reimbusment from "../pages/3/reimbusment/indexPage";
import Role3ReimbusmentKaryawan from "../pages/3/reimbusmentkaryawan/indexPage";
import Role3Pengumuman from "../pages/3/pengumuman/indexPage";

import Role4Dashboard from "../pages/4/dashboard/DashboardPage";
import Role4Profile from "../pages/4/profile/indexPage";
import Role4JadwalPribadi from "../pages/4/jadwalpribadi/indexPage";
import Role4Absensi from "../pages/4/absensi/indexPage";
import Role4Cuti from "../pages/4/cutiizin/indexPage";
import Role4Report from "../pages/4/reportharian/indexPage";
import Role4Gaji from "../pages/4/gaji/indexPage";
import Role4Tentang from "../pages/4/tentang/indexPage";
import Role4Bantuan from "../pages/4/bantuan/indexPage";
// import Role4Reimbusment from "../pages/4/reimbusment/indexPage";
// import Role4Pengumuman from "../pages/4/pengumuman/indexPage";

import Role5Dashboard from "../pages/5/dashboard/DashboardPage";
import Role5AbsensiKaryawan from "../pages/5/absensikaryawan/indexPage";
import Role5CutiKaryawan from "../pages/5/cutiizinkaryawan/indexPage";
import Role5ReportKaryawan from "../pages/5/reporthariankaryawan/indexPage";
import Role5Gaji from "../pages/5/gaji/indexPage";
import Role5Karyawan from "../pages/5/karyawan/indexPage";
import Role5Reimbusment from "../pages/5/reimbusment/indexPage";
import Role5Pengumuman from "../pages/5/pengumuman/indexPage";

const AppRoutes = () => {
  const id_role = localStorage.getItem("id_role");
  
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      {id_role == "1"  && (
        <>
          <Route path="/1/dashboard" element={<Role1Dashboard />} />
          <Route path="/1/absensi" element={<Role1Absensi />} />
          <Route path="/1/profile" element={<Role1Profile />} />
          <Route path="/1/cuti-izin" element={<Role1CutiIzin />} />
          <Route path="/1/gaji" element={<Role1Gaji />} />
          <Route path="/1/cuti-izin-karyawan" element={<Role1CutiKaryawan />} />
          <Route path="/1/gudang" element={<Role1Gudang />} />
          <Route path="/1/kantor" element={<Role1Kantor />} />
          <Route path="/1/unit" element={<Role1Unit />} />
          <Route path="/1/shift" element={<Role1Shift />} />
          <Route path="/1/karyawan" element={<Role1Karyawan />} />
          <Route path="/1/report" element={<Role1Report />} />
          <Route path="/1/data-jadwal" element={<Role1Jadwal />} />
          <Route path="/1/jadwal" element={<Role1JadwalPribadi />} />
          <Route path="/1/reimbusment" element={<Role1Reimbusment />} />
          <Route path="/1/pengumuman" element={<Role1Pengumuman />} />
          <Route path="/1/gaji-karyawan" element={<Role1GajiKaryawan />} />
          <Route
            path="/1/absensi-karyawan"
            element={<Role1AbsensiKaryawan />}
          />
          <Route path="/1/jadwal-karyawan" element={<Role1JadwalKaryawan />} />
          <Route path="/1/report-karyawan" element={<Role1RekapKaryawan />} />
          <Route path="/1/tentang" element={<Role1Tentang />} />
          <Route path="/1/bantuan" element={<Role1Bantuan />} />
        </>
      )}
      {id_role == "2"  && (
        <>
          <Route path="/2/dashboard" element={<Role2Dashboard />} />
          <Route path="/2/profile" element={<Role2Profile />} />
          <Route path="/2/jadwal" element={<Role2JadwalPribadi />} />
          <Route path="/2/absensi" element={<Role2Absensi />} />
          <Route
            path="/2/absensi-karyawan"
            element={<Role2AbsensiKaryawan />}
          />
          <Route path="/2/cuti-izin" element={<Role2Cuti />} />
          <Route path="/2/cuti-izin-karyawan" element={<Role2CutiKaryawan />} />
          <Route path="/2/report" element={<Role2Report />} />
          <Route path="/2/report-karyawan" element={<Role2ReportKaryawan />} />
          <Route path="/2/gaji" element={<Role2Gaji />} />
          <Route path="/2/gaji-karyawan" element={<Role2GajiKaryawan />} />
          <Route path="/2/kantor" element={<Role2Kantor />} />
          <Route path="/2/departemen" element={<Role2Departemen />} />
          <Route path="/2/unit" element={<Role2Unit />} />
          <Route path="/2/shift" element={<Role2Shift />} />
          <Route path="/2/karyawan" element={<Role2Karyawan />} />
          <Route path="/2/data-jadwal" element={<Role2Jadwal />} />
          <Route path="/2/jadwal-karyawan" element={<Role2JadwalKaryawan />} />
          <Route path="/2/riwayat-absensi-karyawan" element={<Role2iwayatAbsensiKaryawan />} />
          <Route path="/2/tentang" element={<Role2Tentang />} />
          <Route path="/2/bantuan" element={<Role2Bantuan />} />
          <Route path="/2/rekap-report-karyawan" element={<Role2RekapKaryawan />} />
          <Route path="/2/gudang" element={<Role2Gudang />} />

          <Route path="/2/reimbusment" element={<Role2Reimbusment />} />
          <Route
            path="/2/reimbusment-karyawan"
            element={<Role2ReimbusmentKaryawan />}
          />
          <Route path="/2/pengumuman" element={<Role2Pengumuman />} />
        </>
      )}
      {id_role == "3" && (
        <>
          <Route path="/3/dashboard" element={<Role3Dashboard />} />
          <Route path="/3/profile" element={<Role3Profile />} />
          <Route path="/3/jadwal" element={<Role3JadwalPribadi />} />
          <Route path="/3/absensi" element={<Role3Absensi />} />
          <Route
            path="/3/absensi-karyawan"
            element={<Role3AbsensiKaryawan />}
          />
          <Route path="/3/cuti-izin" element={<Role3Cuti />} />
          <Route path="/3/cuti-izin-karyawan" element={<Role3CutiKaryawan />} />
          <Route path="/3/report" element={<Role3Report />} />
          <Route path="/3/report-karyawan" element={<Role3ReportKaryawan />} />
          <Route path="/3/rekap-report-karyawan" element={<Role3RekapKaryawan />} />
          <Route path="/3/gaji" element={<Role3Gaji />} />
          <Route path="/3/gaji-karyawan" element={<Role3GajiKaryawan />} />
          <Route path="/3/karyawan" element={<Role3Karyawan />} />
          <Route path="/3/data-jadwal" element={<Role3Jadwal />} />
          <Route path="/3/jadwal-karyawan" element={<Role3JadwalKaryawan />} />
          <Route path="/3/riwayat-absensi-karyawan" element={<Role3RiwayatAbsensiKaryawan />} />
          <Route path="/3/data-shift" element={<Role3Shift />} />
          <Route path="/3/tentang" element={<Role3Tentang />} />
          <Route path="/3/bantuan" element={<Role3Bantuan />} />

          <Route path="/3/reimbusment" element={<Role3Reimbusment />} />
          <Route
            path="/3/reimbusment-karyawan"
            element={<Role3ReimbusmentKaryawan />}
          />
          <Route path="/3/pengumuman" element={<Role3Pengumuman />} />
        </>
      )}
      {id_role == "4" && (
        <>
          <Route path="/4/dashboard" element={<Role4Dashboard />} />
          <Route path="/4/profile" element={<Role4Profile />} />
          <Route path="/4/jadwal" element={<Role4JadwalPribadi />} />
          <Route path="/4/absensi" element={<Role4Absensi />} />
          <Route path="/4/cuti-izin" element={<Role4Cuti />} />
          <Route path="/4/report" element={<Role4Report />} />
          <Route path="/4/gaji" element={<Role4Gaji />} />
          <Route path="/4/tentang" element={<Role4Tentang />} />
          <Route path="/4/bantuan" element={<Role4Bantuan />} />

          {/* <Route path="/4/reimbusment" element={<Role4Reimbusment />} />
          <Route path="/4/pengumuman" element={<Role4Pengumuman />} /> */}
        </>
      )}
      {id_role == "5" && (
        <>
          <Route path="/5/dashboard" element={<Role5Dashboard />} />
          <Route
            path="/5/absensi-karyawan"
            element={<Role5AbsensiKaryawan />}
          />
          <Route path="/5/cuti-izin-karyawan" element={<Role5CutiKaryawan />} />
          <Route path="/5/report-karyawan" element={<Role5ReportKaryawan />} />
          <Route path="/5/gaji" element={<Role5Gaji />} />
          <Route path="/5/karyawan" element={<Role5Karyawan />} />
          <Route path="/5/reimbusment" element={<Role5Reimbusment />} />
          <Route path="/5/pengumuman" element={<Role5Pengumuman />} />
        </>
      )}

      <Route path="*" element={<MaintenancePage id_role={id_role} />} />
    </Routes>
  );
};
export default AppRoutes;
