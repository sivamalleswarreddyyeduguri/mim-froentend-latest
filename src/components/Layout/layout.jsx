
// import { NavLink, Outlet, useNavigate } from 'react-router-dom';
// import { useMemo, useState } from 'react';
// import {
//   FaClipboardList,
//   FaCubes,
//   FaIndustry,
//   FaSignOutAlt,
//   FaUser,
//   FaUserCircle,
//   FaWarehouse
// } from 'react-icons/fa';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import '../../styles/admin.css';
// import axiosInstance from '../shared/axiosInstance';

// const Layout = () => {
//   const [adminDetails, setAdminDetails] = useState({
//     username: localStorage.getItem('username') || '',
//     email: localStorage.getItem('email') || '',
//     mobileNum: localStorage.getItem('mobileNumber') || ''
//   });

//   const token = localStorage.getItem('token');
//   const navigate = useNavigate();

//   // Derive avatar initial for sidebar (e.g., "S" for "siva")
//   const avatarInitial = useMemo(() => {
//     const name = localStorage.getItem('username') || adminDetails.username || '';
//     return name ? name[0].toUpperCase() : 'U';
//   }, [adminDetails.username]);

//   // Optional: you can keep this if you still use profile update from elsewhere
//   const handleUpdateProfile = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axiosInstance.put('api/v1//user/update-admin', adminDetails, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       toast.success(response.data.statusMsg || 'Profile updated successfully!', {
//         position: 'top-center',
//         autoClose: 1500
//       });

//       // persist to localStorage (fixed key name for mobile number)
//       setTimeout(() => {
//         localStorage.setItem('username', adminDetails.username);
//         localStorage.setItem('email', adminDetails.email);
//         localStorage.setItem('mobileNumber', adminDetails.mobileNum);
//       }, 1600);
//     } catch (error) {
//       toast.error(error.response?.data?.errorMessage || 'Failed to update profile', {
//         position: 'top-center'
//       });
//     }
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate('/login');
//   };

//   return (
//     <div className="admin-dashboard">
//       {/* Sidebar */}
//       <div className="sidebar">
//         <h2 className="sidebar-title">Admin Panel</h2>

//         <ul className="sidebar-menu">
//           {/* Profile navigates to /profile and renders ProfileMenu in the Outlet */}
//           <li>
//             <NavLink
//               to="/profile"
//               className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
//             >
//               <FaUserCircle />
//               <span>Profile</span>
//               {/* Small avatar bubble with initial */}
//               <span className="sidebar-avatar-initial" title={adminDetails.username || 'User'}>
//                 {avatarInitial}
//               </span>
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="/inspectors"
//               className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
//             >
//               <FaUser /> <span>Users</span>
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="/vendor-list"
//               className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
//             >
//               <FaIndustry /> <span>Vendor</span>
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="/plant-list"
//               className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
//             >
//               <FaWarehouse /> <span>Plant</span>
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="/material-list"
//               className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
//             >
//               <FaCubes /> <span>Material</span>
//             </NavLink>
//           </li>

//           <li>
//           <NavLink
//               to="/inspection-lot-list"
//               className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
//             >
//               <FaClipboardList /> <span>Inspection Lot</span>
//             </NavLink>
//           </li>
//         </ul>

//         <div className="logout-section" onClick={handleLogout} role="button" tabIndex={0}>
//           <FaSignOutAlt /> <span>Logout</span>
//         </div>
//       </div>

//       {/* Content area for child routes */}
//       <div className="main-content">
//         <Outlet />
//       </div>

//       <ToastContainer />
//     </div>
//   );
// };

// export default Layout;

import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import {
  FaClipboardList,
  FaCubes,
  FaIndustry,
  FaSignOutAlt,
  FaUser,
  FaUserCircle,
  FaWarehouse
} from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../../styles/admin.css';
import axiosInstance from '../shared/axiosInstance';

const Layout = () => {
  const [adminDetails, setAdminDetails] = useState({
    username: localStorage.getItem('username') || '',
    email: localStorage.getItem('email') || '',
    mobileNum: localStorage.getItem('mobileNumber') || ''
  });

  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  // Read role from localStorage (supports either a plain string "ROLE_USER"
  // or a JSON array like ["ROLE_USER"])
  const role = useMemo(() => {
    const raw = localStorage.getItem('roles') || '';
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed[0];
    } catch {
      // not JSON, assume plain string
    }
    return raw;
  }, []);

  const isRoleUser = role === 'ROLE_USER';
  const isRoleInspector = role === 'ROLE_INSPECTOR';

  // Visibility & disabled logic
  const hideUsers = isRoleUser;           // hide Users for ROLE_USER
  const hideMaterial = isRoleUser;        // hide Material for ROLE_USER
  const hideInspectionLot = isRoleUser;   // hide Inspection Lot for ROLE_USER
  const disableUsers = isRoleInspector;   // disable Users for ROLE_INSPECTOR

  // Derive avatar initial for sidebar (e.g., "S" for "siva")
  const avatarInitial = useMemo(() => {
    const name = localStorage.getItem('username') || adminDetails.username || '';
    return name ? name[0].toUpperCase() : 'U';
  }, [adminDetails.username]);

  // Optional: you can keep this if you still use profile update from elsewhere
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.put('api/v1//user/update-admin', adminDetails, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success(response.data.statusMsg || 'Profile updated successfully!', {
        position: 'top-center',
        autoClose: 1500
      });

      // persist to localStorage (fixed key name for mobile number)
      setTimeout(() => {
        localStorage.setItem('username', adminDetails.username);
        localStorage.setItem('email', adminDetails.email);
        localStorage.setItem('mobileNumber', adminDetails.mobileNum);
      }, 1600);
    } catch (error) {
      toast.error(error.response?.data?.errorMessage || 'Failed to update profile', {
        position: 'top-center'
      });
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="sidebar-title">{localStorage.getItem('username').concat('   DashBoard')}</h2>

        <ul className="sidebar-menu">
          {/* Profile navigates to /profile and renders ProfileMenu in the Outlet */}
          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <FaUserCircle />
              <span>Profile</span>
              {/* Small avatar bubble with initial */}
              <span className="sidebar-avatar-initial" title={adminDetails.username || 'User'}>
                {avatarInitial}
              </span>
            </NavLink>
          </li>

          {/* Users (hidden for ROLE_USER; disabled for ROLE_INSPECTOR) */}
          {!hideUsers && (
            <li>
              <NavLink
                to="/inspectors"
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''} ${disableUsers ? 'disabled' : ''}`
                }
                // Disable click navigation for inspector
                onClick={(e) => {
                  if (disableUsers) e.preventDefault();
                }}
                aria-disabled={disableUsers ? 'true' : 'false'}
                tabIndex={disableUsers ? -1 : 0}
                style={disableUsers ? { pointerEvents: 'none', opacity: 0.5 } : undefined}
              >
                <FaUser /> <span>Users</span>
              </NavLink>
            </li>
          )}

          {/* Vendor (visible for all roles unless you specify otherwise) */}
          <li>
            <NavLink
              to="/vendor-list"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <FaIndustry /> <span>Vendor</span>
            </NavLink>
          </li>

          {/* Plant (visible for all roles unless you specify otherwise) */}
          <li>
            <NavLink
              to="/plant-list"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <FaWarehouse /> <span>Plant</span>
            </NavLink>
          </li>

          {/* Material (hidden for ROLE_USER) */}
          {!hideMaterial && (
            <li>
              <NavLink
                to="/material-list"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <FaCubes /> <span>Material</span>
              </NavLink>
            </li>
          )}

          {/* Inspection Lot (hidden for ROLE_USER) */}
          {!hideInspectionLot && (
            <li>
              <NavLink
                to="/inspection-lot-list"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <FaClipboardList /> <span>Inspection Lot</span>
              </NavLink>
            </li>
          )}
        </ul>

        <div className="logout-section" onClick={handleLogout} role="button" tabIndex={0}>
          <FaSignOutAlt /> <span>Logout</span>
        </div>
      </div>

      {/* Content area for child routes */}
      <div className="main-content">
        <Outlet />
      </div>

      <ToastContainer />
    </div>
  );
};

export default Layout;
