import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import LayoutSidebar from '../components/sidebar';
import LayoutNavigation from '../components/naviagtion';

export default function MainLayout() {

  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    
    setOpen(false);

    (window as any).$('#side-menu').metisMenu();
    (window as any).feather?.replace();

    const $ = (window as any).$;
    if (!$) return;

    $('.select2').select2();

  }, [pathname]);

  return (<>

    <LayoutSidebar />
    <LayoutNavigation />
    
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <Outlet />
        </div>
      </div>
    </div>

  </>);
}
