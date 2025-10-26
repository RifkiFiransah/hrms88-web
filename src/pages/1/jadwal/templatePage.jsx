import { useState, useEffect } from "react";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";
import PropTypes from "prop-types";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

const optionTahun = [
  { value: "2025", label: "2025" },
  { value: "2026", label: "2026" },
  { value: "2027", label: "2027" },
  { value: "2028", label: "2028" },
  { value: "2029", label: "2029" },
  { value: "2030", label: "2030" },
];

const optionsBulan = [
  { value: "JANUARI", label: "JANUARI" },
  { value: "FEBRUARI", label: "FEBRUARI" },
  { value: "MARET", label: "MARET" },
  { value: "APRIL", label: "APRIL" },
  { value: "MEI", label: "MEI" },
  { value: "JUNI", label: "JUNI" },
  { value: "JULI", label: "JULI" },
  { value: "AGUSTUS", label: "AGUSTUS" },
  { value: "SEPTEMBER", label: "SEPTEMBER" },
  { value: "OKTOBER", label: "OKTOBER" },
  { value: "NOVEMBER", label: "NOVEMBER" },
  { value: "DESEMBER", label: "DESEMBER" },
];

const TemplatePage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_user = localStorage.getItem("id_user");
  const [data, setData] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [currentView, setCurrentView] = useState("index");
  const [optionsDepartemen, setOptionsDepartemen] = useState([]);
  const [selectedOptionDepartemen, setSelectedOptionDepartemen] =
    useState(null);
  const [optionsUnit, setOptionsUnit] = useState([]);
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    id_departemen: null,
    id_bagian: null,
  });
  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });
  const [selectedItems, setSelectedItems] = useState([]);
  const [optionShift, setOptionShift] = useState([]);
  const currentYear = new Date().getFullYear().toString();
  const currentMonth = new Date()
    .toLocaleString("id-ID", { month: "long" })
    .toUpperCase();
  const [selectedTahun, setSelectedTahun] = useState(currentYear);
  const [selectedBulan, setSelectedBulan] = useState(currentMonth);

  const fetchshift = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/shift`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setOptionShift(response.data);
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

  const fetchDepartemen = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/departemen`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.map((data) => ({
        value: data.id_departemen,
        label: data.nama_departemen,
      }));
      setOptionsDepartemen(options);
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

  const fetchBagian = async (id_departemenList) => {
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
        `${API_BASE_URL}/bagian/by-departemen`,
        { id_departemen: id_departemenList }, // dikirim sebagai array di body
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      const options = response.data.map((data) => ({
        value: data.id_bagian,
        label: data.nama_bagian,
      }));
      setOptionsUnit(options);
    } catch (error) {
      console.error("Error fetching bagian:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data unit/bagian",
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
          id_bagian: tempFilters.id_bagian || [],
          id_departemen: tempFilters.id_departemen || [],
        },
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setData(response.data);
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
    fetchDepartemen();
    fetchKaryawan();
    fetchshift();
  }, [token]);

  useEffect(() => {
    if (tempFilters.id_departemen?.length > 0) {
      fetchBagian(tempFilters.id_departemen);
    } else {
      setOptionsUnit([]);
    }
  }, [tempFilters.id_departemen]);

  const handleApplyFilter = () => {
    setFilters(tempFilters);
    setSelectedItems([]);
  };

  useEffect(() => {
    fetchKaryawan();
  }, [filters]);

  const handleCheckboxChange = (item) => {
    setSelectedItems((prevSelected) => {
      const exists = prevSelected.some(
        (selected) => selected.id_karyawan === item.id_karyawan
      );

      if (exists) {
        // Uncheck: hapus dari array
        return prevSelected.filter(
          (selected) => selected.id_karyawan !== item.id_karyawan
        );
      } else {
        // Check: tambahkan ke array
        return [...prevSelected, item];
      }
    });
  };

  const handleDownload = async () => {
    if (
      !selectedBulan ||
      !selectedTahun ||
      !selectedItems ||
      selectedItems.length === 0
    ) {
      Swal.fire({
        title: "Peringatan",
        text: "Bulan, Tahun dan Data Karyawan tidak boleh kosong",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Jadwal Shift");

    const namaBulan = "Agustus";
    const namaTahun = "2025";

    // 1. Merge A1:AK1 dan atur judul
    worksheet.mergeCells("A1:AK1");
    const titleCell = worksheet.getCell("A1");
    titleCell.value = `TEMPLATE PEMBUATAN SHIFT ${selectedBulan.toUpperCase()} ${selectedTahun}`;
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    titleCell.font = { bold: true, size: 14 };

    // 2. Baris ke-2 dikosongkan (kosong saja)

    // 3. Header di baris ke-3
    const headers = [
      "ID",
      "NAMA LENGKAP",
      "DEPARTEMEN",
      "BAGIAN",
      "STATUS KARYAWAN",
      "KANTOR",
    ];
    for (let i = 1; i <= 31; i++) {
      headers.push(i); // angka, bukan string
    }
    worksheet.getRow(3).values = headers;

    // 4. Format kolom G–AK (7–37)
    for (let col = 7; col <= 37; col++) {
      const column = worksheet.getColumn(col);
      column.numFmt = "0";
      column.alignment = { horizontal: "center", vertical: "middle" };
    }

    // 5. Set lebar kolom
    worksheet.columns = [
      { key: "id_karyawan", width: 5 },
      { key: "nama", width: 35 },
      { key: "departemen", width: 25 },
      { key: "bagian", width: 25 },
      { key: "status", width: 25 },
      { key: "kantor", width: 25 },
      ...Array(31).fill({ width: 10 }),
    ];

    // 6. Tambahkan data dari baris ke-4
    let currentRow = 4;
    selectedItems.forEach((item) => {
      const rowValues = [
        item.id_karyawan,
        item.nama,
        item.nama_departemen,
        item.nama_bagian,
        `${item.keterangan_status_karyawan} (${item.kode_status_karyawan})`,
        item.nama_kantor,
        ...Array(31).fill(""),
      ];

      const row = worksheet.getRow(currentRow);
      row.values = rowValues;

      row.getCell(1).alignment = { horizontal: "center" };
      for (let col = 7; col <= 37; col++) {
        row.getCell(col).alignment = {
          horizontal: "center",
          vertical: "middle",
        };
      }

      currentRow++;
    });

    // 6.b Tambahkan dropdown shift di kolom G–AK, baris 4 ke bawah
    const totalRows = currentRow - 1;
    const dropdownList = optionShift.map((opt) => opt.nama_shift).join(",");
    for (let rowIndex = 4; rowIndex < currentRow; rowIndex++) {
      for (let col = 7; col <= 37; col++) {
        worksheet.getCell(rowIndex, col).dataValidation = {
          type: "list",
          allowBlank: true,
          formulae: [`"${dropdownList}"`],
          showDropDown: true,
        };
      }
    }

    // 🔒 Kunci kolom A–F (1–6) di semua baris
    for (let rowIndex = 1; rowIndex <= worksheet.rowCount; rowIndex++) {
      const row = worksheet.getRow(rowIndex);
      for (let col = 1; col <= 6; col++) {
        row.getCell(col).protection = { locked: true };
      }
    }

    // 🔒 Kunci semua sel di baris 1–3
    for (let rowIndex = 1; rowIndex <= 3; rowIndex++) {
      const row = worksheet.getRow(rowIndex);
      row.eachCell({ includeEmpty: true }, (cell) => {
        cell.protection = { locked: true };
      });
    }

    // 🔓 Unlock kolom G–AK (7–37) dari baris 4 ke bawah
    for (let rowIndex = 4; rowIndex < currentRow; rowIndex++) {
      for (let col = 7; col <= 37; col++) {
        worksheet.getRow(rowIndex).getCell(col).protection = { locked: false };
      }
    }

    // 🛡️ Proteksi worksheet
    await worksheet.protect("", {
      selectLockedCells: true,
      selectUnlockedCells: true,
    });

    // 7. Export ke file Excel
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(blob, `TEMPLATE_SHIFT_${selectedBulan}_${selectedTahun}.xlsx`);
  };

  return (
    <div>
      <div className="row">
        <div className="col-lg-12">
          <div className="mb-3">
            <div className="divider text-start fw-bold">
              <div className="divider-text">
                <span className="menu-header-text fs-6">
                  Data Jadwal Bulanan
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
              onClick={() => handleBackClick()}
            >
              disini
            </button>{" "}
            untuk kembali ke menu Jadwal Bulanan.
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
                  <label htmlFor="id_departemen" className="form-label">
                    Pilih Departemen
                  </label>
                  <Select
                    options={optionsDepartemen}
                    value={optionsDepartemen.filter((opt) =>
                      tempFilters.id_departemen?.includes(opt.value)
                    )}
                    onChange={(selectedOptions) =>
                      setTempFilters({
                        ...tempFilters,
                        id_departemen: selectedOptions
                          ? selectedOptions.map((opt) => opt.value)
                          : [],
                      })
                    }
                    isClearable
                    isMulti
                    placeholder="Pilih Departemen"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label htmlFor="id_bagian" className="form-label">
                    Pilih Unit
                  </label>
                  <Select
                    id="id_bagian"
                    options={optionsUnit}
                    value={optionsUnit.filter((opt) =>
                      tempFilters.id_bagian?.includes(opt.value)
                    )}
                    onChange={(selectedOptions) =>
                      setTempFilters({
                        ...tempFilters,
                        id_bagian: selectedOptions
                          ? selectedOptions.map((opt) => opt.value)
                          : [],
                      })
                    }
                    placeholder="Pilih Unit"
                    isClearable
                    isMulti
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label htmlFor="bulan" className="form-label">
                    Pilih Bulan
                  </label>
                  <Select
                    id="bulan"
                    options={optionsBulan}
                    value={optionsBulan.find(
                      (opt) => opt.value === selectedBulan
                    )}
                    onChange={(selectedOption) =>
                      setSelectedBulan(
                        selectedOption ? selectedOption.value : null
                      )
                    }
                    placeholder="Pilih Bulan"
                    isClearable
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label htmlFor="tahun" className="form-label">
                    Pilih Tahun
                  </label>
                  <Select
                    id="tahun"
                    options={optionTahun}
                    value={optionTahun.find(
                      (opt) => opt.value === selectedTahun
                    )}
                    onChange={(selectedOption) =>
                      setSelectedTahun(
                        selectedOption ? selectedOption.value : null
                      )
                    }
                    placeholder="Pilih Tahun"
                    isClearable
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
                <div className="col-md-3 col-sm-12 mb-3">
                  <label htmlFor="" className="form-label">
                    Proses
                  </label>
                  <button
                    className="btn btn-success w-100"
                    onClick={handleDownload}
                  >
                    DOWNLOAD TEMPLATE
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
                  <th></th>
                  <th>Nama Karyawan</th>
                  <th>Departemen</th>
                  <th>Unit</th>
                  <th>Status Karyawan</th>
                  <th>Kantor</th>
                </tr>
              </thead>
              <tbody className="table-border-bottom-0">
                {data.map((item, index) => (
                  <tr key={item.id_karyawan} style={{ cursor: "pointer" }}>
                    <td>
                      <span>{index + 1}</span>
                    </td>
                    <td>
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={`checked_id_${item.id_karyawan}`}
                        checked={selectedItems.some(
                          (selected) =>
                            selected.id_karyawan === item.id_karyawan
                        )}
                        onChange={() => handleCheckboxChange(item)}
                      />
                    </td>
                    <td>{item.nama}</td>
                    <td>{item.nama_departemen}</td>
                    <td>{item.nama_bagian}</td>
                    <td>
                      {item.keterangan_status_karyawan} (
                      {item.kode_status_karyawan})
                    </td>
                    <td>{item.nama_kantor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

TemplatePage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};

export default TemplatePage;
