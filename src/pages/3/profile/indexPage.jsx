import { useState, useEffect } from "react";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const id_role = localStorage.getItem("id_role");
  const id_user = localStorage.getItem("id_user");

  const [optionJenisKelamin, setOptionJenisKelamin] = useState([]);
  const [selectedOptionJenisKelamin, setSelectedOptionJenisKelamin] =
    useState(null);
  const [optionAgama, setOptionsAgama] = useState([]);
  const [selectedOptionAgama, setSelectedOptionAgama] = useState(null);
  const [optionsGolonganDarah, setOptionsGolonganDarah] = useState([]);
  const [selectedOptionGolonganDarah, setSelectedOptionGolonganDarah] =
    useState(null);
  const [optionsStatusPernikahan, setOptionsStatusPernikahan] = useState([]);
  const [selectedOptionStatusPernikahan, setSelectedOptionStatusPernikahan] =
    useState(null);
  const [optionsDepartemen, setOptionsDepartemen] = useState([]);
  const [selectedOptionDepartemen, setSelectedOptionDepartemen] =
    useState(null);
  const [optionsUnit, setOptionsUnit] = useState([]);
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);
  const [optionsKantor, setOptionsKantor] = useState([]);
  const [selectedOptionKantor, setSelectedOptionKantor] = useState(null);
  const [optionsPendidikan, setOptionsPendidikan] = useState([]);
  const [selectedOptionPendidikan, setSelectedOptionPendidikan] =
    useState(null);
  const [optionsStatusKaryawan, setOptionsStatusKaryawan] = useState([]);
  const [selectedOptionStatusKaryawan, setSelectedOptionStatusKaryawan] =
    useState(null);
  const [optionProvinsi, setOptionProvinsi] = useState([]);
  const [selectedProvinsi, setSelectedProvinsi] = useState(null);
  const [optionKabupatenKota, setOptionKabupatenKota] = useState([]);
  const [selectedKabupatenKota, setSelectedKabupatenKota] = useState(null);
  const [optionKecamatan, setOptionKecamatan] = useState([]);
  const [selectedKecamatan, setSelectedKecamatan] = useState(null);
  const [optionDesaKelurahan, setOptionDesaKelurahan] = useState([]);
  const [selectedDesaKelurahan, setSelectedDesaKelurahan] = useState(null);

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [formData, setFormData] = useState({
    id_karyawan: id_karyawan,
    nip: "",
    nama: "",
    email: "",
    no_hp: "",
    alamat: "",
    id_bagian: null,
    id_user: id_user,
    created_at: "",
    created_by: null,
    updated_at: "",
    updated_by: null,
    default_shift_id: null,
    is_deleted: 0,
    nik: "",
    tempat_lahir: "",
    tanggal_lahir: null,
    jenis_kelamin: null,
    golongan_darah: null,
    agama: null,
    status_pernikahan: null,
    kode_desa_kelurahan: "",
    id_departemen: null,
    nama_departemen: "",
    nama_bagian: "",
    username: "",
    password: "",
    nama_desa_kelurahan: null,
    kode_kecamatan: null,
    nama_kecamatan: null,
    kode_kabupaten_kota: null,
    nama_kabupaten_kota: null,
    id_role: id_role,
    id_kantor: null,
    id_pendidikan: null,
    id_status_karyawan: null,
    karyawan_sejak: null,
  });

  const fetchJenisKelamin = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/jenis-kelamin`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.data.map((data) => ({
        value: data.id_jenis_kelamin,
        label: data.jenis_kelamin,
      }));
      setOptionJenisKelamin(options);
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

  const fetchAgama = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/agama`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.data.map((data) => ({
        value: data.id_agama,
        label: data.agama,
      }));
      setOptionsAgama(options);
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

  const fetchGolonganDarah = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/golongan-darah`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.data.map((data) => ({
        value: data.id_golongan_darah,
        label: data.golongan_darah,
      }));
      setOptionsGolonganDarah(options);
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

  const fetchStatusPernikahan = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/status-pernikahan`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.data.map((data) => ({
        value: data.id_status_pernikahan,
        label: data.status_pernikahan,
      }));
      setOptionsStatusPernikahan(options);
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

  const fetchBagian = async (id_departemen) => {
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
      const response = await axios.get(
        `${API_BASE_URL}/bagian/departemen/${id_departemen}`,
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

  const fetchKantor = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/kantor`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.map((data) => ({
        value: data.id_kantor,
        label: data.nama_kantor,
      }));
      setOptionsKantor(options);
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

  const fetchPendidikan = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/pendidikan`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.map((pendidikan) => ({
        value: pendidikan.id_pendidikan,
        label: pendidikan.status_pendidikan,
      }));
      setOptionsPendidikan(options);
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

  const fetchStatusKaryawan = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/status-karyawan`, {
        headers: { Authorization: token },
      });
      console.log(response.data);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.map((data) => ({
        value: data.id_status_karyawan,
        label: `${data.kode_status_karyawan} (${data.keterangan_status_karyawan})`,
      }));
      setOptionsStatusKaryawan(options);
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

  const fetchProfile = async (id_karyawan) => {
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
      const response = await axios.get(
        `${API_BASE_URL}/karyawan/${id_karyawan}`,
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setFormData(response.data);
      setSelectedOptionDepartemen({
        value: response.data.id_departemen,
        label: response.data.nama_departemen,
      });
      setSelectedProvinsi({
        value: response.data.kode_provinsi,
        label: response.data.nama_provinsi,
      });
      setSelectedKabupatenKota({
        value: response.data.kode_kabupaten_kota,
        label: response.data.nama_kabupaten_kota,
      });
      setSelectedKecamatan({
        value: response.data.kode_kecamatan,
        label: response.data.nama_kecamatan,
      });
      setSelectedDesaKelurahan({
        value: response.data.kode_desa_kelurahan,
        label: response.data.nama_desa_kelurahan,
      });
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

  const fetchProvinsi = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/provinsi`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.data.map((provinsi) => ({
        value: provinsi.kode_provinsi,
        label: provinsi.nama_provinsi,
      }));
      setOptionProvinsi(options);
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

  const fetchKabupatenKota = async (kode_provinsi) => {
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
      const response = await axios.get(
        `${API_BASE_URL}/kabupaten/provinsi/${kode_provinsi}`,
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.data.map((kabupatenKota) => ({
        value: kabupatenKota.kode_kabupaten_kota,
        label: kabupatenKota.nama_kabupaten_kota,
      }));
      setOptionKabupatenKota(options);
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

  const fetchKecamatan = async (kode_kabupaten_kota) => {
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
      const response = await axios.get(
        `${API_BASE_URL}/kecamatan/kabupaten/${kode_kabupaten_kota}`,
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.data.map((kecamatan) => ({
        value: kecamatan.kode_kecamatan,
        label: kecamatan.nama_kecamatan,
      }));
      setOptionKecamatan(options);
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

  const fetchDesaKelurahan = async (kode_kecamatan) => {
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
      const response = await axios.get(
        `${API_BASE_URL}/desa/kecamatan/${kode_kecamatan}`,
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.data.map((kecamatan) => ({
        value: kecamatan.kode_desa_kelurahan,
        label: kecamatan.nama_desa_kelurahan,
      }));
      setOptionDesaKelurahan(options);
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

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = async () => {
    const {
      id_karyawan,
      id_user,
      id_role,
      nip,
      nama,
      email,
      no_hp,
      alamat,
      id_bagian,
      updated_at,
      updated_by,
      default_shift_id,
      nik,
      tempat_lahir,
      tanggal_lahir,
      jenis_kelamin,
      golongan_darah,
      agama,
      status_pernikahan,
      kode_desa_kelurahan,
      username,
      id_kantor,
      id_pendidikan,
      id_status_karyawan,
      karyawan_sejak,
    } = formData;

    const payload = {
      id_karyawan,
      id_user,
      id_role,
      nip,
      nama,
      email,
      no_hp,
      alamat,
      id_bagian,
      updated_at,
      updated_by,
      default_shift_id,
      nik,
      tempat_lahir,
      tanggal_lahir,
      jenis_kelamin,
      golongan_darah,
      agama,
      status_pernikahan,
      kode_desa_kelurahan,
      username,
      id_kantor,
      id_pendidikan,
      id_status_karyawan,
      karyawan_sejak,
    };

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

      const response = await axios.put(
        `${API_BASE_URL}/karyawan/${id_karyawan}`,
        payload,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data berhasil diperbarui",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error update data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat memperbarui data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    fetchJenisKelamin();
    fetchAgama();
    fetchGolonganDarah();
    fetchStatusPernikahan();
    fetchDepartemen();
    fetchKantor();
    fetchProvinsi();
    fetchPendidikan();
    fetchStatusKaryawan();
    fetchProfile(id_karyawan);
  }, [token, id_karyawan]);

  useEffect(() => {
    if (selectedOptionDepartemen) {
      fetchBagian(selectedOptionDepartemen.value);
    }
  }, [selectedOptionDepartemen]);

  useEffect(() => {
    if (selectedProvinsi) {
      fetchKabupatenKota(selectedProvinsi.value);
    }
  }, [selectedProvinsi]);

  useEffect(() => {
    if (selectedKabupatenKota) {
      fetchKecamatan(selectedKabupatenKota.value);
    }
  }, [selectedKabupatenKota]);

  useEffect(() => {
    if (selectedKecamatan) {
      fetchDesaKelurahan(selectedKecamatan.value);
    }
  }, [selectedKecamatan]);

  const handleChangePassword = async () => {
    try {
      // Validasi basic
      if (
        !passwordForm.oldPassword ||
        !passwordForm.newPassword ||
        !passwordForm.confirmPassword
      ) {
        return Swal.fire({
          title: "Gagal",
          text: "Data gagal diperbarui",
          icon: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }

      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        return Swal.fire({
          title: "Gagal",
          text: "Password baru dan konfirmasi tidak sama",
          icon: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }

      // Request ke API
      const response = await axios.put(
        `${API_BASE_URL}/karyawan/${formData.id_karyawan}/ganti-password`,
        {
          old_password: passwordForm.oldPassword,
          new_password: passwordForm.newPassword,
        },
        {
          headers: { Authorization: token },
        }
      );

      Swal.fire({
        title: "Berhasil",
        text: "Data berhasil diperbarui",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });

      // Reset form password
      setPasswordForm({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: "Gagal",
        text: "Data gagal diperbarui",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Profile Karyawan</span>
          </div>
        </div>
      </div>
      <div className="col-lg-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Data Diri</span>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nip" className="form-label">
          Nomor Induk Karyawan
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="000000000000"
          value={formData.nip || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nik" className="form-label">
          Nomor Induk Kependudukan
        </label>
        <input
          type="text"
          className="form-control"
          id="nik"
          placeholder="000000000000"
          value={formData.nik || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nama" className="form-label">
          Nama Lengkap
        </label>
        <input
          id="nama"
          type="text"
          className="form-control"
          placeholder="NAMA LENGKAP"
          value={formData.nama || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="tempat_lahir" className="form-label">
          Tempat Lahir
        </label>
        <input
          id="tempat_lahir"
          type="text"
          className="form-control"
          placeholder="TEMPAT LAHIR"
          value={formData.tempat_lahir || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="tanggal_lahir" className="form-label">
          Tanggal Lahir
        </label>
        <input
          type="date"
          className="form-control text-uppercase"
          id="tanggal_lahir"
          placeholder="DD/MM/YYYY"
          value={formData.tanggal_lahir || null}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="jenis_kelamin" className="form-label">
          Jenis Kelamin
        </label>
        <Select
          id="jenis_kelamin"
          options={optionJenisKelamin}
          value={optionJenisKelamin.find(
            (option) => option.value === formData.jenis_kelamin
          )}
          onChange={(selected) => {
            setSelectedOptionJenisKelamin(selected);
            setFormData((prev) => ({
              ...prev,
              jenis_kelamin: selected?.value || null,
            }));
          }}
          placeholder="Pilih Jenis Kelamin"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="golongan_darah" className="form-label">
          Golongan Darah
        </label>
        <Select
          id="golongan_darah"
          options={optionsGolonganDarah}
          value={optionsGolonganDarah.find(
            (option) => option.value === formData.golongan_darah
          )}
          onChange={(selected) => {
            setSelectedOptionGolonganDarah(selected);
            setFormData((prev) => ({
              ...prev,
              golongan_darah: selected?.value || null,
            }));
          }}
          placeholder="Pilih Golongan Darah"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="agama" className="form-label">
          Agama
        </label>
        <Select
          id="agama"
          options={optionAgama}
          value={optionAgama.find((option) => option.value === formData.agama)}
          onChange={(selected) => {
            setSelectedOptionAgama(selected);
            setFormData((prev) => ({
              ...prev,
              agama: selected?.value || null,
            }));
          }}
          placeholder="Pilih Agama"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="status_pernikahan" className="form-label">
          Status Pernikahan
        </label>
        <Select
          id="agama"
          options={optionsStatusPernikahan}
          value={optionsStatusPernikahan.find(
            (option) => option.value === formData.status_pernikahan
          )}
          onChange={(selected) => {
            setSelectedOptionStatusPernikahan(selected);
            setFormData((prev) => ({
              ...prev,
              status_pernikahan: selected?.value || null,
            }));
          }}
          placeholder="Pilih Status Pernikahan"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_opendidikan" className="form-label">
          Pendidikan
        </label>
        <Select
          id="id_opendidikan"
          options={optionsPendidikan}
          value={optionsPendidikan.find(
            (option) => option.value === formData.id_pendidikan
          )}
          onChange={(selected) => {
            setSelectedOptionPendidikan(selected);
            setFormData((prev) => ({
              ...prev,
              id_pendidikan: selected?.value || null,
            }));
          }}
          placeholder="Pilih Pendidikan"
          isDisabled={true}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_departemen" className="form-label">
          Departemen
        </label>
        <Select
          id="id_departemen"
          options={optionsDepartemen}
          value={optionsDepartemen.find(
            (option) => option.value === formData.id_departemen
          )}
          onChange={(selected) => {
            setSelectedOptionDepartemen(selected);
            setFormData((prev) => ({
              ...prev,
              id_departemen: selected?.value || null,
            }));
          }}
          placeholder="Pilih Departemen"
          isDisabled={true}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_bagian" className="form-label">
          Bagian
        </label>
        <Select
          id="id_bagian"
          options={optionsUnit}
          value={optionsUnit.find(
            (option) => option.value === formData.id_bagian
          )}
          onChange={(selected) => {
            setSelectedOptionUnit(selected);
            setFormData((prev) => ({
              ...prev,
              id_bagian: selected?.value || null,
            }));
          }}
          placeholder="Pilih Bagian"
          isDisabled={true}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_kantor" className="form-label">
          Kantor
        </label>
        <Select
          id="id_kantor"
          options={optionsKantor}
          value={optionsKantor.find(
            (option) => option.value === formData.id_kantor
          )}
          onChange={(selected) => {
            setSelectedOptionKantor(selected);
            setFormData((prev) => ({
              ...prev,
              id_kantor: selected?.value || null,
            }));
          }}
          placeholder="Pilih Kantor"
          isDisabled
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_status_karyawan" className="form-label">
          Status Karyawan
        </label>
        <Select
          id="id_status_karyawan"
          options={optionsStatusKaryawan}
          value={optionsStatusKaryawan.find(
            (option) => option.value === formData.id_status_karyawan
          )}
          onChange={(selected) => {
            setSelectedOptionKantor(selected);
            setFormData((prev) => ({
              ...prev,
              id_status_karyawan: selected?.value || null,
            }));
          }}
          placeholder="Pilih Status Karyawan"
          isDisabled
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nip" className="form-label">
          Karyawan Sejak
        </label>
        <input
          type="date"
          className="form-control"
          placeholder="000000000000"
          value={formData.karyawan_sejak || ""}
          onChange={handleChange}
          readOnly
        />
      </div>
      <div className="col-lg-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">
              Informasi Kontak dan Alamat
            </span>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="form-control"
          placeholder="email@email.com"
          value={formData.email || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="username" className="form-label">
          Username
        </label>
        <input
          type="username"
          className="form-control"
          id="username"
          placeholder="Username"
          value={formData.username || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="no_hp" className="form-label">
          Nomor Telpon
        </label>
        <input
          id="no_hp"
          className="form-control"
          type="text"
          placeholder="0000000000000"
          value={formData.no_hp || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="kode_provinsi" className="form-label">
          Provinsi
        </label>
        <Select
          id="kode_provinsi"
          options={optionProvinsi}
          value={selectedProvinsi}
          onChange={(selected) => {
            setSelectedProvinsi(selected);
            setSelectedKabupatenKota(null);
            setSelectedKecamatan(null);
            setSelectedDesaKelurahan(null);
            setOptionKabupatenKota([]);
            setOptionKecamatan([]);
            setOptionDesaKelurahan([]);
            setFormData((prev) => ({
              ...prev,
              kode_provinsi: selected?.value || null,
              kode_kabupaten_kota: null,
              kode_kecamatan: null,
              kode_desa_kelurahan: null,
            }));
          }}
          placeholder="Pilih Provinsi"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="kode_kabupaten_kota" className="form-label">
          Kabupaten/Kota
        </label>
        <Select
          id="kode_kabupaten_kota"
          options={optionKabupatenKota}
          value={selectedKabupatenKota}
          onChange={(selected) => {
            setSelectedKabupatenKota(selected);
            setSelectedKecamatan(null);
            setSelectedDesaKelurahan(null);
            setOptionKecamatan([]);
            setOptionDesaKelurahan([]);
            setFormData((prev) => ({
              ...prev,
              kode_kabupaten_kota: selected?.value || null,
              kode_kecamatan: null,
              kode_desa_kelurahan: null,
            }));
          }}
          placeholder="Pilih Kabupaten/Kota"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="kode_kecamatan" className="form-label">
          Kecamatan
        </label>
        <Select
          id="kode_kecamatan"
          options={optionKecamatan}
          value={selectedKecamatan}
          onChange={(selected) => {
            setSelectedKecamatan(selected);
            setSelectedDesaKelurahan(null);
            setOptionDesaKelurahan([]);
            setFormData((prev) => ({
              ...prev,
              kode_kecamatan: selected?.value || null,
              kode_desa_kelurahan: null,
            }));
          }}
          placeholder="Pilih Kecamatan"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="kode_desa_kelurahan" className="form-label">
          Desa/Kelurahan
        </label>
        <Select
          id="kode_desa_kelurahan"
          options={optionDesaKelurahan}
          value={selectedDesaKelurahan}
          onChange={(selected) => {
            setSelectedDesaKelurahan(selected);
            setFormData((prev) => ({
              ...prev,
              kode_desa_kelurahan: selected?.value || null,
            }));
          }}
          placeholder="Pilih Desa/Kelurahan"
        />
      </div>
      <div className="col-lg-12 col-md-12 col-sm-12 mb-3">
        <label htmlFor="alamat" className="form-label">
          Alamat Lengkap
        </label>
        <textarea
          className="form-control"
          id="alamat"
          rows="3"
          value={formData.alamat || ""}
          onChange={handleChange}
        ></textarea>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="proses" className="form-label">
          Proses
        </label>
        <button className="btn btn-primary w-100" onClick={handleSave}>
          SIMPAN DATA
        </button>
      </div>
      <div className="col-12 mt-4">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Ganti Password</span>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="old_password" className="form-label">
          Password Lama
        </label>
        <input
          type="password"
          id="old_password"
          className="form-control"
          placeholder="Masukkan password lama"
          value={passwordForm.oldPassword}
          onChange={(e) =>
            setPasswordForm((prev) => ({
              ...prev,
              oldPassword: e.target.value,
            }))
          }
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="new_password" className="form-label">
          Password Baru
        </label>
        <input
          type="password"
          id="new_password"
          className="form-control"
          placeholder="Masukkan password baru"
          value={passwordForm.newPassword}
          onChange={(e) =>
            setPasswordForm((prev) => ({
              ...prev,
              newPassword: e.target.value,
            }))
          }
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="confirm_password" className="form-label">
          Konfirmasi Password Baru
        </label>
        <input
          type="password"
          id="confirm_password"
          className="form-control"
          placeholder="Ulangi password baru"
          value={passwordForm.confirmPassword}
          onChange={(e) =>
            setPasswordForm((prev) => ({
              ...prev,
              confirmPassword: e.target.value,
            }))
          }
        />
      </div>

      <div className="col-lg-3 col-md-3 col-sm-12 mb-3 d-flex align-items-end">
        <button
          className="btn btn-primary w-100"
          onClick={handleChangePassword}
        >
          GANTI PASSWORD
        </button>
      </div>
    </div>
  );
};

export default IndexPage;
