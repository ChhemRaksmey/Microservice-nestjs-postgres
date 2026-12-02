import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import NotFoundPage from './pages/NotFoundPage';
import SettingsPage from './pages/SettingsPage';
import UserCreatePage from './pages/UserCreatePage';
import UserDetailPage from './pages/UserDetailPage';
import UsersPage from './pages/UsersPage';

import PageAcquisitionListing from './pages/PageAcquisition/PageListing';
import PageAcquisitionEdit from './pages/PageAcquisition/PageEdit';
import PageAcquisitionListingView from './pages/PageAcquisition/PageView';

import PageLoanRequestListing from './pages/PageLoanRequest/PageListing';
import PageLoanRequestEdit from './pages/PageLoanRequest/PageEdit';
import PageLoanRequestView from './pages/PageLoanRequest/PageView';
import PageLoanRequestUpload from './pages/PageLoanRequest/PageUploadDocuments';
import PageLoanRequestCheckCBC from './pages/PageLoanRequest/PageCheckCBC';
import PageLoanRequestReview from './pages/PageLoanRequest/PageReview';
import PageLoanRequestAuthorize from './pages/PageLoanRequest/PageAuthorize';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        
        <Route index element={<Dashboard />} />
        
        <Route path="users" element={<UsersPage />} />
        <Route path="users/new" element={<UserCreatePage />} />
        <Route path="users/:id" element={<UserDetailPage />} />
        <Route path="settings" element={<SettingsPage />} />

        <Route path="acquisitions" element={<PageAcquisitionListing />} />
        <Route path="acquisitions/Edit" element={<PageAcquisitionEdit />} />
        <Route path="acquisitions/View" element={<PageAcquisitionListingView />} />
        
        <Route path="loan-requests" element={<PageLoanRequestListing />} />
        <Route path="loan-requests/edit" element={<PageLoanRequestEdit />} />
        <Route path="loan-requests/view" element={<PageLoanRequestView />} />
        <Route path="loan-requests/upload" element={<PageLoanRequestUpload />} />
        <Route path="loan-requests/check-cbc" element={<PageLoanRequestCheckCBC />} />
        <Route path="loan-requests/review" element={<PageLoanRequestReview />} />
        <Route path="loan-requests/authorize" element={<PageLoanRequestAuthorize />} />


        <Route path="*" element={<NotFoundPage />} />
        
      </Route>
    </Routes>
  );
}
