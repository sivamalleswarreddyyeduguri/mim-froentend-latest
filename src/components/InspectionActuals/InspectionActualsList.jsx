// import React, { useState } from 'react';
// import { useParams } from 'react-router-dom';
// import EntityList from '../shared/EntityList';
// import Modal from '../shared/Modal';
// import AddInspectionActuals from './AddInspectionActuals';
// // import EditInspectionActuals from './EditInspectionActuals'; // Optional
// import '../../styles/vendor.css';

// const InspectionActualsList = ({ lotId: lotIdProp, inline = false }) => {
//   const { lotId: lotIdFromRoute } = useParams();
//   const lotId = lotIdProp ?? lotIdFromRoute;

//   const [showAddForm, setShowAddForm] = useState(false);
//   const [editActualId, setEditActualId] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);

//   const handleAdded = () => {
//     setShowAddForm(false);
//     setRefreshKey(k => k + 1);
//   };

//   const handleUpdated = () => {
//     setEditActualId(null);
//     setRefreshKey(k => k + 1);
//   };

//   if (!lotId) {
//     return <div style={{ color: '#cbd5e1' }}>Lot ID is missing.</div>;
//   }

//   return (
//     <div className={inline ? 'inline-actuals' : 'page-actuals'}>
//       {!inline && <h3>Inspection Actuals</h3>}

//       <div className="act-btn">
//         <button className="add-vendor-button" onClick={() => setShowAddForm(true)}>
//           Add Inspection Actuals
//         </button>
//       </div>

//       <EntityList
//         key={refreshKey}
//         title={inline ? '' : 'Inspection Actuals'}
//         fetchUrl="http://localhost:8020/api/v1/inspection/lot/actu"
//         queryParam={{ key: 'id', value: lotId }}
//         deleteUrl=""
//         // editUrl="/edit-inspection-actuals" // optional if you want to support navigation
//         onEdit={(actualId) => setEditActualId(actualId)} // optional
//         reactivateUrl=""
//         entityKey="charId"
//         entityName="Inspection Actual"
//         columns={[
//           { key: 'characteristicId', label: 'Characteristic ID' },
//           { key: 'characteristicDesc', label: 'Description' },
//           { key: 'upperToleranceLimit', label: 'Upper Tolerance Limit' },
//           { key: 'lowerToleranceLimit', label: 'Lower Tolerance Limit' },
//           { key: 'unitOfMeasure', label: 'Unit' },
//           { key: 'actualUtl', label: 'Actual UTL' },
//           { key: 'actualLtl', label: 'Actual LTL' }
//         ]}
//         inline={inline}
//       />

//       {/* Add Modal */}


//       {/* Optional Edit Modal */}
//       {/* <Modal
//         isOpen={!!editActualId}
//         onClose={() => setEditActualId(null)}
//         title="Edit Inspection Actual"
//         width={600}
//       >
//         <EditInspectionActuals id={editActualId} onUpdated={handleUpdated} />
//       </Modal> */}
//     </div>
//   );
// };

// export default InspectionActualsList;

import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import EntityList from '../shared/EntityList';
import '../../styles/vendor.css';

const InspectionActualsList = ({ lotId: lotIdProp, inline = false }) => {
  const { lotId: lotIdFromRoute } = useParams();
  const lotId = lotIdProp ?? lotIdFromRoute;

  const [refreshKey, setRefreshKey] = useState(0);

  if (!lotId) {
    return <div style={{ color: '#cbd5e1' }}>Lot ID is missing.</div>;
  }

  return (
    <div className={inline ? 'inline-actuals' : 'page-actuals'}>
      {/* {!inline && <h3>Inspection Actuals & Characteristics</h3>} */}

      <EntityList
        key={refreshKey}
        title=""
        fetchUrl="http://localhost:8020/api/v1/inspection/lot/actu"
        queryParam={{ key: 'id', value: lotId }}
        deleteUrl=""
        reactivateUrl=""
        entityKey="characteristicId"
        entityName="Inspection Actual"
        columns={[
          { key: 'characteristicId', label: 'Characteristic ID' },
          { key: 'characteristicDesc', label: 'Description' },
          { key: 'unitOfMeasure', label: 'Unit' },
          { key: 'upperToleranceLimit', label: 'Upper Tolerance Limit' },
          { key: 'lowerToleranceLimit', label: 'Lower Tolerance Limit' },
          { key: 'actualUtl', label: 'Actual UTL' },
          { key: 'actualLtl', label: 'Actual LTL' }
        ]}
        inline={inline}
      />
    </div>
  );
};

export default InspectionActualsList;
