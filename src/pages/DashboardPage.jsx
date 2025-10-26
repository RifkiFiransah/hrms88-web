

export const DashboardPage = () => {
  // const dataAbsensi = [
  //   { tanggal: "2025-07-20", status: "Hadir" },
  //   { tanggal: "2025-07-21", status: "Izin" },
  //   { tanggal: "2025-07-22", status: "Alpha" },
  // ];

  return (
    <>
      <div className="row">
        <div className="col-lg-12 mb-4 order-0">
          <div className="card">
            <div className="d-flex align-items-end row">
              <div className="col-sm-7">
                <div className="card-body">
                  <h5 className="card-title text-primary">Semangatttttt! 🦾</h5>
                  <blockquote className="blockquote mt-4">
                    <p className="fw-bold">PT Delapan Delapan Logistics</p>
                  </blockquote>
                  <figcaption className="blockquote-footer">
                    PT Delapan Delapan Logistics adalah perusahan disini
                    akan diisi dengan deskripsi dari perusahaan terkait
                  </figcaption>
                </div>
              </div>
              <div className="col-sm-5 text-center text-sm-left">
                <div className="card-body pb-0 px-0 px-md-4">
                  <img
                    aria-label="dsahboard icon image"
                    src="/assets/img/illustrations/man-with-laptop-light.png"
                    height="140"
                    alt="View Badge User"
                    data-app-dark-img="illustrations/man-with-laptop-dark.png"
                    data-app-light-img="illustrations/man-with-laptop-light.png"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-3 col-md-12 col-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <div className="card-title d-flex align-items-start justify-content-between mb-4">
                <div className="avatar flex-shrink-0">
                  <span
                    style={{
                      backgroundColor: "#cfe2ff",
                      padding: "12px",
                      borderRadius: "8px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-detail text-primary text-center"
                      style={{ fontSize: "24px" }} // ubah ukuran ikon di sini
                    ></i>
                  </span>
                </div>
                <div className="dropdown">
                  <button
                    className="btn p-0"
                    type="button"
                    id="cardOpt6"
                    data-bs-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    <i className="icon-base bx bx-dots-vertical-rounded text-body-secondary"></i>
                  </button>
                  <div
                    className="dropdown-menu dropdown-menu-end"
                    aria-labelledby="cardOpt6"
                  >
                    <a className="dropdown-item" href="#">
                      View More
                    </a>
                    <a className="dropdown-item" href="#">
                      Delete
                    </a>
                  </div>
                </div>
              </div>
              <p className="mb-1">Divisi</p>
              <h4 className="card-title mb-3">5</h4>
              <small className="text-success fw-medium d-none">
                <i className="icon-base bx bx-up-arrow-alt"></i> +28.42%
              </small>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-12 col-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <div className="card-title d-flex align-items-start justify-content-between mb-4">
                <div className="avatar flex-shrink-0">
                  <span
                    style={{
                      backgroundColor: "#cfe2ff",
                      padding: "12px",
                      borderRadius: "8px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-table text-primary text-center"
                      style={{ fontSize: "24px" }} // ubah ukuran ikon di sini
                    ></i>
                  </span>
                </div>
                <div className="dropdown">
                  <button
                    className="btn p-0"
                    type="button"
                    id="cardOpt6"
                    data-bs-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    <i className="icon-base bx bx-dots-vertical-rounded text-body-secondary"></i>
                  </button>
                  <div
                    className="dropdown-menu dropdown-menu-end"
                    aria-labelledby="cardOpt6"
                  >
                    <a className="dropdown-item" href="#">
                      View More
                    </a>
                    <a className="dropdown-item" href="#">
                      Delete
                    </a>
                  </div>
                </div>
              </div>
              <p className="mb-1">Shift</p>
              <h4 className="card-title mb-3">4</h4>
              <small className="text-success fw-medium d-none">
                <i className="icon-base bx bx-up-arrow-alt"></i> +28.42%
              </small>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-12 col-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <div className="card-title d-flex align-items-start justify-content-between mb-4">
                <div className="avatar flex-shrink-0">
                  <span
                    style={{
                      backgroundColor: "#cfe2ff",
                      padding: "12px", // tambahkan padding juga biar seimbang
                      borderRadius: "8px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-user text-primary text-center"
                      style={{ fontSize: "24px" }} // ubah ukuran ikon di sini
                    ></i>
                  </span>
                </div>
                <div className="dropdown">
                  <button
                    className="btn p-0"
                    type="button"
                    id="cardOpt6"
                    data-bs-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    <i className="icon-base bx bx-dots-vertical-rounded text-body-secondary"></i>
                  </button>
                  <div
                    className="dropdown-menu dropdown-menu-end"
                    aria-labelledby="cardOpt6"
                  >
                    <a className="dropdown-item" href="#">
                      View More
                    </a>
                    <a className="dropdown-item" href="#">
                      Delete
                    </a>
                  </div>
                </div>
              </div>
              <p className="mb-1">Karyawan</p>
              <h4 className="card-title mb-3">50</h4>
              <small className="text-success fw-medium d-none">
                <i className="icon-base bx bx-up-arrow-alt"></i> +28.42%
              </small>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-12 col-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <div className="card-title d-flex align-items-start justify-content-between mb-4">
                <div className="avatar flex-shrink-0">
                  <span
                    style={{
                      backgroundColor: "#cfe2ff",
                      padding: "12px", // tambahkan padding juga biar seimbang
                      borderRadius: "8px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-calendar-check text-primary text-center"
                      style={{ fontSize: "24px" }} // ubah ukuran ikon di sini
                    ></i>
                  </span>
                </div>
                <div className="dropdown">
                  <button
                    className="btn p-0"
                    type="button"
                    id="cardOpt6"
                    data-bs-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    <i className="icon-base bx bx-dots-vertical-rounded text-body-secondary"></i>
                  </button>
                  <div
                    className="dropdown-menu dropdown-menu-end"
                    aria-labelledby="cardOpt6"
                  >
                    <a className="dropdown-item" href="#">
                      View More
                    </a>
                    <a className="dropdown-item" href="#">
                      Delete
                    </a>
                  </div>
                </div>
              </div>
              <p className="mb-1">Absensi</p>
              <h4 className="card-title mb-3">40</h4>
              <small className="text-success fw-medium d-none">
                <i className="icon-base bx bx-up-arrow-alt"></i> +28.42%
              </small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
