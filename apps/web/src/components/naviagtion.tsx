export default function LayoutNavigation() {
  return <header id="page-topbar">
        <div className="navbar-header">

            <div className="d-flex">

                <div className="navbar-brand-box">
                    <a className="logo logo-dark" href="#">
                        <span className="logo-sm"><img alt="" height="22" src="/assets/images/logo.svg" /></span>
                        <span className="logo-lg"><img alt="" height="17" src="/assets/images/logo-dark.png" /></span>
                    </a>
                    <a className="logo logo-light" href="#">
                        <span className="logo-sm"><img alt="" height="22" src="/assets/images/logo-light.svg" /></span>
                        <span className="logo-lg"><img alt="" height="19" src="/assets/images/logo-light.png" /></span>
                    </a>
                </div>

                <button className="btn btn-sm px-3 font-size-16 header-item waves-effect" id="vertical-menu-btn" type="button">
                    <i className="fa fa-fw fa-bars"></i>
                </button>
                
            </div>
            
            <div className="d-flex">

                <div className="dropdown d-inline-block d-lg-none ms-2">
                    
                    <button aria-expanded="false" aria-haspopup="true" className="btn header-item noti-icon waves-effect" data-bs-toggle="dropdown" id="page-header-search-dropdown" type="button">
                        <i className="mdi mdi-magnify"></i>
                    </button>

                </div>

                <div className="dropdown d-inline-block">
                    <button aria-expanded="false" aria-haspopup="true" className="btn header-item waves-effect" data-bs-toggle="dropdown" type="button">
                        <img alt="Header Language" height="16" id="header-lang-img" src="/assets/images/flags/us.jpg" />
                    </button>
                    <div className="dropdown-menu dropdown-menu-end">
                        <a className="dropdown-item notify-item language" data-lang="en" href="#">
                            <img alt="user-image" className="me-1" height="12" src="/assets/images/flags/us.jpg" />
                            <span className="align-middle">English</span>
                        </a>
                        <a className="dropdown-item notify-item language" data-lang="sp" href="#">
                            <img alt="user-image" className="me-1" height="12" src="/assets/images/flags/spain.jpg" />
                            <span className="align-middle">Spanish</span>
                        </a>
                        <a className="dropdown-item notify-item language" data-lang="gr" href="#">
                            <img alt="user-image" className="me-1" height="12" src="/assets/images/flags/germany.jpg" />
                            <span className="align-middle">German</span>
                        </a>
                        <a className="dropdown-item notify-item language" data-lang="it" href="#">
                            <img alt="user-image" className="me-1" height="12" src="/assets/images/flags/italy.jpg" />
                            <span className="align-middle">Italian</span>
                        </a>
                        <a className="dropdown-item notify-item language" data-lang="ru" href="#">
                            <img alt="user-image" className="me-1" height="12" src="/assets/images/flags/russia.jpg" />
                            <span className="align-middle">Russian</span>
                        </a>
                    </div>
                </div>

                <div className="dropdown d-inline-block">
                    <button aria-expanded="false" aria-haspopup="true" className="btn header-item waves-effect" data-bs-toggle="dropdown" id="page-header-user-dropdown" type="button">
                        <span className="d-none d-xl-inline-block ms-1" key="t-StarCode Kh">StarCode Kh</span>
                        <i className="mdi mdi-chevron-down d-none d-xl-inline-block"></i>
                    </button>
                    <div className="dropdown-menu dropdown-menu-end">
                        <a className="dropdown-item" href="#">
                            <i className="bx bx-user font-size-16 align-middle me-1"></i>
                            <span key="t-profile">Profile</span>
                        </a>
                        <a className="dropdown-item" href="#">
                            <i className="bx bx-wallet font-size-16 align-middle me-1"></i>
                            <span key="t-my-wallet">My Wallet</span>
                        </a>
                        <a className="dropdown-item d-block" href="#">
                            <span className="badge bg-success float-end">11</span>
                            <i className="bx bx-wrench font-size-16 align-middle me-1"></i>
                            <span key="t-settings">Settings</span>
                        </a>
                        <a className="dropdown-item" href="#">
                            <i className="bx bx-lock-open font-size-16 align-middle me-1"></i>
                            <span key="t-lock-screen">Lock screen</span>
                        </a>
                        <div className="dropdown-divider">
                        </div>
                        <a className="dropdown-item text-danger" href="#">
                            <i className="bx bx-power-off font-size-16 align-middle me-1 text-danger"></i>
                            <span key="t-logout">Logout</span>
                        </a>
                    </div>
                </div>

            </div>
        </div>
    </header>;
}
