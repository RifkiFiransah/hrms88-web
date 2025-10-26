import { useState, useEffect } from "react";
import DetailPage from "./detailPage";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";

const optionStatusReimbusment = [
  { value: "MENUNGGU APPROVAL", label: "MENUNGGU APPROVAL" },
  { value: "DISETUJUI", label: "DISETUJUI" },
  { value: "DITOLAK", label: "DITOLAK" },
];

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan_local = localStorage.getItem("id_karyawan");
  const id_karyawan = [id_karyawan_local];
  const [data, setData] = useState([]);
  const [dataKaryawan, setDataKaryawan] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [currentView, setCurrentView] = useState("index");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedOptionStatusReimbusment, setSelectedOptionStatusReimbusment] =
    useState(null);
  const [filters, setFilters] = useState({
    tanggal: [],
    status_reimbusment: [],
    id_karyawan: [],
  });
  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });

  const fetchReimbusment = async (filters = {}) => {
    let loadingTimeout;
    let loadingShown = false;

    const { tanggal = [], status_reimbusment = [], id_karyawan } = filters;

    // Pastikan id_karyawan selalu ada
    const payload = {
      tanggal,
      status_reimbusment,
      id_karyawan,
    };

    console.log("Fetching with payload:", payload);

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

      const response = await axios.post(
        `${API_BASE_URL}/reimbusment/filters`,
        payload,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setData(response.data);
    } catch (error) {
      console.error("Error fetching Reimbusment:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data Reimbusment",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const fetchKaryawan = async () => {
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

      const response = await axios.post(
        `${API_BASE_URL}/karyawan/filters`,
        {
          id_bagian: [],
          id_departemen: [],
        },
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      // 🔑 Ubah format ke { value, label }
      const formatted = response.data.map((k) => ({
        value: k.id_karyawan,
        label: k.nama,
      }));

      setDataKaryawan(formatted);
      console.log("Data Karyawan:", formatted);
    } catch (error) {
      console.error("Error fetching data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    fetchKaryawan();
    fetchReimbusment({
      tanggal: [],
      status_reimbusment: [],
      id_karyawan: [],
    });
  }, [token]);

  useEffect(() => {
    const payload = {
      tanggal: filters.tanggal || [],
      status_reimbusment: filters.status_reimbusment || [],
      id_karyawan: filters.id_karyawan || [],
    };
    fetchReimbusment(payload);
    console.log("Filters applied:", payload);
  }, [filters]);

  const handlePageChange = (item) => {
    setDetailId(item.id_reimbusment);
    setCurrentView("detail");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    fetchReimbusment({
      tanggal: [],
      status_reimbusment: [],
      id_karyawan: [],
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
                      Reimbusment Karyawan
                    </span>
                  </div>
                </div>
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
                    <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
                      <label htmlFor="tanggal" className="form-label">
                        Tanggal
                      </label>
                      <input
                        type="date"
                        className="form-control text-uppercase"
                        id="tanggal"
                        value={tempFilters.tanggal || ""}
                        onChange={(e) =>
                          setTempFilters({
                            ...tempFilters,
                            tanggal: e.target.value ? [e.target.value] : [],
                          })
                        }
                      />
                    </div>
                    <div className="col-md-3 mb-3">
                      <label
                        htmlFor="status_reimbusment"
                        className="form-label"
                      >
                        Status
                      </label>
                      <Select
                        options={optionStatusReimbusment}
                        value={optionStatusReimbusment.filter((opt) =>
                          tempFilters.status_reimbusment?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            status_reimbusment: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Status Reimbusment"
                      />
                    </div>
                    <div className="col-md-3 mb-3">
                      <label htmlFor="id_karyawan" className="form-label">
                        Pilih Karyawan
                      </label>
                      <Select
                        options={dataKaryawan}
                        value={dataKaryawan.filter((opt) =>
                          tempFilters.id_karyawan?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            id_karyawan: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Karyawan"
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
                      <th style={{ width: "20px" }}>Tanggal</th>
                      <th style={{ width: "20px" }}>Reimbusment</th>
                      <th style={{ width: "20px" }}>Nominal</th>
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
                          {new Date(item.tanggal).toLocaleDateString("id-ID")}
                        </td>
                        <td>{item.kegiatan}</td>
                        <td>{`Rp ${Number(item.nominal || 0).toLocaleString(
                          "id-ID"
                        )}`}</td>
                        <td>{item.status_reimbusment}</td>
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
    </div>
  );
};

export default IndexPage;
