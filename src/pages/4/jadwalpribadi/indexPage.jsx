import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState("all");

  // Generate minggu options untuk bulan ini
  const getWeeksInMonth = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    // eslint-disable-next-line no-unused-vars
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const weeks = [];
    let currentWeekStart = 1;
    let weekNumber = 1;

    while (currentWeekStart <= lastDay.getDate()) {
      const weekEnd = Math.min(currentWeekStart + 6, lastDay.getDate());
      weeks.push({
        value: `${currentWeekStart}-${weekEnd}`,
        label: `Minggu ${weekNumber} (${currentWeekStart}-${weekEnd})`,
        start: currentWeekStart,
        end: weekEnd,
      });
      currentWeekStart += 7;
      weekNumber++;
    }

    return weeks;
  };

  const weeks = getWeeksInMonth();

  // Fungsi untuk menghilangkan duplikat tanggal
  const removeDuplicateDates = (dataArray) => {
    const uniqueDates = new Map();
    
    dataArray.forEach((item) => {
      const dateKey = `${item.tanggal}-${item.bulan}-${item.tahun}`;
      
      // Jika tanggal belum ada di Map, atau yang ada adalah jadwal pulang
      // maka simpan/replace dengan data ini
      if (!uniqueDates.has(dateKey)) {
        uniqueDates.set(dateKey, item);
      } else {
        // Jika sudah ada, prioritaskan yang bukan jadwal pulang
        // Asumsi: jadwal pulang biasanya punya jam_pulang tapi tidak punya jam_masuk yang berbeda
        // eslint-disable-next-line no-unused-vars
        const existing = uniqueDates.get(dateKey);
        
        // Prioritaskan yang punya jam_masuk (jadwal masuk)
        if (item.jam_masuk && item.jam_masuk !== '00:00:00') {
          uniqueDates.set(dateKey, item);
        }
      }
    });

    return Array.from(uniqueDates.values());
  };

  const fetchDetailJadwal = async (id_karyawan) => {
    const now = new Date();
    const bulan = String(now.getMonth() + 1).padStart(2, "0");
    const tahun = now.getFullYear();
    if (!id_karyawan || !bulan || !tahun) return;

    try {
      Swal.fire({
        title: "Mohon tunggu...",
        text: "Sedang memproses data",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      const response = await axios.post(
        `${API_BASE_URL}/jadwal-shift/detail`,
        { id_karyawan, bulan, tahun },
        { headers: { Authorization: token } }
      );

      Swal.close();

      if (response.data.status === "success") {
        // Hilangkan duplikat sebelum set state
        const uniqueData = removeDuplicateDates(response.data.data);
        setData(uniqueData);
        setFilteredData(uniqueData);
      } else {
        Swal.fire({
          title: "Informasi",
          text: "Jadwal anda untuk bulan ini belum diupload",
          icon: "info",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      Swal.close();
      console.error("Error fetching detail jadwal:", error);
      Swal.fire({
        title: "Informasi",
        text: "Jadwal anda untuk bulan ini belum diupload",
        icon: "info",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    if (token) {
      fetchDetailJadwal(id_karyawan);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Filter data berdasarkan minggu
  useEffect(() => {
    if (selectedWeek === "all") {
      setFilteredData(data);
    } else {
      const [start, end] = selectedWeek.split("-").map(Number);
      const filtered = data.filter((item) => {
        const tanggal = parseInt(item.tanggal);
        return tanggal >= start && tanggal <= end;
      });
      setFilteredData(filtered);
    }
  }, [selectedWeek, data]);

  // Kolom DataTable
  const columns = [
    {
      name: "No",
      selector: (row, index) => index + 1,
      sortable: false,
      width: "60px",
      center: true,
    },
    {
      name: "Tanggal",
      selector: (row) => {
        const tanggal = String(row.tanggal).padStart(2, "0");
        const bulan = String(row.bulan).padStart(2, "0");
        return `${tanggal}/${bulan}/${row.tahun}`;
      },
      sortable: true,
      center: true,
    },
    {
      name: "Hari",
      selector: (row) => {
        const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const date = new Date(row.tahun, row.bulan - 1, row.tanggal);
        return days[date.getDay()];
      },
      sortable: true,
    },
    {
      name: "Karyawan",
      selector: (row) => row.nama,
      sortable: true,
      wrap: true,
    },
    {
      name: "Shift",
      selector: (row) => row.nama_shift,
      sortable: true,
    },
    {
      name: "Jam Kerja",
      selector: (row) => `${row.jam_masuk} - ${row.jam_pulang}`,
      sortable: true,
      center: true,
    },
  ];

  // Custom styles untuk DataTable
  const customStyles = {
    headRow: {
      style: {
        backgroundColor: "#696cff",
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: "14px",
        borderRadius: "8px 8px 0 0",
      },
    },
    rows: {
      style: {
        fontSize: "13px",
        "&:hover": {
          backgroundColor: "#f5f5f9",
          cursor: "pointer",
        },
      },
      stripedStyle: {
        backgroundColor: "#fafafa",
      },
    },
  };

  // Pagination options
  const paginationComponentOptions = {
    rowsPerPageText: "Baris per halaman",
    rangeSeparatorText: "dari",
    selectAllRowsItem: true,
    selectAllRowsItemText: "Semua",
  };

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="mb-3">
          <div className="divider text-start fw-bold">
            <div className="divider-text">
              <span className="menu-header-text fs-6">
                Detail Data Jadwal Bulanan Karyawan
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Mingguan */}
      <div className="col-lg-12 mb-3">
        <div className="card">
          <div className="card-body">
            <div className="row align-items-center">
              <div className="col-lg-3 col-md-4 col-sm-12 mb-2 mb-md-0">
                <label htmlFor="filterWeek" className="form-label mb-0">
                  <i className="bx bx-filter me-2"></i>
                  Filter Minggu
                </label>
              </div>
              <div className="col-lg-9 col-md-8 col-sm-12">
                <div className="btn-group w-100 flex-wrap" role="group">
                  <button
                    type="button"
                    className={`btn ${
                      selectedWeek === "all"
                        ? "btn-primary"
                        : "btn-outline-primary"
                    }`}
                    onClick={() => setSelectedWeek("all")}
                  >
                    <i className="bx bx-calendar me-1"></i>
                    Semua
                  </button>
                  {weeks.map((week, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`btn ${
                        selectedWeek === week.value
                          ? "btn-primary"
                          : "btn-outline-primary"
                      }`}
                      onClick={() => setSelectedWeek(week.value)}
                    >
                      Minggu {index + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Filter */}
      {selectedWeek !== "all" && (
        <div className="col-lg-12 mb-3">
          <div className="alert alert-info d-flex align-items-center" role="alert">
            <i className="bx bx-info-circle fs-4 me-2"></i>
            <div>
              Menampilkan jadwal untuk{" "}
              <strong>
                {weeks.find((w) => w.value === selectedWeek)?.label}
              </strong>{" "}
              ({filteredData.length} jadwal)
            </div>
          </div>
        </div>
      )}

      {/* Summary Info */}
      <div className="col-lg-12 mb-3">
        <div className="alert alert-primary d-flex align-items-center" role="alert">
          <i className="bx bx-calendar-check fs-4 me-2"></i>
          <div>
            Total jadwal bulan ini: <strong>{data.length} hari kerja</strong>
          </div>
        </div>
      </div>

      {/* DataTable */}
      <div className="col-lg-12">
        <div className="card">
          <div className="card-body">
            <DataTable
              columns={columns}
              data={filteredData}
              pagination
              paginationComponentOptions={paginationComponentOptions}
              customStyles={customStyles}
              highlightOnHover
              pointerOnHover
              responsive
              striped
              noDataComponent={
                <div className="text-center py-5">
                  <i className="bx bx-calendar-x fs-1 text-muted"></i>
                  <p className="mt-3 text-muted">
                    Tidak ada jadwal untuk periode yang dipilih
                  </p>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndexPage;