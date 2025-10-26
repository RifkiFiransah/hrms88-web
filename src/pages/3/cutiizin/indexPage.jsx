import { useState, useEffect } from "react";
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";

const optionJenisCutiIzin = [
  { value: "CUTI", label: "CUTI" },
  { value: "IZIN", label: "IZIN" },
];

const optionStatusCutiIzin = [
  { value: "MENUNGGU APPROVAL", label: "MENUNGGU APPROVAL" },
  { value: "DISETUJUI", label: "DISETUJUI" },
  { value: "DITOLAK", label: "DITOLAK" },
];

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedOptionJenisCutiIzin, setSelectedOptionJenisCutiIzin] =
    useState(null);
  const [selectedOptionStatusCutiIzin, setSelectedOptionStatusCutiIzin] =
    useState(null);
  const id_karyawan_local = localStorage.getItem("id_karyawan") || "";

  const [filters, setFilters] = useState({
    jenis: [],
    status: [],
    id_karyawan: id_karyawan_local ? [id_karyawan_local] : [],
  });

  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });

  const [data, setData] = useState([]);
  const [currentView, setCurrentView] = useState("index");
  const [detailId, setDetailId] = useState(null);

  const fetchCutiIzin = async ({
    jenis = [],
    status = [],
    id_karyawan = [],
  } = {}) => {
    let loadingTimeout;
    let loadingShown = false;

    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang memproses data",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });
      }, 1000);

      const payload = {
        jenis,
        status,
        id_karyawan,
      };

      const response = await axios.post(
        `${API_BASE_URL}/cuti-izin/filters`,
        payload,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setData(response.data);
    } catch (error) {
      console.error("Error fetching cuti/izin:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data cuti/izin",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // Fetch data pertama kali saat token atau id_karyawan_local berubah
  useEffect(() => {
    if (token && id_karyawan_local) {
      fetchCutiIzin({
        jenis: [],
        status: [],
        id_karyawan: [id_karyawan_local],
      });
    }
  }, [token, id_karyawan_local]);

  // Fetch data kalau filters berubah
  useEffect(() => {
    if (token) {
      fetchCutiIzin(filters);
    }
  }, [filters, token]);

  const handleAddClick = () => setCurrentView("add");

  const handlePageChange = (item) => {
    setDetailId(item.id_cuti_izin);
    setCurrentView("detail");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    fetchCutiIzin({
      jenis: [],
      status: [],
      id_karyawan: id_karyawan_local ? [id_karyawan_local] : [],
    });
    setFilters({
      jenis: [],
      status: [],
      id_karyawan: id_karyawan_local ? [id_karyawan_local] : [],
    });
    setTempFilters({
      jenis: [],
      status: [],
      id_karyawan: id_karyawan_local ? [id_karyawan_local] : [],
    });
  };

  const handleApplyFilter = () => {
    setFilters(tempFilters);
  };

  return (
    <div>
      {currentView === "index" && (
        <>
          <div className="row">
            <div className="col-lg-12">
              <div className="mb-3">
                <div className="divider text-start fw-bold">
                  <div className="divider-text">
                    <span className="menu-header-text fs-6">
                      Data Cuti/Izin
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12 mb-3">
              <div className="">
                Klik{" "}
                <button
                  className="fw-bold btn btn-link p-0"
                  onClick={() => handleAddClick()}
                >
                  disini
                </button>{" "}
                untuk mengajukan Cuti/Izin.
              </div>
            </div>
            <div className="col-md-3 col-sm-12 mb-3">
              <label htmlFor="" className="form-label">
                FILTER
              </label>
              <button
                className="btn btn-primary w-100"
                onClick={() => setShowFilters((prev) => !prev)}
              >
                {showFilters ? "SEMBUNYIKAN FILTER" : "TAMPILKAN FILTER"}
              </button>
            </div>
            {showFilters && (
              <>
                <div className="col-lg-12 mb-3">
                  <div className="row">
                    <div className="col-md-3 mb-3">
                      <label htmlFor="jenis" className="form-label">
                        Jenis Cuti/Izin
                      </label>
                      <Select
                        options={optionJenisCutiIzin}
                        value={optionJenisCutiIzin.filter((opt) =>
                          tempFilters.jenis?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            jenis: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Jenis Cuti/Izin"
                      />
                    </div>
                    <div className="col-md-3 mb-3">
                      <label htmlFor="status" className="form-label">
                        Status Cuti/Izin
                      </label>
                      <Select
                        options={optionStatusCutiIzin}
                        value={optionStatusCutiIzin.filter((opt) =>
                          tempFilters.status?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            status: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Status Cuti/Izin"
                      />
                    </div>
                    <div className="col-md-3 col-sm-12 mb-3">
                      <label htmlFor="" className="form-label">
                        Proses
                      </label>
                      <button
                        className="btn btn-primary w-100"
                        onClick={handleApplyFilter}
                      >
                        TAMPILKAN DATA
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
            <div className="col-lg-12">
              <div className="table-responsive text-nowrap">
                <table className="table">
                  <thead>
                    <tr
                      onClick={() => handlePageChange()}
                      style={{ cursor: "pointer" }}
                    >
                      <th style={{ width: "5px" }}>No</th>
                      <th style={{ width: "20px" }}>Tanggal Mulai</th>
                      <th style={{ width: "20px" }}>Tanggal Selesai</th>
                      <th style={{ width: "20px" }}>Jenis</th>
                      <th style={{ width: "20px" }}>Status</th>
                      <th>Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="table-border-bottom-0">
                    {data.map((item, index) => (
                      <tr
                        key={item.id_cuti_izin || index}
                        onClick={() => handlePageChange(item)}
                        style={{ cursor: "pointer" }}
                      >
                        <td>
                          <span>{index + 1}</span>
                        </td>
                        <td>
                          {new Date(item.tanggal_mulai).toLocaleDateString(
                            "id-ID"
                          )}
                        </td>
                        <td>
                          {new Date(item.tanggal_selesai).toLocaleDateString(
                            "id-ID"
                          )}
                        </td>
                        <td>{item.jenis}</td>
                        <td>{item.status}</td>
                        <td>{item.alasan}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
      {currentView === "detail" && (
        <DetailPage
          detailId={detailId}
          handlePageChange={handlePageChange}
          handleBackClick={handleBackClick}
        />
      )}
      {currentView === "add" && (
        <AddPage
          handlePageChange={handlePageChange}
          handleBackClick={handleBackClick}
        />
      )}
    </div>
  );
};

export default IndexPage;
