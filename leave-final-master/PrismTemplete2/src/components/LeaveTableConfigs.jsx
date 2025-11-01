// LeaveTableConfigs.js - Configuration for different leave table types
import downloadIcon from '../assets/download-28.svg';
import pdfIconAsset from '../assets/doc-pdf-48.svg';

// PDF Icon SVG Component
const PdfIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.8502 0H3.41216C3.06587 0 2.78516 0.280714 2.78516 0.825429V23.5714C2.78516 23.7193 3.06587 24 3.41216 24H20.5867C20.933 24 21.2137 23.7193 21.2137 23.5714V5.562C21.2137 5.26371 21.1739 5.16771 21.1036 5.097L16.1167 0.110143C16.046 0.0398571 15.95 0 15.8502 0Z" fill="#E9E9E0"/>
    <path d="M16.0703 0.0625V5.14064H21.1485L16.0703 0.0625Z" fill="#D9D7CA"/>
    <path d="M8.36303 14.2821C8.21389 14.2821 8.07075 14.2337 7.9486 14.1424C7.50246 13.8077 7.44246 13.4352 7.47075 13.1815C7.54875 12.4838 8.41146 11.7535 10.0357 11.0095C10.6803 9.59694 11.2936 7.85651 11.6592 6.40237C11.2315 5.47151 10.8157 4.26379 11.1187 3.55537C11.225 3.30722 11.3575 3.11694 11.6047 3.03465C11.7025 3.00208 11.9493 2.96094 12.0402 2.96094C12.2562 2.96094 12.446 3.23908 12.5806 3.41051C12.707 3.57165 12.9937 3.91322 12.4207 6.32565C12.9985 7.51879 13.817 8.73422 14.6013 9.56651C15.1632 9.46494 15.6466 9.41308 16.0405 9.41308C16.7116 9.41308 17.1183 9.56951 17.2842 9.89179C17.4213 10.1584 17.3652 10.4699 17.117 10.8175C16.8783 11.1514 16.5492 11.3279 16.1656 11.3279C15.6445 11.3279 15.0376 10.9988 14.3609 10.3487C13.145 10.6028 11.7252 11.0562 10.5775 11.5581C10.2192 12.3184 9.87589 12.9308 9.55617 13.3799C9.11689 13.9949 8.73803 14.2821 8.36303 14.2821ZM9.50389 12.0852C8.58803 12.5999 8.21475 13.0229 8.18775 13.2612C8.18346 13.3007 8.17189 13.4044 8.37246 13.5578C8.43632 13.5377 8.80917 13.3675 9.50389 12.0852ZM15.3483 10.1815C15.6976 10.4502 15.7829 10.5861 16.0113 10.5861C16.1116 10.5861 16.3975 10.5818 16.5299 10.3971C16.5937 10.3075 16.6186 10.2501 16.6285 10.2192C16.5757 10.1914 16.5059 10.1348 16.1249 10.1348C15.9085 10.1352 15.6363 10.1447 15.3483 10.1815ZM12.1469 7.36065C11.8405 8.42094 11.4359 9.56565 11.0009 10.6024C11.8966 10.2548 12.8703 9.95137 13.7849 9.73665C13.2063 9.06465 12.6282 8.22551 12.1469 7.36065ZM11.8867 3.73408C11.8447 3.74822 11.3167 4.48708 11.9279 5.11237C12.3346 4.20594 11.9052 3.72808 11.8867 3.73408Z" fill="#CC4B4C"/>
    <path d="M20.5867 23.9967H3.41216C3.06587 23.9967 2.78516 23.7159 2.78516 23.3697V16.7109H21.2137V23.3697C21.2137 23.7159 20.933 23.9967 20.5867 23.9967Z" fill="#CC4B4C"/>
    <path d="M7.44938 22.7167H6.74609V18.3984H7.98809C8.17152 18.3984 8.35324 18.4276 8.53281 18.4863C8.71238 18.545 8.87352 18.6329 9.01624 18.7499C9.15895 18.8669 9.27424 19.0087 9.36209 19.1746C9.44995 19.3404 9.49409 19.5269 9.49409 19.7343C9.49409 19.9533 9.45681 20.1513 9.38266 20.3292C9.30852 20.507 9.20481 20.6566 9.07195 20.7774C8.93909 20.8983 8.77881 20.9922 8.59152 21.0586C8.40424 21.125 8.19681 21.158 7.97052 21.158H7.44895L7.44938 22.7167ZM7.44938 18.9316V20.6424H8.09395C8.17966 20.6424 8.26452 20.6279 8.34895 20.5983C8.43295 20.5692 8.51009 20.5212 8.58038 20.4547C8.65067 20.3883 8.70724 20.2957 8.75009 20.1766C8.79295 20.0574 8.81438 19.91 8.81438 19.7343C8.81438 19.664 8.80452 19.5826 8.78524 19.4913C8.76552 19.3996 8.72567 19.3117 8.66524 19.2277C8.60438 19.1437 8.51952 19.0734 8.41024 19.0169C8.30095 18.9603 8.15609 18.932 7.97652 18.932L7.44938 18.9316Z" fill="white"/>
    <path d="M13.8067 20.4376C13.8067 20.7929 13.7686 21.0967 13.6923 21.3487C13.616 21.6007 13.5196 21.8116 13.4022 21.9817C13.2847 22.1519 13.1532 22.2856 13.0066 22.3833C12.86 22.481 12.7186 22.5539 12.5819 22.6032C12.4452 22.652 12.32 22.6833 12.2069 22.697C12.0937 22.7099 12.0097 22.7167 11.9549 22.7167H10.3203V18.3984H11.621C11.9845 18.3984 12.3037 18.4563 12.5789 18.5712C12.854 18.686 13.0829 18.8399 13.2646 19.031C13.4463 19.2222 13.5817 19.4403 13.6717 19.6842C13.7617 19.9284 13.8067 20.1796 13.8067 20.4376ZM11.7209 22.2012C12.1975 22.2012 12.5412 22.049 12.752 21.7443C12.9629 21.4396 13.0683 20.9982 13.0683 20.42C13.0683 20.2404 13.0469 20.0626 13.004 19.8869C12.9607 19.7112 12.878 19.5522 12.755 19.4094C12.632 19.2667 12.4649 19.1514 12.254 19.0636C12.0432 18.9757 11.7697 18.9316 11.4337 18.9316H11.0236V22.2012H11.7209Z" fill="white"/>
    <path d="M15.541 18.9316V20.291H17.3457V20.7714H15.541V22.7167H14.8262V18.3984H17.527V18.9316H15.541Z" fill="white"/>
  </svg>
);

// Download Icon SVG Component (user-provided)
const DownloadIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M8.75 3.75C7.36929 3.75 6.25 4.86929 6.25 6.25V23.75C6.25 25.1307 7.36929 26.25 8.75 26.25H11.25C11.9404 26.25 12.5 26.8096 12.5 27.5C12.5 28.1904 11.9404 28.75 11.25 28.75H8.75C5.98858 28.75 3.75 26.5114 3.75 23.75V6.25C3.75 3.48858 5.98858 1.25 8.75 1.25H16.9936C18.4775 1.25 19.8847 1.90912 20.8347 3.04908L25.0911 8.15677C25.8399 9.05534 26.25 10.188 26.25 11.3577V23.75C26.25 26.5114 24.0114 28.75 21.25 28.75H18.75C18.0596 28.75 17.5 28.1904 17.5 27.5C17.5 26.8096 18.0596 26.25 18.75 26.25H21.25C22.6307 26.25 23.75 25.1307 23.75 23.75V12.5H21.25C18.4886 12.5 16.25 10.2614 16.25 7.5V3.75H8.75ZM23.1706 9.75723C23.2352 9.83483 23.2948 9.91592 23.3492 10H21.25C19.8693 10 18.75 8.88071 18.75 7.5V4.47093C18.8073 4.5275 18.8621 4.58707 18.9141 4.64954L23.1706 9.75723Z" fill="#37ABDF"/>
    <path d="M17.7055 25.5176L15.8305 27.1843C15.3568 27.6052 14.6432 27.6052 14.1695 27.1843L12.2945 25.5176C11.7786 25.0589 11.7321 24.2689 12.1907 23.7529C12.592 23.3015 13.2469 23.2094 13.75 23.5005V17.5C13.75 16.8096 14.3096 16.25 15 16.25C15.6904 16.25 16.25 16.8096 16.25 17.5V23.5005C16.7531 23.2094 17.408 23.3015 17.8093 23.7529C18.2679 24.2689 18.2214 25.0589 17.7055 25.5176Z" fill="#37ABDF"/>
  </svg>
);

// Render function for attachment column with PDF icon
const renderAttachment = (value, row) => {
  if (value && value.includes('.pdf')) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <PdfIcon />
        <span>{value}</span>
        <DownloadIcon />
      </div>
    );
  }
  return value;
};

// Table configurations for different routes
export const TABLE_CONFIGS = {
  // Route 1 & 2 - Basic leave table with Applied Date
  route1: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'appliedDate', label: 'Applied Date', className: 'appliedDateCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'CL',
        appliedDate: '30-June-2025',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        noOfDays: 4
      },
      {
        id: 2,
        leaveType: 'SL',
        appliedDate: '30-June-2025',
        leaveFrom: '08-May-2025',
        leaveTo: '14-May-2025',
        noOfDays: 5
      },
      {
        id: 3,
        leaveType: 'PL',
        appliedDate: '30-June-2025',
        leaveFrom: '15-May-2025',
        leaveTo: '15-May-2025',
        noOfDays: 1
      }
    ]
  },

  // Route 3 - Comp Off
  route3: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'RefDate', label: 'Ref Date', className: 'refDateCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Comp Off',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        RefDate: '30-June-2025',
        noOfDays: 4
      }
    ]
  },

  // Route 4 - Restricted Holiday
  route4: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'HolidayList', label: 'Holiday List', className: 'holidayListCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Restricted Holiday',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        HolidayList: 'Vara Mahalakshmi Vrata',
        noOfDays: 4
      }
    ]
  },

  // Route 5 - Bereavement Leave with Relation
  route5: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'Relation', label: 'Relation', className: 'relationCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Bereavement Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        Relation: 'Father',
        noOfDays: 4
      }
    ]
  },

  // Route 6 - Simple leave without extra columns
  route6: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Paternity Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        noOfDays: 4
      }
    ]
  },

  // Route 7 - Leave with Sub Categories
  route7: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'SubCategories', label: 'Sub Categories', className: 'subCategoriesCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Special Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        SubCategories: 'Marriage Leave',
        noOfDays: 4
      }
    ]
  },

  // Route 8 - Training/Course Leave with multiple columns
  route8: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'SubCategories', label: 'Sub Categories', className: 'subCategoriesCol' },
      { key: 'Duration', label: 'Duration', className: 'durationCol' },
      { key: 'ProgramName', label: 'Program Name', className: 'programNameCol' },
      { key: 'Institute', label: 'Institute', className: 'instituteCol' },
      { key: 'CourseCommencement', label: 'Course Commencement', className: 'courseCommencementCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Training Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        SubCategories: 'Technical Training',
        Duration: '5 days',
        ProgramName: 'Advanced React Development',
        Institute: 'Tech Institute',
        CourseCommencement: '02-May-2025'
      }
    ]
  },

  // Route 9 - Maternity Leave with Attachment
  route9: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'SubCategories', label: 'Sub Categories', className: 'subCategoriesCol' },
      { key: 'ExpectedDeliveryDate', label: 'Expected Delivery Date', className: 'expectedDeliveryDateCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' },
      { key: 'Attrachment', label: 'Attachment', className: 'attachmentCol', render: renderAttachment }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Compassionate Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        SubCategories: 'Maternity Leave Off',
        ExpectedDeliveryDate: '07-May-2025',
        noOfDays: 4,
        Attrachment: 'file.pdf'
      }
    ]
  },

  // Route 10 - Uses same as route 5 (Bereavement)
  route10: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'Relation', label: 'Relation', className: 'relationCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Bereavement Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        Relation: 'Father',
        noOfDays: 4
      }
    ]
  },

  // Route 11 - Uses same as route 8 (Training)
  route11: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'SubCategories', label: 'Sub Categories', className: 'subCategoriesCol' },
      { key: 'Duration', label: 'Duration', className: 'durationCol' },
      { key: 'ProgramName', label: 'Program Name', className: 'programNameCol' },
      { key: 'Institute', label: 'Institute', className: 'instituteCol' },
      { key: 'CourseCommencement', label: 'Course Commencement', className: 'courseCommencementCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Training Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        SubCategories: 'Technical Training',
        Duration: '5 days',
        ProgramName: 'Advanced React Development',
        Institute: 'Tech Institute',
        CourseCommencement: '02-May-2025'
      }
    ]
  },

  // Route 12 - Uses same as route 9 but with Date of Birth instead of Expected Delivery Date
  route12: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'DateOfBirth', label: 'Date of Birth', className: 'dateOfBirthCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Compassionate Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '07-May-2025',
        DateOfBirth: '07-May-2025',
        noOfDays: 4
      }
    ]
  },

  // Route 13 - Custom route placeholder (user will provide data)
  route13: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'DateOfBirth', label: 'Date of Birth', className: 'dateOfBirthCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Paternity Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '03-Aug-2025',
        DateOfBirth: '03-Dec-2025',
        noOfDays: 10
      }
    ]
  },

  // Route 14 - Custom route placeholder (user will provide data)
  route14: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'clForMonth', label: 'CL for Month', className: 'clForMonthCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Special Leave for Women',
        leaveFrom: '02-May-2025',
        leaveTo: '03-Aug-2025',
        clForMonth: 'March'
      }
    ]
  },

  // Route 15 - Custom route placeholder (restored original attachment columns/data)
  route15: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' },
      { key: 'Attrachment', label: 'Attachment', className: 'attachmentCol', render: renderAttachment }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Maternity Extension',
        leaveFrom: '02-May-2025',
        leaveTo: '03-May-2025',
        noOfDays: 30,
        Attrachment: 'file.pdf'
      }
    ]
  },

  // Medical Leave - HR and Manager (Workflow 1 & 2)
  medicalLeave: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'appliedDate', label: 'Applied Date', className: 'appliedDateCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'refDate', label: 'Ref Date', className: 'refDateCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Medical Leave',
        appliedDate: '30-June-2025',
        leaveFrom: '18-Aug-2025',
        leaveTo: '20-Oct-2025',
        refDate: '16-Aug-2025',
        noOfDays: 60
      }
    ]
  },

  // Maternity Leave - HR and Manager (Workflow 3 & 4)
  maternityLeave: {
    columns: [
      { key: 'leaveType', label: 'Leave Type', className: 'leaveTypeCol' },
      { key: 'leaveFrom', label: 'Leave From', className: 'leaveFromCol' },
      { key: 'leaveTo', label: 'Leave To', className: 'leaveToCol' },
      { key: 'noOfDays', label: 'No of Days', className: 'noOfDaysCol' },
      { key: 'refDate', label: 'Ref Date', className: 'refDateCol' },
      { key: 'expectedDeliveryDate', label: 'Expected Date of Delivery', className: 'expectedDeliveryDateCol' }
    ],
    defaultData: [
      {
        id: 1,
        leaveType: 'Maternity Leave',
        leaveFrom: '02-May-2025',
        leaveTo: '15-Aug-2025',
        noOfDays: 182,
        refDate: '10-Aug-2025',
        expectedDeliveryDate: '16-Oct-2025'
      }
    ]
  }
};

// Function to get table config by route
export const getTableConfig = (route) => {
  return TABLE_CONFIGS[`route${route}`] || TABLE_CONFIGS.route1;
};