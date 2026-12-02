export default function LayoutSidebar() {
    return <>
        <div className="vertical-menu">
            <div className="h-100" data-simplebar="">
                <div id="sidebar-menu">
                    <ul className="metismenu list-unstyled" id="side-menu">

                        <li className="menu-title" key="t-menu">Menu</li>

                        <li>
                            <a className="py-1 pb-2 font-size-12 waves-effect" href="__index.html" aria-expanded="false">
                                <span key="t-chat">User Interface</span>
                            </a>
                        </li>
                        
                        <li>
                            <a className="py-1 font-size-12 has-arrow waves-effect" href="#">
                                <span key="t-dashboards">Dashboards</span>
                            </a>
                            <ul aria-expanded="false" className="sub-menu">
                                <li><a className="font-size-12" href="#" key="t-dashboard-1">Dashboard 1</a></li>
                                <li><a className="font-size-12" href="#" key="t-dashboard-2">Dashboard 2</a></li>
                                <li><a className="font-size-12" href="#" key="t-dashboard-3">Dashboard 3</a></li>
                            </ul>
                        </li>
                        
                        <li>
                            <a className="py-1 font-size-12 has-arrow waves-effect" href="#">
                                <span key="t-CoreSystem">Core System</span>
                            </a>
                            <ul aria-expanded="false" className="sub-menu">
                                <li><a className="font-size-12" href="/settings" key="t-Settings">Settings</a></li>
                                <li><a className="font-size-12" href="/users" key="t-UserSetup">User Setup</a></li>
                                <li><a className="font-size-12" href="/users/new" key="t-Adduser">Add user</a></li>
                            </ul>
                        </li>
                        
                        <li>
                            <a className="py-1 font-size-12 has-arrow waves-effect" href="#">
                                <span key="t-los">Loan Operation System</span>
                            </a>
                            <ul aria-expanded="false" className="sub-menu">
                                <li><a className="font-size-12" href="/acquisitions" key="t-los-acquisitions">Acquisitions</a></li>
                                <li><a className="font-size-12" href="/loan-requests" key="t-los-loan-requests">Loan Requests</a></li>
                            </ul>
                        </li>

                    </ul>
                </div>
            </div>
        </div>
    </>;
}
