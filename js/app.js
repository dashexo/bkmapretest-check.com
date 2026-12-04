/* ==========================================================================
   BAANKRUMOD PRE-TEST 2027 — Application Logic (Vanilla JS)
   CSV Loader | Fast Search | OMR SVG Guide | A4/A5 Print | Hidden Admin Mode
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Constants & Configuration
     ------------------------------------------------------------------------ */
  const DEFAULT_CSV_URL = 'data/students.csv';
  const STORAGE_KEY_CSV = 'bkma_pretest_2027_csv_text';
  const STORAGE_KEY_META = 'bkma_pretest_2027_csv_meta';
  const ADMIN_QUERY_KEY = 'admin';
  const ADMIN_QUERY_VALUE = 'bkma2027';
  const MAX_LIST_RESULTS = 30;

  const EXAM_DATE_FULL = 'วันพฤหัสบดีที่ 10 ธันวาคม 2569 (10 ธ.ค. 69)';
  const EXAM_DATE_SHORT = 'พฤ. 10 ธ.ค. 69';
  const VENUE_ONSITE_NAME = 'MCC Hall ชั้น 4 The Mall Ngamwongwan';
  const VENUE_ONSITE_NOTE = 'แต่งกายชุดนักเรียน · ห้องประชุมใหญ่ Free Seating · สแกนบัตรจอดรถฟรี 12 ชม. (11.00–19.00 น.)';
  const VENUE_ONSITE_MAP_URL = 'https://www.google.com/maps/search/?api=1&query=MCC+Hall+The+Mall+Lifestore+Ngamwongwan';
  const VENUE_ONLINE_NAME = 'จัดส่งข้อสอบให้ในไลน์กลุ่มสอบ PRE-TEST';
  const VENUE_ONLINE_NOTE = 'ไม่ต้องเดินทางมาสนามสอบ · จัดส่งข้อสอบก่อนเวลาสอบ 5 - 10 นาที ในไลน์กลุ่มสอบ PRE-TEST';

  const OFFICIAL_ONSITE_RULES = [
    { no: '1', title: 'จำรหัสประจำตัวผู้สอบ', detail: 'เช็กได้ที่ https://bkmapretest-check.com/' },
    { no: '2', title: 'แต่งกายชุดนักเรียน', detail: 'สวมชุดนักเรียนให้เรียบร้อยในวันสอบ' },
    { no: '3', title: 'สถานที่สอบ', detail: 'MCC Hall ชั้น 4 The Mall Ngamwongwan' },
    { no: '4', title: 'เวลาในการลงทะเบียน', detail: 'ป.4–ป.6 เวลา 09.45–10.30 น. · ม.1–ม.3 เวลา 15.00–15.30 น.' },
    { no: '5', title: 'เวลาในการสอบ', detail: 'ป.4–ป.6 เวลา 11.00–14.30 น. · ม.1–ม.3 เวลา 15.30–19.30 น.' },
    { no: '6', title: 'เตรียมอุปกรณ์การสอบให้ครบถ้วน', detail: 'ได้แก่ ปากกา ดินสอ 2B ยางลบ' },
    { no: '7', title: 'นำโทรศัพท์มือถือ นาฬิกา เข้าห้องสอบได้', detail: 'โดยปิดสัญญาณและปิดเสียงขณะสอบ' },
    { no: '8', title: 'ไม่นำสิ่งของมีค่าเข้าห้องสอบ', detail: 'หากนำมาต้องสามารถรับผิดชอบเองได้' },
    { no: '9', title: 'มีของว่างและเครื่องดื่มเตรียมให้น้องระหว่างสอบ', detail: 'แนะนำให้ทานอาหารมาก่อนเข้าร่วมกิจกรรม' },
    { no: '10', title: 'ภายหน้างานมีบูธกิจกรรมมากมาย', detail: 'สามารถร่วมชมบูธและกิจกรรมบริเวณหน้างานได้' },
    { no: '11', title: 'ไม่อนุญาตให้ผู้ปกครองเข้าห้องสอบ', detail: 'สามารถชมบูธกิจกรรมหรือรอน้องๆ ได้บริเวณหน้างาน' },
    { no: '12', title: 'สแกนบัตรจอดรถได้ที่หน้างาน', detail: 'เริ่มสแกนได้ตั้งแต่เวลา 11.00–19.00 น. (จอดฟรี 12 ชม.)' }
  ];

  const OFFICIAL_ONLINE_RULES = [
    { no: '1', title: 'จำรหัสประจำตัวผู้สอบ 6 หลัก', detail: 'ตรวจสอบได้ที่ https://bkmapretest-check.com/ และกรอกให้ตรงกับบัตรนี้ทุกครั้ง' },
    { no: '2', title: 'ช่องทางรับข้อสอบออนไลน์', detail: 'จัดส่งข้อสอบให้ในไลน์กลุ่มสอบ PRE-TEST ก่อนเวลาสอบ 5–10 นาที' },
    { no: '3', title: 'เวลาในการสอบออนไลน์ (ประถมปลาย)', detail: 'ระดับชั้น ป.4–ป.6 เวลาสอบ 11.00–14.30 น.' },
    { no: '4', title: 'เวลาในการสอบออนไลน์ (มัธยมต้น)', detail: 'ระดับชั้น ม.1–ม.3 เวลาสอบ 15.00–18.30 น.' },
    { no: '5', title: 'เตรียมอุปกรณ์และอินเทอร์เน็ตให้พร้อม', detail: 'ชาร์จแบตเตอรี่ให้เต็ม พร้อมปากกา ดินสอ 2B ยางลบ และกระดาษทด' },
    { no: '6', title: 'ช่องทางติดต่อสอบถามระหว่างสอบ', detail: 'หากพบปัญหาการใช้งานติดต่อ LINE: @bkma หรือโทร 099 195 5939, 092 716 1434' }
  ];

  const DIGIT_COLORS = ['#004AAD', '#00738C', '#B87D14', '#072448', '#072448', '#072448'];

  const LEVEL_ORDER = ['ป.4', 'ป.5', 'ป.6', 'ม.1', 'ม.2', 'ม.3'];

  /* Fallback sample dataset used ONLY when opened directly via file:// where browsers block fetch() */
  const FALLBACK_SAMPLE_CSV = [
    'รหัสสอบ 6 หลัก,คำนำหน้า,ชื่อจริง,นามสกุล,ชื่อ-นามสกุล (EN),ระดับชั้น,รูปแบบการสอบ',
    '141001,ด.ช.,กฤติน,วัฒนกุล,KRITTIN WATTANAKUL,ป.4,On-site',
    '151012,ด.ญ.,ณัชชา,ศิริประภา,NATCHA SIRIPRAPA,ป.5,On-site',
    '161045,ด.ช.,ธนภัทร,เจริญสุข,THANAPAT CHAROENSUK,ป.6,On-site',
    '162008,ด.ญ.,พิมพ์ชนก,สุวรรณรัตน์,PIMCHANOK SUWANNARAT,ป.6,Online',
    '211003,ด.ช.,ปวริศ,อัครเดช,PAWARIT AKKHARADECH,ม.1,On-site',
    '221019,ด.ญ.,สิรินดา,พงศ์ไพบูลย์,SIRINDA PONGPAIBOON,ม.2,On-site',
    '231072,นาย,ภควัต,กิตติธำรง,PHAKAWAT KITTITHAMRONG,ม.3,On-site',
    '232015,น.ส.,กัญญาวีร์,เลิศปัญญา,KANYAWEE LERTPANYA,ม.3,Online'
  ].join('\n');

  /* Inline Lucide SVG Helper Paths */
  const ICONS = {
    searchX: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    users: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    chevronRight: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    chevronLeft: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    hash: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg>',
    copy: '<svg class="icon icon-xs" viewBox="0 0 24 24" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg class="icon icon-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    calendar: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    calendarIos: '<svg class="icon-ios" viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    sunIos: '<svg class="icon-ios" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    clock: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    clockIos: '<svg class="icon-ios" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    mapPin: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    mapPinIos: '<svg class="icon-ios" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    laptop: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>',
    laptopIos: '<svg class="icon-ios" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>',
    eye: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    printer: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>',
    scissors: '<svg class="icon icon-xs" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>',
    checkSquare: '<svg class="icon icon-xs" viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>',
    externalLink: '<svg class="icon icon-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    mapPinXs: '<svg class="icon icon-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    download: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    loader: '<svg class="icon icon-sm icon-spin" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
    xCircle: '<svg class="icon icon-xs" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
    ban: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg>',
    arrowLeftRight: '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>'
  };

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  const state = {
    students: [],
    dataSource: 'default',
    dataMeta: { name: 'data/students.csv (ค่าเริ่มต้น)', updatedAt: '' },
    selectedLevel: 'ALL',
    searchQuery: '',
    currentMatches: [],
    selectedStudent: null,
    fromMatchList: false,
    previewSize: 'a4',
    debounceTimer: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const els = {
    navbar: document.getElementById('site-navbar'),
    brandHomeLink: document.getElementById('brand-home-link'),
    searchForm: document.getElementById('search-form'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    searchStatusText: document.getElementById('search-status-text'),
    levelTabsWrap: document.getElementById('level-tabs'),
    levelTabsIndicator: document.getElementById('level-tabs-indicator'),
    levelTabs: document.querySelectorAll('.level-tab'),
    resultsSection: document.getElementById('results-section'),

    previewModal: document.getElementById('preview-modal'),
    closePreviewBtn: document.getElementById('close-preview-btn'),
    cancelPreviewBtn: document.getElementById('cancel-preview-btn'),
    inappBrowserTip: document.getElementById('inapp-browser-tip'),
    sharePdfBtn: document.getElementById('share-pdf-btn'),
    sharePdfLabel: document.getElementById('share-pdf-label'),
    downloadPdfBtn: document.getElementById('download-pdf-btn'),
    downloadPdfLabel: document.getElementById('download-pdf-label'),
    confirmPrintBtn: document.getElementById('confirm-print-btn'),
    confirmPrintLabel: document.getElementById('confirm-print-label'),
    modalCardPreview: document.getElementById('modal-card-preview'),
    sizeTabs: document.querySelectorAll('.size-tab'),

    adminModal: document.getElementById('admin-modal'),
    closeAdminBtn: document.getElementById('close-admin-btn'),
    adminSourceName: document.getElementById('admin-source-name'),
    adminSourceBadge: document.getElementById('admin-source-badge'),
    statTotal: document.getElementById('stat-total'),
    statPrimary: document.getElementById('stat-primary'),
    statSecondary: document.getElementById('stat-secondary'),
    statOnsite: document.getElementById('stat-onsite'),
    statOnline: document.getElementById('stat-online'),
    adminGroupTbody: document.getElementById('admin-group-tbody'),
    adminDropzone: document.getElementById('admin-dropzone'),
    adminCsvInput: document.getElementById('admin-csv-input'),
    adminFeedback: document.getElementById('admin-feedback'),
    downloadTemplateBtn: document.getElementById('download-template-btn'),
    resetDefaultBtn: document.getElementById('reset-default-btn'),

    printArea: document.getElementById('print-area')
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(value) {
    return String(value == null ? '' : value)
      .trim()
      .replace(/\s+/g, ' ')
      .toLowerCase();
  }

  /* RFC-4180 Compliant CSV Parser (Handles UTF-8 BOM, Quotes, CRLF/LF) */
  function parseCsvText(rawText) {
    const text = String(rawText || '').replace(/^\uFEFF/, '');
    const rows = [];
    let currentRow = [];
    let currentField = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      const next = text[i + 1];

      if (inQuotes) {
        if (ch === '"' && next === '"') {
          currentField += '"';
          i += 1;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          currentField += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        currentRow.push(currentField.trim());
        currentField = '';
      } else if (ch === '\r' && next === '\n') {
        currentRow.push(currentField.trim());
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
        i += 1;
      } else if (ch === '\n' || ch === '\r') {
        currentRow.push(currentField.trim());
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else {
        currentField += ch;
      }
    }

    if (currentField.length > 0 || currentRow.length > 0) {
      currentRow.push(currentField.trim());
      rows.push(currentRow);
    }

    return rows.filter(function (row) {
      return row.some(function (cell) {
        return cell.length > 0;
      });
    });
  }

  /* Convert Parsed CSV Rows to Normalized Student Objects */
  function mapRowsToStudents(rows) {
    if (!rows || rows.length < 2) {
      return [];
    }

    const header = rows[0].map(function (col) {
      return col.replace(/^\uFEFF/, '').trim();
    });

    function findCol(candidates, fallbackIndex) {
      for (let i = 0; i < candidates.length; i += 1) {
        const idx = header.findIndex(function (h) {
          return h.toLowerCase() === candidates[i].toLowerCase() ||
            h.toLowerCase().includes(candidates[i].toLowerCase());
        });
        if (idx !== -1) {
          return idx;
        }
      }
      return fallbackIndex;
    }

    function findOptionalCol(exactCandidates, includeCandidates, excludeIndices) {
      const excluded = excludeIndices || [];
      for (let i = 0; i < exactCandidates.length; i += 1) {
        const idx = header.findIndex(function (h, hIdx) {
          return excluded.indexOf(hIdx) === -1 && h.toLowerCase() === exactCandidates[i].toLowerCase();
        });
        if (idx !== -1) {
          return idx;
        }
      }
      for (let i = 0; i < includeCandidates.length; i += 1) {
        const idx = header.findIndex(function (h, hIdx) {
          return excluded.indexOf(hIdx) === -1 && h.toLowerCase().includes(includeCandidates[i].toLowerCase());
        });
        if (idx !== -1) {
          return idx;
        }
      }
      return -1;
    }

    function parseStudentStatus(rawStatus, rawNote, currentCode) {
      const statusText = String(rawStatus || '').trim();
      const statusNote = String(rawNote || '').trim();
      const lowerStatus = normalizeText(statusText);
      const rawNoteCodes = statusNote.match(/\b\d{6}\b/g) || [];
      const previousCodes = [];
      for (let i = 0; i < rawNoteCodes.length; i += 1) {
        if (rawNoteCodes[i] !== currentCode && previousCodes.indexOf(rawNoteCodes[i]) === -1) {
          previousCodes.push(rawNoteCodes[i]);
        }
      }

      if (
        statusText.includes('สละสิทธิ์') ||
        statusText.includes('ยกเลิก') ||
        statusText.includes('ดึงรายชื่อออก') ||
        lowerStatus === 'withdrawn' ||
        lowerStatus === 'cancelled' ||
        lowerStatus === 'canceled'
      ) {
        return {
          status: 'withdrawn',
          statusLabel: 'สละสิทธิ์',
          statusNote: statusNote,
          transferNote: '',
          previousCodes: previousCodes,
          isWithdrawn: true,
          isTransferred: false,
          isLevelChanged: false
        };
      }

      if (
        statusText.includes('ระดับชั้น') ||
        statusText.includes('แก้ชั้น') ||
        statusText.includes('เปลี่ยนชั้น') ||
        statusText.includes('ย้ายชั้น') ||
        statusText.includes('ผิดระดับ') ||
        lowerStatus === 'level_changed' ||
        lowerStatus === 'grade_changed' ||
        (statusNote.includes('แก้ไขจาก') && statusNote.includes('ระดับชั้น')) ||
        statusNote.indexOf('เปลี่ยนระดับชั้น') === 0 ||
        statusNote.indexOf('เปลี่ยนจาก') === 0
      ) {
        return {
          status: 'transferred',
          statusLabel: 'เปลี่ยนระดับชั้น',
          statusNote: statusNote,
          transferNote: statusNote || 'เปลี่ยนระดับชั้นการสอบแล้ว',
          previousCodes: previousCodes,
          isWithdrawn: false,
          isTransferred: true,
          isLevelChanged: true
        };
      }

      if (
        statusText.includes('ย้าย') ||
        statusText.includes('เปลี่ยนรูปแบบ') ||
        lowerStatus === 'transferred' ||
        lowerStatus === 'moved' ||
        statusNote.indexOf('ย้ายมาจาก') === 0 ||
        statusNote.indexOf('ย้ายจาก') === 0
      ) {
        return {
          status: 'transferred',
          statusLabel: 'ย้ายรูปแบบ',
          statusNote: statusNote,
          transferNote: statusNote || 'ย้ายรูปแบบการสอบแล้ว',
          previousCodes: previousCodes,
          isWithdrawn: false,
          isTransferred: true,
          isLevelChanged: false
        };
      }

      return {
        status: 'normal',
        statusLabel: 'ปกติ',
        statusNote: statusNote,
        transferNote: '',
        previousCodes: previousCodes,
        isWithdrawn: false,
        isTransferred: false,
        isLevelChanged: false
      };
    }

    const idxCode = findCol(['รหัสสอบ 6 หลัก', 'รหัสสอบ', 'exam_id', 'code'], 0);
    const idxPrefix = findCol(['คำนำหน้า', 'prefix', 'title'], 1);
    const idxFirst = findCol(['ชื่อจริง', 'ชื่อ', 'first_name'], 2);
    const idxLast = findCol(['นามสกุล', 'last_name'], 3);
    const idxEn = findCol(['ชื่อ-นามสกุล (EN)', 'ชื่อ-นามสกุล', 'english', 'en'], 4);
    const idxLevel = findCol(['ระดับชั้น', 'ชั้น', 'grade', 'level'], 5);
    const idxMode = findCol(['รูปแบบการสอบ', 'รูปแบบ', 'mode', 'format'], 6);
    const baseCols = [idxCode, idxPrefix, idxFirst, idxLast, idxEn, idxLevel, idxMode];
    const idxStatusNote = findOptionalCol(
      ['หมายเหตุสถานะ', 'status_note', 'status note', 'remark'],
      ['หมายเหตุ', 'note', 'remark'],
      baseCols
    );
    const idxStatus = findOptionalCol(
      ['สถานะ', 'status'],
      ['สถานะ', 'status'],
      baseCols.concat(idxStatusNote !== -1 ? [idxStatusNote] : [])
    );

    const students = [];

    for (let r = 1; r < rows.length; r += 1) {
      const row = rows[r];
      const rawCode = (row[idxCode] || '').replace(/\D/g, '');
      if (!rawCode) {
        continue;
      }

      const code = rawCode.padStart(6, '0').slice(0, 6);
      const prefix = (row[idxPrefix] || '').trim();
      const firstName = (row[idxFirst] || '').trim();
      const lastName = (row[idxLast] || '').trim();
      const nameEn = (row[idxEn] || '').trim();
      const decoded = decodeExamCode(code, row[idxLevel], row[idxMode]);
      const fullNameTh = [prefix, firstName, lastName].filter(Boolean).join(' ').replace(/\s+/g, ' ');
      const compactTh = (prefix + firstName + lastName).replace(/\s+/g, '');
      const rawStatus = idxStatus !== -1 ? row[idxStatus] : '';
      const rawStatusNote = idxStatusNote !== -1 ? row[idxStatusNote] : '';
      const statusInfo = parseStudentStatus(rawStatus, rawStatusNote, code);

      students.push({
        code: code,
        prefix: prefix,
        firstName: firstName,
        lastName: lastName,
        fullNameTh: fullNameTh,
        nameEn: nameEn,
        level: decoded.level,
        mode: decoded.mode,
        status: statusInfo.status,
        statusLabel: statusInfo.statusLabel,
        statusNote: statusInfo.statusNote,
        transferNote: statusInfo.transferNote,
        previousCodes: statusInfo.previousCodes,
        isWithdrawn: statusInfo.isWithdrawn,
        isTransferred: statusInfo.isTransferred,
        isLevelChanged: statusInfo.isLevelChanged,
        decoded: decoded,
        _searchIndex: normalizeText([
          code,
          prefix,
          firstName,
          lastName,
          fullNameTh,
          compactTh,
          nameEn,
          decoded.level,
          decoded.mode,
          statusInfo.statusNote
        ].join(' '))
      });
    }

    return students;
  }

  /* Decode 6-Digit Exam Code & Automatically Map Real Exam Venue/Schedule */
  function decodeExamCode(code, csvLevel, csvMode) {
    const cleanCode = String(code || '').replace(/\D/g, '').padStart(6, '0').slice(0, 6);
    const d1 = cleanCode[0];
    const d2 = cleanCode[1];
    const d3 = cleanCode[2];
    const seatNo = cleanCode.slice(3, 6);

    const isPrimary = d1 === '1';
    const isSecondary = d1 === '2';
    const stageLabel = isPrimary ? 'ประถมปลาย' : isSecondary ? 'มัธยมต้น' : 'ไม่ระบุช่วงชั้น';

    let levelFromCode = '';
    if (d1 === '1' && ['4', '5', '6'].includes(d2)) {
      levelFromCode = 'ป.' + d2;
    } else if (d1 === '2' && ['1', '2', '3'].includes(d2)) {
      levelFromCode = 'ม.' + d2;
    }

    const level = (csvLevel && csvLevel.trim()) ? csvLevel.trim() : (levelFromCode || 'ไม่ระบุ');

    let isOnline = d3 === '2';
    if (d3 !== '1' && d3 !== '2' && csvMode) {
      isOnline = normalizeText(csvMode).includes('online');
    }
    const mode = isOnline ? 'Online' : 'On-site';

    let roundName = '';
    let roundShort = '';
    let examTime = '';
    let registerTime = '';
    let reviewTime = '';
    let venueName = '';
    let venueNote = '';
    let timetable = [];
    let a4Timetable = [];

    if (isOnline) {
      const onlineTime = isPrimary ? '11.00 - 14.30 น.' : '15.00 - 18.30 น.';
      roundName = 'รูปแบบออนไลน์ (Online · ' + stageLabel + ')';
      roundShort = 'Online · ' + stageLabel;
      examTime = onlineTime;
      registerTime = 'จัดส่งข้อสอบก่อนเวลาสอบ 5 - 10 นาที';
      reviewTime = 'ติดตามรายละเอียดและประกาศผลผ่านไลน์กลุ่มสอบ PRE-TEST';
      venueName = VENUE_ONLINE_NAME;
      venueNote = VENUE_ONLINE_NOTE;
      timetable = [
        { time: 'ก่อนสอบ 5–10 นาที', detail: 'จัดส่งข้อสอบให้ในไลน์กลุ่มสอบ PRE-TEST' },
        { time: onlineTime, detail: 'ทำข้อสอบออนไลน์ BAANKRUMOD PRE-TEST 2027 (' + stageLabel + ')' },
        { time: 'หลังสอบเสร็จ', detail: 'ติดตามเฉลยแนวข้อสอบและประกาศผลทาง LINE @bkma' }
      ];
      a4Timetable = [
        { time: 'ก่อนสอบ 5–10 นาที', detail: 'จัดส่งข้อสอบให้ในไลน์กลุ่มสอบ PRE-TEST' },
        { time: onlineTime, detail: 'ทำข้อสอบออนไลน์ BAANKRUMOD PRE-TEST 2027 (' + stageLabel + ')' },
        { time: 'ก่อนส่งคำตอบ', detail: 'ตรวจสอบรหัสประจำตัวผู้สอบ 6 หลักให้ตรงกับบัตรนี้ทุกครั้ง' },
        { time: 'หลังสอบเสร็จ', detail: 'ติดตามเฉลยแนวข้อสอบและประกาศผลทาง LINE @bkma' }
      ];
    } else if (isPrimary) {
      roundName = 'รอบเช้า (ป.4–ป.6 · On-site)';
      roundShort = 'รอบเช้า (ป.4–ป.6)';
      examTime = '11.00 - 14.30 น.';
      registerTime = 'ลงทะเบียน 09.45 - 10.30 น.';
      reviewTime = 'สแกนบัตรจอดรถฟรี 12 ชม. (11.00 - 19.00 น.)';
      venueName = VENUE_ONSITE_NAME;
      venueNote = VENUE_ONSITE_NOTE;
      timetable = [
        { time: '09.45 - 10.30 น.', detail: 'ลงทะเบียนเข้างาน (MCC Hall ชั้น 4 The Mall Ngamwongwan)' },
        { time: '11.00 - 14.30 น.', detail: 'ทำข้อสอบ BAANKRUMOD PRE-TEST 2027 รอบเช้า (ป.4–ป.6)' },
        { time: '11.00 - 19.00 น.', detail: 'สแกนบัตรจอดรถได้ที่หน้างาน (จอดฟรี 12 ชม.)' }
      ];
      a4Timetable = [
        { time: '09.45 - 10.30 น.', detail: 'ลงทะเบียนเข้างาน (MCC Hall ชั้น 4 The Mall Ngamwongwan)' },
        { time: '11.00 - 14.30 น.', detail: 'ทำข้อสอบ BAANKRUMOD PRE-TEST 2027 รอบเช้า (ป.4–ป.6)' },
        { time: 'ระหว่างสอบ', detail: 'มีของว่างและเครื่องดื่มเตรียมให้น้อง (แนะนำทานอาหารมาก่อน)' },
        { time: '11.00 - 19.00 น.', detail: 'สแกนบัตรจอดรถได้ที่หน้างาน (จอดฟรี 12 ชม.)' }
      ];
    } else {
      roundName = 'รอบบ่าย (ม.1–ม.3 · On-site)';
      roundShort = 'รอบบ่าย (ม.1–ม.3)';
      examTime = '15.30 - 19.30 น.';
      registerTime = 'ลงทะเบียน 15.00 - 15.30 น.';
      reviewTime = 'สแกนบัตรจอดรถฟรี 12 ชม. (11.00 - 19.00 น.)';
      venueName = VENUE_ONSITE_NAME;
      venueNote = VENUE_ONSITE_NOTE;
      timetable = [
        { time: '15.00 - 15.30 น.', detail: 'ลงทะเบียนเข้างาน (MCC Hall ชั้น 4 The Mall Ngamwongwan)' },
        { time: '15.30 - 19.30 น.', detail: 'ทำข้อสอบ BAANKRUMOD PRE-TEST 2027 รอบบ่าย (ม.1–ม.3)' },
        { time: '11.00 - 19.00 น.', detail: 'สแกนบัตรจอดรถได้ที่หน้างาน (จอดฟรี 12 ชม.)' }
      ];
      a4Timetable = [
        { time: '15.00 - 15.30 น.', detail: 'ลงทะเบียนเข้างาน (MCC Hall ชั้น 4 The Mall Ngamwongwan)' },
        { time: '15.30 - 19.30 น.', detail: 'ทำข้อสอบ BAANKRUMOD PRE-TEST 2027 รอบบ่าย (ม.1–ม.3)' },
        { time: 'ระหว่างสอบ', detail: 'มีของว่างและเครื่องดื่มเตรียมให้น้อง (แนะนำทานอาหารมาก่อน)' },
        { time: '11.00 - 19.00 น.', detail: 'สแกนบัตรจอดรถได้ที่หน้างาน (จอดฟรี 12 ชม.)' }
      ];
    }

    return {
      digits: cleanCode.split(''),
      d1: d1,
      d2: d2,
      d3: d3,
      seatNo: seatNo,
      isPrimary: isPrimary,
      isSecondary: isSecondary,
      isOnline: isOnline,
      stageLabel: stageLabel,
      level: level,
      mode: mode,
      roundName: roundName,
      roundShort: roundShort,
      examDateFull: EXAM_DATE_FULL,
      examDateShort: EXAM_DATE_SHORT,
      examTime: examTime,
      registerTime: registerTime,
      reviewTime: reviewTime,
      venueName: venueName,
      venueNote: venueNote,
      dressCode: isOnline ? 'สอบออนไลน์ที่บ้าน' : 'แต่งกายชุดนักเรียน',
      timetable: timetable,
      a4Timetable: a4Timetable,
      officialRules: isOnline ? OFFICIAL_ONLINE_RULES : OFFICIAL_ONSITE_RULES
    };
  }

  /* ------------------------------------------------------------------------
     Data Loading (localStorage Override or data/students.csv)
     ------------------------------------------------------------------------ */
  async function loadInitialData() {
    try {
      const savedCsv = localStorage.getItem(STORAGE_KEY_CSV);
      const savedMetaRaw = localStorage.getItem(STORAGE_KEY_META);
      if (savedCsv) {
        const parsed = mapRowsToStudents(parseCsvText(savedCsv));
        if (parsed.length > 0) {
          state.students = parsed;
          state.dataSource = 'custom';
          try {
            state.dataMeta = savedMetaRaw ? JSON.parse(savedMetaRaw) : { name: 'ไฟล์ที่อัปโหลด (localStorage)', updatedAt: '' };
          } catch (err) {
            state.dataMeta = { name: 'ไฟล์ที่อัปโหลด (localStorage)', updatedAt: '' };
          }
          updateSearchReadyStatus();
          updateAdminDashboard();
          return;
        }
      }
    } catch (err) {
      /* Ignore storage access errors in restricted private browsing */
    }

    await loadDefaultCsv();
  }

  async function loadDefaultCsv() {
    try {
      const response = await fetch(DEFAULT_CSV_URL);
      if (!response.ok) {
        throw new Error('HTTP ' + response.status);
      }
      const csvText = await response.text();
      const parsed = mapRowsToStudents(parseCsvText(csvText));
      state.students = parsed;
      state.dataSource = 'default';
      state.dataMeta = { name: 'data/students.csv (ค่าเริ่มต้น)', updatedAt: '' };
      updateSearchReadyStatus();
      updateAdminDashboard();
    } catch (err) {
      /* Fallback when opened directly via file:// (browsers block fetch on local file URLs) */
      const fallbackParsed = mapRowsToStudents(parseCsvText(FALLBACK_SAMPLE_CSV));
      state.students = fallbackParsed;
      state.dataSource = 'default';
      state.dataMeta = {
        name: window.location.protocol === 'file:'
          ? 'ข้อมูลตัวอย่างในตัว (เปิดแบบ file:// · อัปโหลด CSV หรือเปิดผ่านเซิร์ฟเวอร์เพื่ออ่าน data/students.csv)'
          : 'ข้อมูลตัวอย่างสำรอง',
        updatedAt: ''
      };
      updateSearchReadyStatus();
      updateAdminDashboard();
    }
  }

  function updateSearchReadyStatus() {
    if (!els.searchStatusText) {
      return;
    }
    if (state.students.length === 0) {
      els.searchStatusText.textContent = 'ยังไม่มีรายชื่อในระบบ';
      return;
    }

    if (state.selectedLevel === 'ALL') {
      els.searchStatusText.textContent = 'พร้อมค้นหาทันที — พิมพ์ชื่อจริง หรือ นามสกุล (ภาษาไทย / ภาษาอังกฤษ)';
    } else {
      els.searchStatusText.textContent = 'กำลังกรองเฉพาะระดับชั้น ' + state.selectedLevel + ' — พิมพ์ชื่อจริง หรือ นามสกุล (ภาษาไทย / ภาษาอังกฤษ)';
    }
  }

  /* ------------------------------------------------------------------------
     Search Logic & Rendering
     ------------------------------------------------------------------------ */
  function performSearch(options) {
    const opts = options || {};
    const rawQuery = els.searchInput.value;
    const trimmed = rawQuery.trim();
    state.searchQuery = trimmed;

    els.clearSearchBtn.hidden = rawQuery.length === 0;

    if (!trimmed) {
      state.currentMatches = [];
      state.selectedStudent = null;
      state.fromMatchList = false;
      els.resultsSection.hidden = true;
      els.resultsSection.innerHTML = '';
      updateSearchReadyStatus();
      if (opts.focusIfEmpty) {
        els.searchInput.focus();
      }
      return;
    }

    const tokens = normalizeText(trimmed).split(' ').filter(Boolean);
    const digitsOnly = trimmed.replace(/\D/g, '');
    const isSixDigitQuery = digitsOnly.length === 6 && /^[\d\s-]+$/.test(trimmed);

    function findOldCodeMatch(list, sixDigit) {
      return list.find(function (s) {
        return s.previousCodes && s.previousCodes.indexOf(sixDigit) !== -1;
      });
    }

    const matches = state.students.filter(function (student) {
      if (state.selectedLevel !== 'ALL' && student.level !== state.selectedLevel) {
        return false;
      }
      return tokens.every(function (token) {
        return student._searchIndex.includes(token);
      });
    });

    state.currentMatches = matches;
    els.resultsSection.hidden = false;

    if (matches.length === 0) {
      /* Cross-level fallback when searching by an exact 6-digit current or previous code */
      if (state.selectedLevel !== 'ALL' && isSixDigitQuery) {
        const acrossExact = state.students.find(function (s) {
          return s.code === digitsOnly;
        });
        if (acrossExact) {
          state.currentMatches = [acrossExact];
          state.selectedStudent = acrossExact;
          state.fromMatchList = false;
          renderStudentResultCard(acrossExact, false, {
            searchedAcrossLevel: state.selectedLevel
          });
          return;
        }
        const acrossOld = findOldCodeMatch(state.students, digitsOnly);
        if (acrossOld) {
          state.currentMatches = [acrossOld];
          state.selectedStudent = acrossOld;
          state.fromMatchList = false;
          renderStudentResultCard(acrossOld, false, {
            matchedOldCode: digitsOnly,
            searchedAcrossLevel: state.selectedLevel
          });
          return;
        }
      }
      state.selectedStudent = null;
      state.fromMatchList = false;
      renderNotFound(trimmed);
      return;
    }

    if (matches.length === 1) {
      const onlyMatch = matches[0];
      const matchedOldCode = (
        isSixDigitQuery &&
        onlyMatch.code !== digitsOnly &&
        onlyMatch.previousCodes &&
        onlyMatch.previousCodes.indexOf(digitsOnly) !== -1
      ) ? digitsOnly : '';
      state.selectedStudent = onlyMatch;
      state.fromMatchList = false;
      renderStudentResultCard(onlyMatch, false, matchedOldCode ? { matchedOldCode: matchedOldCode } : null);
      return;
    }

    /* Exact 6-digit code match (current code first, then previous code) takes immediate priority */
    if (isSixDigitQuery) {
      const exactCodeMatch = matches.find(function (s) {
        return s.code === digitsOnly;
      });
      if (exactCodeMatch) {
        state.selectedStudent = exactCodeMatch;
        state.fromMatchList = false;
        renderStudentResultCard(exactCodeMatch, false);
        return;
      }
      const oldCodeMatch = findOldCodeMatch(matches, digitsOnly);
      if (oldCodeMatch) {
        state.selectedStudent = oldCodeMatch;
        state.fromMatchList = false;
        renderStudentResultCard(oldCodeMatch, false, { matchedOldCode: digitsOnly });
        return;
      }
    }

    state.selectedStudent = null;
    state.fromMatchList = false;
    renderMatchList(matches);
  }

  function renderMatchList(matches) {
    const visible = matches.slice(0, MAX_LIST_RESULTS);
    const rowsHtml = visible.map(function (student, idx) {
      const statusTagHtml = student.isWithdrawn
        ? '<span class="match-status-pill is-withdrawn">สละสิทธิ์</span>'
        : student.isTransferred
          ? '<span class="match-status-pill is-transferred">' + escapeHtml(student.statusLabel || 'ย้ายรูปแบบ') + '</span>'
          : '';
      return (
        '<button type="button" class="match-row stagger-item" style="--stagger-i:' + Math.min(idx, 8) + '" data-code="' + escapeHtml(student.code) + '">' +
        '<div class="match-row-info">' +
        '<span class="match-row-name">' + escapeHtml(student.fullNameTh) + '</span>' +
        '<span class="match-row-en">' + escapeHtml((student.nameEn ? student.nameEn + ' · ' : '') + student.level + ' · ' + student.mode) + '</span>' +
        '</div>' +
        '<div class="match-row-meta">' +
        statusTagHtml +
        '<span class="match-code-pill' + (student.isWithdrawn ? ' is-withdrawn' : '') + '">' + escapeHtml(student.code) + '</span>' +
        '<span class="ios-chevron">' + ICONS.chevronRight + '</span>' +
        '</div>' +
        '</button>'
      );
    }).join('');

    const overflowNote = matches.length > MAX_LIST_RESULTS
      ? '<p class="ios-group-footer">แสดง ' + MAX_LIST_RESULTS + ' รายการแรกจากทั้งหมด ' + matches.length + ' รายการ พิมพ์ชื่อหรือนามสกุลเพิ่มเพื่อกรองให้แคบลง</p>'
      : '';

    els.resultsSection.innerHTML =
      '<div class="match-list-wrap animate-fade-slide">' +
      '<div class="match-list-header">' +
      '<h2 class="match-list-title">เลือกรายชื่อผู้เข้าสอบ</h2>' +
      '<span class="match-count-pill">พบ ' + matches.length + ' รายการ</span>' +
      '</div>' +
      '<div class="match-list">' + rowsHtml + '</div>' +
      overflowNote +
      '</div>';

    const rowButtons = els.resultsSection.querySelectorAll('.match-row');
    rowButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const code = btn.getAttribute('data-code');
        const found = state.currentMatches.find(function (s) {
          return s.code === code;
        });
        if (found) {
          state.selectedStudent = found;
          state.fromMatchList = true;
          els.searchInput.blur();
          renderStudentResultCard(found, true);
          scrollToResultsOnMobile();
        }
      });
    });
  }

  function renderStudentResultCard(student, showBackBtn, searchContext) {
    const ctx = searchContext || {};
    const matchedOldCode = ctx.matchedOldCode || '';
    const searchedAcrossLevel = ctx.searchedAcrossLevel || '';
    const info = student.decoded;
    const isWithdrawn = Boolean(student.isWithdrawn);
    const isTransferred = Boolean(student.isTransferred);
    const defaultTransferNote = student.isLevelChanged ? 'เปลี่ยนระดับชั้นการสอบแล้ว' : 'ย้ายรูปแบบการสอบแล้ว';
    const transferNoteDisplay = student.transferNote || defaultTransferNote;
    const accentClass = isWithdrawn
      ? 'wallet-accent-withdrawn'
      : info.isOnline
        ? 'wallet-accent-online'
        : 'wallet-accent-onsite';
    const modePillClass = info.isOnline ? 'wallet-pill-online' : 'wallet-pill-onsite';
    const backBtnHtml = showBackBtn
      ? '<button type="button" id="back-to-matches-btn" class="back-to-list-btn">' +
      ICONS.chevronLeft +
      '<span>กลับไปดูรายชื่อที่ค้นพบ (' + state.currentMatches.length + ')</span>' +
      '</button>'
      : '';

    const digitTilesHtml = info.digits.map(function (digit) {
      return '<span class="wallet-digit-tile">' + escapeHtml(digit) + '</span>';
    }).join('');

    const timeIconHtml = info.isPrimary
      ? '<span class="ios-squircle-icon ios-icon-gold" aria-hidden="true">' + ICONS.sunIos + '</span>'
      : '<span class="ios-squircle-icon ios-icon-navy" aria-hidden="true">' + ICONS.clockIos + '</span>';

    const badgesHtml = isWithdrawn
      ? '<span class="wallet-pill wallet-pill-grade">' + escapeHtml(student.level) + '</span>' +
      '<span class="wallet-pill wallet-pill-withdrawn">' + ICONS.xCircle + '<span>สละสิทธิ์การเข้าสอบ</span></span>'
      : '<span class="wallet-pill wallet-pill-grade">' + escapeHtml(student.level) + '</span>' +
      '<span class="wallet-pill ' + modePillClass + '">' + escapeHtml(student.mode) + '</span>' +
      (isTransferred ? '<span class="wallet-pill wallet-pill-transferred">' + ICONS.arrowLeftRight + '<span>' + escapeHtml(student.statusLabel || 'ย้ายรูปแบบ') + '</span></span>' : '');

    let transferBannerHtml = '';
    if (matchedOldCode) {
      const levelSwitchSuffix = searchedAcrossLevel && searchedAcrossLevel !== student.level
        ? ' · แสดงข้อมูลจากระดับชั้นใหม่ ' + student.level + ' (แทนตัวกรอง ' + searchedAcrossLevel + ')'
        : '';
      transferBannerHtml =
        '<div class="wallet-status-banner is-transferred is-old-code-redirect stagger-item" style="--stagger-i:0" role="status">' +
        ICONS.arrowLeftRight +
        '<div class="wallet-banner-body">' +
        '<span class="wallet-banner-title">รหัสเดิม ' + escapeHtml(matchedOldCode) + ' ถูกอัปเดตเป็นรหัสใหม่ ' + escapeHtml(student.code) + ' แล้ว กรุณาใช้รหัสใหม่นี้เข้าสอบ</span>' +
        '<span class="wallet-banner-sub">' + escapeHtml(transferNoteDisplay + levelSwitchSuffix) + '</span>' +
        '</div>' +
        '</div>';
    } else {
      if (searchedAcrossLevel && searchedAcrossLevel !== student.level) {
        transferBannerHtml +=
          '<div class="wallet-status-banner is-info stagger-item" style="--stagger-i:0" role="status">' +
          ICONS.arrowLeftRight +
          '<span>พบรหัสสอบนี้ในระดับชั้น ' + escapeHtml(student.level) + ' (แสดงข้อมูลข้ามจากตัวกรอง ' + escapeHtml(searchedAcrossLevel) + ')</span>' +
          '</div>';
      }
      if (isTransferred) {
        transferBannerHtml +=
          '<div class="wallet-status-banner is-transferred stagger-item" style="--stagger-i:0" role="status">' +
          ICONS.arrowLeftRight +
          '<span>' + escapeHtml(transferNoteDisplay) + '</span>' +
          '</div>';
      }
    }

    const copyBtnHtml = isWithdrawn
      ? ''
      : '<button type="button" id="copy-code-btn" class="copy-code-btn">' +
      ICONS.copy +
      '<span>คัดลอก</span>' +
      '</button>';

    const withdrawnStampHtml = isWithdrawn
      ? '<div class="withdrawn-stamp-badge" aria-label="สละสิทธิ์ CANCELLED">' +
      '<span class="withdrawn-stamp-th">สละสิทธิ์</span>' +
      '<span class="withdrawn-stamp-en">CANCELLED</span>' +
      '</div>'
      : '';

    const actionAreaHtml = isWithdrawn
      ? '<div class="wallet-withdrawn-footer stagger-item" style="--stagger-i:2">' +
      '<div class="wallet-status-banner is-withdrawn" role="alert">' +
      ICONS.ban +
      '<span>รายการนี้ได้แจ้งสละสิทธิ์แล้ว ไม่สามารถใช้สิทธิ์เข้าสอบได้</span>' +
      '</div>' +
      '<button type="button" id="open-preview-btn" class="wallet-withdrawn-preview-btn">' +
      ICONS.eye +
      '<span>ดูตัวอย่างเอกสาร (ประทับตราสละสิทธิ์)</span>' +
      '</button>' +
      '</div>'
      : '<button type="button" id="open-preview-btn" class="wallet-primary-btn stagger-item" style="--stagger-i:2">' +
      ICONS.download +
      '<span>ดูบัตรประจำตัวสอบ / ดาวน์โหลด PDF</span>' +
      '</button>';

    const venueRowHtml = info.isOnline
      ? '<div class="wallet-detail-row">' +
      '<span class="wallet-detail-lead">' +
      '<span class="ios-squircle-icon ios-icon-teal" aria-hidden="true">' + ICONS.laptopIos + '</span>' +
      '<span class="wallet-detail-label">ช่องทาง</span>' +
      '</span>' +
      '<div class="wallet-detail-right">' +
      '<span class="wallet-detail-value">จัดส่งข้อสอบให้ในไลน์กลุ่มสอบ PRE-TEST</span>' +
      '</div>' +
      '</div>'
      : '<div class="wallet-detail-row">' +
      '<span class="wallet-detail-lead">' +
      '<span class="ios-squircle-icon ios-icon-mint" aria-hidden="true">' + ICONS.mapPinIos + '</span>' +
      '<span class="wallet-detail-label">สถานที่</span>' +
      '</span>' +
      '<div class="wallet-detail-right">' +
      '<a href="' + VENUE_ONSITE_MAP_URL + '" target="_blank" rel="noopener noreferrer" class="wallet-detail-link">' +
      '<span>MCC Hall ชั้น 4 The Mall Ngamwongwan</span>' +
      '<span class="ios-chevron">' + ICONS.chevronRight + '</span>' +
      '</a>' +
      '<span class="wallet-detail-sub">แต่งกายชุดนักเรียน · จอดฟรี 12 ชม. (สแกนบัตร 11.00 - 19.00 น.)</span>' +
      '</div>' +
      '</div>';

    els.resultsSection.innerHTML =
      '<article class="wallet-card' + (isWithdrawn ? ' wallet-card-withdrawn' : '') + ' animate-fade-slide">' +
      '<div class="wallet-accent-line ' + accentClass + '" aria-hidden="true"></div>' +

      '<div class="wallet-top-section">' +
      backBtnHtml +
      '<div class="wallet-header">' +
      '<div class="wallet-identity">' +
      '<span class="wallet-eyebrow">BAANKRUMOD PRE-TEST 2027</span>' +
      '<h2 class="wallet-name-th">' + escapeHtml(student.fullNameTh) + '</h2>' +
      (student.nameEn ? '<p class="wallet-name-en">' + escapeHtml(student.nameEn) + '</p>' : '') +
      '</div>' +
      '<div class="wallet-badges">' + badgesHtml + '</div>' +
      '</div>' +
      '</div>' +

      '<div class="wallet-ticket-divider" aria-hidden="true">' +
      '<span class="wallet-notch wallet-notch-left"></span>' +
      '<span class="wallet-notch wallet-notch-right"></span>' +
      '</div>' +

      '<div class="wallet-bottom-section">' +
      transferBannerHtml +

      '<div class="wallet-code-box' + (isWithdrawn ? ' is-withdrawn' : '') + ' stagger-item" style="--stagger-i:0">' +
      '<div class="wallet-code-top">' +
      '<span class="wallet-code-label">เลขประจำตัวสอบ 6 หลัก</span>' +
      copyBtnHtml +
      '</div>' +
      '<div class="wallet-digit-stage">' +
      '<div class="wallet-digit-tiles" aria-label="รหัสประจำตัวสอบ ' + escapeHtml(student.code) + '">' +
      digitTilesHtml +
      '</div>' +
      withdrawnStampHtml +
      '</div>' +
      '<p class="wallet-code-meta">' + escapeHtml(info.stageLabel + ' · ' + student.level + ' · ' + student.mode + ' · ลำดับที่นั่ง ' + info.seatNo) + '</p>' +
      '</div>' +

      '<div class="wallet-details-list stagger-item" style="--stagger-i:1">' +
      '<div class="wallet-detail-row">' +
      '<span class="wallet-detail-lead">' +
      '<span class="ios-squircle-icon ios-icon-blue" aria-hidden="true">' + ICONS.calendarIos + '</span>' +
      '<span class="wallet-detail-label">วันสอบ</span>' +
      '</span>' +
      '<div class="wallet-detail-right">' +
      '<span class="wallet-detail-value">' + escapeHtml(info.examDateShort) + '</span>' +
      '<span class="wallet-detail-sub">' + escapeHtml(info.roundShort) + '</span>' +
      '</div>' +
      '</div>' +

      '<div class="wallet-detail-row">' +
      '<span class="wallet-detail-lead">' +
      timeIconHtml +
      '<span class="wallet-detail-label">เวลาสอบ</span>' +
      '</span>' +
      '<div class="wallet-detail-right">' +
      '<span class="wallet-detail-value">' + escapeHtml(info.examTime) + '</span>' +
      '<span class="wallet-detail-sub">' + escapeHtml(info.registerTime) + '</span>' +
      '</div>' +
      '</div>' +

      venueRowHtml +
      '</div>' +

      actionAreaHtml +
      '</div>' +
      '</article>';

    const backBtn = document.getElementById('back-to-matches-btn');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        state.selectedStudent = null;
        state.fromMatchList = false;
        renderMatchList(state.currentMatches);
      });
    }

    const copyBtn = document.getElementById('copy-code-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyToClipboard(student.code, copyBtn);
      });
    }

    const previewBtn = document.getElementById('open-preview-btn');
    if (previewBtn) {
      previewBtn.addEventListener('click', function () {
        openPreviewModal(student, state.previewSize);
      });
    }
  }

  function renderNotFound(query) {
    const levelNote = state.selectedLevel !== 'ALL'
      ? ' ในระดับชั้น ' + escapeHtml(state.selectedLevel)
      : '';

    els.resultsSection.innerHTML =
      '<div class="empty-state-card animate-fade-slide">' +
      '<div class="empty-state-icon">' + ICONS.searchX + '</div>' +
      '<h2 class="empty-state-title">ไม่พบข้อมูลผู้เข้าสอบ</h2>' +
      '<p class="empty-state-desc">ไม่พบรายชื่อที่ตรงกับ “' + escapeHtml(query) + '”' + levelNote + '</p>' +
      '<p class="empty-state-hint">ลองตรวจสอบตัวสะกด เลือกระดับชั้น “ทั้งหมด” หรือติดต่อ LINE @bkma</p>' +
      '</div>';
  }

  function copyToClipboard(text, buttonEl) {
    function showCopied() {
      if (buttonEl._copyTimer) {
        clearTimeout(buttonEl._copyTimer);
      }
      buttonEl.classList.add('is-copied');
      buttonEl.innerHTML = ICONS.check + '<span>คัดลอกแล้ว</span>';
      buttonEl._copyTimer = setTimeout(function () {
        buttonEl.classList.remove('is-copied');
        buttonEl.innerHTML = ICONS.copy + '<span>คัดลอก</span>';
      }, 1800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(function () {
        fallbackCopy(text);
        showCopied();
      });
    } else {
      fallbackCopy(text);
      showCopied();
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      /* Ignore fallback copy errors */
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     Mini OMR 6-Digit Bubble Guide (Pure Vector SVG for Sharp B&W & Color Print)
     ------------------------------------------------------------------------ */
  function buildOmrSvg(code) {
    const digits = String(code || '').padStart(6, '0').slice(0, 6).split('');
    const colStart = 34;
    const colStep = 34;
    const headerBoxY = 15;
    const headerBoxH = 22;
    const headerBoxW = 24;
    const rowStart = 50;
    const rowStep = 17;
    const radius = 6.6;

    let parts = [];
    parts.push('<svg class="omr-svg" viewBox="0 0 232 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตัวอย่างการฝนกระดาษคำตอบ OMR รหัส ' + escapeHtml(code) + '">');

    /* Column headers and colored 6-digit boxes */
    for (let col = 0; col < 6; col += 1) {
      const cx = colStart + col * colStep;
      const boxX = cx - headerBoxW / 2;
      const fillCol = DIGIT_COLORS[col];

      parts.push(
        '<text x="' + cx + '" y="10" text-anchor="middle" font-family="Prompt, sans-serif" font-size="7.5" font-weight="600" fill="#334155">หลัก ' + (col + 1) + '</text>'
      );
      parts.push(
        '<rect x="' + boxX + '" y="' + headerBoxY + '" width="' + headerBoxW + '" height="' + headerBoxH + '" rx="4" fill="' + fillCol + '" stroke="#072448" stroke-width="1"/>'
      );
      parts.push(
        '<text x="' + cx + '" y="' + (headerBoxY + 16) + '" text-anchor="middle" font-family="Prompt, sans-serif" font-size="14.5" font-weight="700" fill="#FFFFFF">' + escapeHtml(digits[col]) + '</text>'
      );

      /* Subtle vertical column divider */
      if (col < 5) {
        const divX = cx + colStep / 2;
        const strokeColor = col === 2 ? '#94A3B8' : '#E2E8F0';
        const dash = col === 2 ? ' stroke-dasharray="2,2"' : '';
        parts.push('<line x1="' + divX + '" y1="41" x2="' + divX + '" y2="210" stroke="' + strokeColor + '" stroke-width="0.8"' + dash + '/>');
      }
    }

    /* Horizontal separator under digit boxes */
    parts.push('<line x1="12" y1="41" x2="224" y2="41" stroke="#072448" stroke-width="1"/>');

    /* 10 Rows (0 to 9) */
    for (let num = 0; num <= 9; num += 1) {
      const cy = rowStart + num * rowStep;

      /* Row index label on left */
      parts.push(
        '<text x="12" y="' + (cy + 3) + '" text-anchor="middle" font-family="Prompt, sans-serif" font-size="8.5" font-weight="600" fill="#475569">' + num + '</text>'
      );

      for (let col = 0; col < 6; col += 1) {
        const cx = colStart + col * colStep;
        const isFilled = digits[col] === String(num);

        if (isFilled) {
          parts.push(
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + radius + '" fill="#072448" stroke="#072448" stroke-width="1.3"/>'
          );
          parts.push(
            '<text x="' + cx + '" y="' + (cy + 3) + '" text-anchor="middle" font-family="Prompt, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF">' + num + '</text>'
          );
        } else {
          parts.push(
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + radius + '" fill="#FFFFFF" stroke="#475569" stroke-width="1"/>'
          );
          parts.push(
            '<text x="' + cx + '" y="' + (cy + 3) + '" text-anchor="middle" font-family="Prompt, sans-serif" font-size="7.8" font-weight="500" fill="#334155">' + num + '</text>'
          );
        }
      }
    }

    parts.push('</svg>');
    return parts.join('');
  }

  /* ------------------------------------------------------------------------
     Admit Card HTML Builder (A6 Compact & A5 Full Preparation)
     ------------------------------------------------------------------------ */
  function buildAdmitCardHtml(student, size) {
    const info = student.decoded;
    const omrSvg = buildOmrSvg(student.code);
    const isWithdrawn = Boolean(student.isWithdrawn);
    const isTransferred = Boolean(student.isTransferred);
    const withdrawnStampOverlay = isWithdrawn
      ? '<div class="admit-withdrawn-stamp" aria-label="สละสิทธิ์ ยกเลิกสิทธิ์เข้าสอบ">' +
      '<span class="admit-withdrawn-stamp-th">สละสิทธิ์</span>' +
      '<span class="admit-withdrawn-stamp-en">WITHDRAWN · ยกเลิกสิทธิ์เข้าสอบ</span>' +
      '</div>'
      : '';
    const transferNoteText = student.transferNote || (student.isLevelChanged ? 'เปลี่ยนระดับชั้นการสอบแล้ว' : 'ย้ายรูปแบบการสอบแล้ว');
    const transferHeadingLabel = student.isLevelChanged ? 'หมายเหตุเปลี่ยนระดับชั้น:' : 'หมายเหตุย้ายรูปแบบ:';

    const logoBlock =
      '<div class="admit-logo-box">' +
      '<img src="assets/logo.png" alt="Baankrumod Academy" class="admit-logo-img" onerror="this.classList.add(\'img-missing\')">' +
      '<span class="admit-logo-fallback">BKMA</span>' +
      '</div>';

    if (size === 'a5') {
      const timetableRows = info.timetable.map(function (item) {
        return (
          '<tr>' +
          '<td class="tt-time">' + escapeHtml(item.time) + '</td>' +
          '<td>' + escapeHtml(item.detail) + '</td>' +
          '</tr>'
        );
      }).join('');

      const a5ChecklistItems = info.isOnline
        ? [
          'อุปกรณ์สำหรับทำข้อสอบออนไลน์และอินเทอร์เน็ตที่เสถียร พร้อมชาร์จแบตเตอรี่ให้เต็ม',
          'บัตรประจำตัวสอบใบนี้สำหรับตรวจสอบรหัสสอบ 6 หลักให้ถูกต้องก่อนส่งคำตอบ',
          'ปากกา ดินสอ 2B ยางลบ และกระดาษทดสำหรับคำนวณระหว่างทำข้อสอบ',
          'จัดส่งข้อสอบให้ในไลน์กลุ่มสอบ PRE-TEST ก่อนเวลาสอบ 5 - 10 นาที'
        ]
        : [
          'แต่งกายชุดนักเรียน · เตรียมปากกา ดินสอ 2B ยางลบ และบัตรประจำตัวสอบใบนี้',
          'นำโทรศัพท์มือถือ/นาฬิกาเข้าห้องสอบได้ (ปิดสัญญาณและปิดเสียงขณะสอบ) · ไม่นำของมีค่าเข้าห้องสอบ',
          'มีของว่างและเครื่องดื่มเตรียมให้น้องระหว่างสอบ (แนะนำให้ทานอาหารมาก่อนเข้าร่วมกิจกรรม)',
          'ไม่อนุญาตผู้ปกครองเข้าห้องสอบ (ชมบูธ/รอหน้างานได้) · สแกนบัตรจอดรถฟรี 12 ชม. (11.00–19.00 น.)'
        ];

      const checklistHtml = a5ChecklistItems.map(function (line) {
        return (
          '<li class="admit-checklist-item">' +
          '<span class="chk-box" aria-hidden="true"></span>' +
          '<span>' + escapeHtml(line) + '</span>' +
          '</li>'
        );
      }).join('');

      return (
        '<div class="admit-cut-frame frame-a5">' +
        '<div class="admit-cut-label">' +
        '<span class="admit-cut-label-left">' + ICONS.scissors + '<span>แนวตัด / พับครึ่งด้านบนของกระดาษ A4 (ขนาด A5 · กว้าง 186 มม.)</span></span>' +
        '<span>BAANKRUMOD PRE-TEST 2027</span>' +
        '</div>' +

        '<div class="admit-card admit-card-a5">' +
        '<div class="admit-header">' +
        '<div class="admit-header-brand">' +
        logoBlock +
        '<div class="admit-header-titles">' +
        '<span class="admit-project-name">BAANKRUMOD PRE-TEST 2027</span>' +
        '<span class="admit-doc-title">บัตรประจำตัวสอบ · EXAMINATION ADMIT CARD</span>' +
        '</div>' +
        '</div>' +
        '<span class="admit-header-tag">ขนาด A5</span>' +
        '</div>' +

        '<div class="admit-gold-ribbon">' +
        '<span><span class="admit-ribbon-pill">' + escapeHtml(info.roundShort) + '</span> ' + escapeHtml(info.examDateFull) + '</span>' +
        '<span>รูปแบบ: ' + escapeHtml(student.mode) + '</span>' +
        '</div>' +

        '<div class="admit-body-a5">' +
        '<div class="admit-a5-left">' +
        '<div class="admit-student-box">' +
        '<div class="admit-student-row">' +
        '<div>' +
        '<div class="admit-student-name">' + escapeHtml(student.fullNameTh) + '</div>' +
        (student.nameEn ? '<div class="admit-student-en">' + escapeHtml(student.nameEn) + '</div>' : '') +
        '</div>' +
        '<div class="admit-student-badges">' +
        '<span class="admit-mini-pill">' + escapeHtml(student.level) + '</span>' +
        '<span class="admit-mini-pill">ที่นั่ง ' + escapeHtml(info.seatNo) + '</span>' +
        '</div>' +
        '</div>' +
        '</div>' +

        '<div class="admit-section-box">' +
        '<div class="admit-section-heading">สถานที่สอบและกำหนดการ</div>' +
        '<div class="admit-venue-line"><strong>' + (info.isOnline ? 'ช่องทาง:' : 'สถานที่:') + '</strong> <span>' + escapeHtml(info.venueName) + '</span></div>' +
        '<div class="admit-venue-line"><strong>หมายเหตุ:</strong> <span>' + escapeHtml(info.venueNote) + '</span></div>' +
        (isTransferred ? '<div class="admit-transfer-note"><strong>' + transferHeadingLabel + '</strong> <span>' + escapeHtml(transferNoteText) + '</span></div>' : '') +
        '</div>' +

        '<div class="admit-section-box">' +
        '<div class="admit-section-heading">ตารางเวลาสอบย่อย</div>' +
        '<table class="admit-timetable"><tbody>' + timetableRows + '</tbody></table>' +
        '</div>' +

        '<div class="admit-section-box">' +
        '<div class="admit-section-heading">' + ICONS.checkSquare + '<span>เช็กลิสต์จัดกระเป๋าก่อนเข้าสอบ</span></div>' +
        '<ul class="admit-checklist-items">' + checklistHtml + '</ul>' +
        '</div>' +
        '</div>' +

        '<div class="admit-a5-right">' +
        '<div class="omr-guide-box">' +
        '<div class="omr-code-hero">' +
        '<span class="omr-code-hero-label">เลขประจำตัวสอบ 6 หลัก (ไกด์ฝน OMR)</span>' +
        '<span class="omr-code-hero-value">' + escapeHtml(student.code) + '</span>' +
        '</div>' +
        '<div class="omr-svg-wrap">' + omrSvg + '</div>' +
        '<div class="omr-legend-note">วงกลมทึบ = ตำแหน่งที่ต้องฝนด้วยดินสอ 2B ให้เข้มเต็มวง</div>' +
        '</div>' +

        '<div class="admit-contact-footer">' +
        '<strong>Baankrumod Academy</strong><br>' +
        'LINE: @bkma · โทร 099 195 5939, 092 716 1434' +
        '</div>' +
        '</div>' +
        '</div>' +
        withdrawnStampOverlay +
        '</div>' +
        '</div>'
      );
    }

    /* Default: Full A4 Portrait (1 Full Sheet · 190mm x 277mm inside 210mm x 297mm A4) */
    const a4TimetableRows = (info.a4Timetable || info.timetable).map(function (item) {
      return (
        '<tr>' +
        '<td class="tt-time">' + escapeHtml(item.time) + '</td>' +
        '<td>' + escapeHtml(item.detail) + '</td>' +
        '</tr>'
      );
    }).join('');

    const a4ChecklistItems = info.isOnline
      ? [
        'อุปกรณ์สำหรับทำข้อสอบออนไลน์และอินเทอร์เน็ตที่เสถียร พร้อมชาร์จแบตเตอรี่ให้เต็ม',
        'บัตรประจำตัวสอบใบนี้สำหรับตรวจสอบรหัสสอบ 6 หลักให้ถูกต้องก่อนส่งคำตอบ',
        'ปากกา ดินสอ 2B ยางลบ และกระดาษทดสำหรับคำนวณระหว่างทำข้อสอบ',
        'เข้าไลน์กลุ่มสอบ PRE-TEST รอรับข้อสอบก่อนเวลาสอบ 5 - 10 นาที'
      ]
      : [
        'เตรียมอุปกรณ์การสอบให้ครบถ้วน ได้แก่ ปากกา ดินสอ 2B ยางลบ',
        'จำรหัสประจำตัวผู้สอบ 6 หลัก (bkmapretest-check.com) และพกบัตรใบนี้มาในวันสอบ',
        'แต่งกายชุดนักเรียน และแนะนำให้ทานอาหารมาก่อนเข้าร่วมกิจกรรม',
        'โทรศัพท์มือถือ/นาฬิกา นำเข้าห้องสอบได้ โดยปิดสัญญาณและปิดเสียงขณะสอบ'
      ];

    const a4ChecklistHtml = a4ChecklistItems.map(function (line) {
      return (
        '<li class="admit-checklist-item">' +
        '<span class="chk-box" aria-hidden="true"></span>' +
        '<span>' + escapeHtml(line) + '</span>' +
        '</li>'
      );
    }).join('');

    const rulesList = info.officialRules || OFFICIAL_ONSITE_RULES;
    const rulesHtml = rulesList.map(function (rule) {
      return (
        '<div class="admit-rule-item">' +
        '<span class="admit-rule-num">' + escapeHtml(rule.no) + '</span>' +
        '<div class="admit-rule-text">' +
        '<strong class="admit-rule-title">' + escapeHtml(rule.title) + '</strong>' +
        '<span class="admit-rule-detail">' + escapeHtml(rule.detail) + '</span>' +
        '</div>' +
        '</div>'
      );
    }).join('');

    const rulesHeading = info.isOnline
      ? 'ข้อปฏิบัติและรายละเอียดสำคัญสำหรับการสอบออนไลน์ (BAANKRUMOD PRE-TEST 2027)'
      : 'ข้อปฏิบัติและรายละเอียดสำคัญในวันสอบสำหรับผู้เข้าสอบและผู้ปกครอง (ครบทั้ง 12 ข้อ)';

    return (
      '<div class="admit-cut-frame frame-a4">' +
      '<div class="admit-cut-label">' +
      '<span class="admit-cut-label-left"><span>เอกสารบัตรประจำตัวผู้เข้าสอบขนาด A4 เต็มแผ่น (BAANKRUMOD PRE-TEST 2027)</span></span>' +
      '<span>เช็กรหัสสอบ: https://bkmapretest-check.com/</span>' +
      '</div>' +

      '<div class="admit-card admit-card-a4">' +
      '<div class="admit-header">' +
      '<div class="admit-header-brand">' +
      logoBlock +
      '<div class="admit-header-titles">' +
      '<span class="admit-project-name">BAANKRUMOD PRE-TEST 2027</span>' +
      '<span class="admit-doc-title">บัตรประจำตัวผู้เข้าสอบ · EXAMINATION ADMIT CARD</span>' +
      '</div>' +
      '</div>' +
      '<span class="admit-header-tag">ขนาด A4</span>' +
      '</div>' +

      '<div class="admit-gold-ribbon">' +
      '<span><span class="admit-ribbon-pill">' + escapeHtml(info.roundShort) + '</span> ' + escapeHtml(info.examDateFull) + '</span>' +
      '<span>รูปแบบ: ' + escapeHtml(student.mode) + '</span>' +
      '</div>' +

      '<div class="admit-body-a4">' +
      '<div class="admit-student-box admit-student-box-a4">' +
      '<div class="admit-student-row">' +
      '<div>' +
      '<div class="admit-student-name">' + escapeHtml(student.fullNameTh) + '</div>' +
      (student.nameEn ? '<div class="admit-student-en">' + escapeHtml(student.nameEn) + '</div>' : '') +
      '</div>' +
      '<div class="admit-student-badges">' +
      '<span class="admit-mini-pill">' + escapeHtml(student.level) + '</span>' +
      '<span class="admit-mini-pill">ที่นั่ง ' + escapeHtml(info.seatNo) + '</span>' +
      '<span class="admit-mini-pill admit-mini-pill-soft">' + escapeHtml(info.dressCode) + '</span>' +
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="admit-a4-grid">' +
      '<div class="admit-a4-left">' +
      '<div class="admit-section-box">' +
      '<div class="admit-section-heading">สถานที่สอบและการแต่งกาย</div>' +
      '<div class="admit-venue-line"><strong>' + (info.isOnline ? 'ช่องทาง:' : 'สถานที่:') + '</strong> <span>' + escapeHtml(info.venueName) + '</span></div>' +
      '<div class="admit-venue-line"><strong>' + (info.isOnline ? 'วิธีรับข้อสอบ:' : 'การแต่งกาย:') + '</strong> <span>' + escapeHtml(info.isOnline ? 'จัดส่งข้อสอบในไลน์กลุ่มสอบ PRE-TEST ก่อนเวลาสอบ 5 - 10 นาที' : 'แต่งกายชุดนักเรียน') + '</span></div>' +
      '<div class="admit-venue-line"><strong>หมายเหตุ:</strong> <span>' + escapeHtml(info.venueNote) + '</span></div>' +
      (isTransferred ? '<div class="admit-transfer-note"><strong>' + transferHeadingLabel + '</strong> <span>' + escapeHtml(transferNoteText) + '</span></div>' : '') +
      '</div>' +

      '<div class="admit-section-box">' +
      '<div class="admit-section-heading">กำหนดการเวลาลงทะเบียนและเวลาสอบ</div>' +
      '<table class="admit-timetable"><tbody>' + a4TimetableRows + '</tbody></table>' +
      '</div>' +

      '<div class="admit-section-box">' +
      '<div class="admit-section-heading">' + ICONS.checkSquare + '<span>เช็กลิสต์อุปกรณ์และการเตรียมตัว</span></div>' +
      '<ul class="admit-checklist-items">' + a4ChecklistHtml + '</ul>' +
      '</div>' +
      '</div>' +

      '<div class="admit-a4-right">' +
      '<div class="omr-guide-box omr-guide-box-a4">' +
      '<div class="omr-code-hero">' +
      '<span class="omr-code-hero-label">เลขประจำตัวสอบ 6 หลัก (ไกด์ฝน OMR)</span>' +
      '<span class="omr-code-hero-value">' + escapeHtml(student.code) + '</span>' +
      '</div>' +
      '<div class="omr-svg-wrap">' + omrSvg + '</div>' +
      '<div class="omr-legend-note">วงกลมทึบ = ตำแหน่งที่ต้องฝนด้วยดินสอ 2B ให้เข้มเต็มวง</div>' +
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="admit-rules-box">' +
      '<div class="admit-rules-header">' + escapeHtml(rulesHeading) + '</div>' +
      '<div class="admit-rules-grid' + (info.isOnline ? ' is-online' : '') + '">' + rulesHtml + '</div>' +
      '</div>' +

      '<div class="admit-contact-footer admit-contact-footer-a4">' +
      '<strong>Baankrumod Academy · โรงเรียนกวดวิชาสอบเข้า “อันดับ 1” 15 ปี ติดต่อกัน</strong>' +
      '<span>LINE: @bkma · โทร 099 195 5939, 092 716 1434 · https://bkmapretest-check.com/</span>' +
      '</div>' +
      '</div>' +
      withdrawnStampOverlay +
      '</div>' +
      '</div>'
    );
  }

  function scrollToResultsOnMobile() {
    if (window.innerWidth <= 768 && els.resultsSection && !els.resultsSection.hidden) {
      requestAnimationFrame(function () {
        els.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Preview Modal & Print Orchestration
     ------------------------------------------------------------------------ */
  let previewRenderToken = 0;

  function openPreviewModal(student, size) {
    state.selectedStudent = student;
    state.previewSize = size === 'a5' ? 'a5' : 'a4';
    updateSizeTabsUI();

    const pdfApi = window.BKMAAdmitCardPdf;
    if (els.sharePdfBtn) {
      const canShare = Boolean(pdfApi && typeof pdfApi.canSharePdf === 'function' && pdfApi.canSharePdf());
      els.sharePdfBtn.hidden = !canShare;
    }
    if (els.inappBrowserTip) {
      const isInApp = Boolean(pdfApi && typeof pdfApi.isInAppBrowser === 'function' && pdfApi.isInAppBrowser());
      els.inappBrowserTip.hidden = !isInApp;
    }

    renderModalPreview();

    els.previewModal.hidden = false;
    requestAnimationFrame(function () {
      els.previewModal.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closePreviewModal() {
    els.previewModal.classList.remove('is-open');
    setTimeout(function () {
      els.previewModal.hidden = true;
      if (els.adminModal.hidden) {
        document.body.style.overflow = '';
      }
    }, 360);
  }

  function updateSizeTabsUI() {
    els.sizeTabs.forEach(function (tab) {
      const isMatch = tab.getAttribute('data-size') === state.previewSize;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });
    const sizeLabel = state.previewSize === 'a5' ? 'A5' : 'A4';
    els.confirmPrintLabel.textContent = 'พิมพ์บัตรขนาด ' + sizeLabel;
    if (els.downloadPdfLabel) {
      els.downloadPdfLabel.textContent = 'ดาวน์โหลด PDF (' + sizeLabel + ')';
    }
    if (els.sharePdfLabel) {
      els.sharePdfLabel.textContent = 'แชร์ / ส่งไฟล์ PDF (' + sizeLabel + ')';
    }
  }

  /* ------------------------------------------------------------------------
     Client-Side PDF Export & Mobile Share (iOS Safari / Android Chrome / LINE)
     ------------------------------------------------------------------------ */
  async function downloadAdmitCardPdf(student, size, triggerBtn) {
    const pdfSize = size === 'a5' ? 'a5' : 'a4';
    const originalHtml = triggerBtn ? triggerBtn.innerHTML : '';

    if (triggerBtn) {
      triggerBtn.disabled = true;
      triggerBtn.innerHTML = ICONS.loader + '<span>กำลังสร้างไฟล์ PDF...</span>';
    }

    try {
      if (window.BKMAAdmitCardPdf && typeof window.BKMAAdmitCardPdf.download === 'function') {
        await window.BKMAAdmitCardPdf.download(student, pdfSize);
      } else {
        printAdmitCard(student, pdfSize);
      }
    } catch (err) {
      /* Offline / CDN blocked fallback: open browser print dialog so user can Save as PDF */
      printAdmitCard(student, pdfSize);
    } finally {
      if (triggerBtn) {
        triggerBtn.disabled = false;
        triggerBtn.innerHTML = originalHtml;
      }
    }
  }

  async function shareAdmitCardPdf(student, size, triggerBtn) {
    const pdfSize = size === 'a5' ? 'a5' : 'a4';
    const originalHtml = triggerBtn ? triggerBtn.innerHTML : '';

    if (triggerBtn) {
      triggerBtn.disabled = true;
      triggerBtn.innerHTML = ICONS.loader + '<span>กำลังเตรียมไฟล์ส่งต่อ...</span>';
    }

    try {
      if (window.BKMAAdmitCardPdf && typeof window.BKMAAdmitCardPdf.share === 'function') {
        await window.BKMAAdmitCardPdf.share(student, pdfSize);
      } else {
        await downloadAdmitCardPdf(student, pdfSize, null);
      }
    } catch (err) {
      await downloadAdmitCardPdf(student, pdfSize, null);
    } finally {
      if (triggerBtn) {
        triggerBtn.disabled = false;
        triggerBtn.innerHTML = originalHtml;
      }
    }
  }

  async function renderModalPreview() {
    if (!state.selectedStudent) {
      return;
    }

    const currentToken = ++previewRenderToken;
    const student = state.selectedStudent;
    const size = state.previewSize;
    const pdfApi = window.BKMAAdmitCardPdf;

    if (pdfApi && typeof pdfApi.renderPreviewDataUrl === 'function') {
      els.modalCardPreview.innerHTML =
        '<div class="preview-loading">' + ICONS.loader + '<span>กำลังสร้างตัวอย่างบัตร...</span></div>';
      try {
        const dataUrl = await pdfApi.renderPreviewDataUrl(student, size);
        if (currentToken !== previewRenderToken) {
          return;
        }
        const sizeClass = size === 'a4' ? ' preview-card-img-a4' : '';
        const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        const hintHtml = isTouch
          ? '<p class="preview-save-hint">แตะค้างที่รูปบัตรด้านบนเพื่อบันทึกลงคลังภาพได้ทันที</p>'
          : '';
        els.modalCardPreview.innerHTML =
          '<img src="' + dataUrl + '" alt="ตัวอย่างบัตรประจำตัวสอบ ' + escapeHtml(student.code) + '" class="preview-card-img' + sizeClass + '">' +
          hintHtml;
        return;
      } catch (err) {
        /* Fallback to HTML card preview below */
      }
    }

    if (currentToken === previewRenderToken) {
      els.modalCardPreview.innerHTML = buildAdmitCardHtml(student, size);
    }
  }

  function printAdmitCard(student, size) {
    const printSize = size === 'a5' ? 'a5' : 'a4';
    els.printArea.innerHTML = buildAdmitCardHtml(student, printSize);
    document.body.classList.remove('print-a4', 'print-a5');
    document.body.classList.add('print-' + printSize);

    let cleaned = false;
    function cleanupPrint() {
      if (cleaned) {
        return;
      }
      cleaned = true;
      document.body.classList.remove('print-a4', 'print-a5');
      window.removeEventListener('afterprint', cleanupPrint);
    }

    window.addEventListener('afterprint', cleanupPrint);
    setTimeout(function () {
      window.print();
      setTimeout(cleanupPrint, 1200);
    }, 60);
  }

  /* ------------------------------------------------------------------------
     Hidden Admin Mode (URL ?admin=bkma2027 & Ctrl+Shift+A ONLY)
     ------------------------------------------------------------------------ */
  function openAdminModal() {
    updateAdminDashboard();
    els.adminFeedback.hidden = true;
    els.adminModal.hidden = false;
    requestAnimationFrame(function () {
      els.adminModal.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeAdminModal() {
    els.adminModal.classList.remove('is-open');
    setTimeout(function () {
      els.adminModal.hidden = true;
      if (els.previewModal.hidden) {
        document.body.style.overflow = '';
      }
    }, 360);
  }

  function showAdminFeedback(message, isError) {
    els.adminFeedback.textContent = message;
    els.adminFeedback.className = 'admin-feedback ' + (isError ? 'is-error' : 'is-success');
    els.adminFeedback.hidden = false;
  }

  function updateAdminDashboard() {
    const list = state.students;
    let primaryCount = 0;
    let secondaryCount = 0;
    let onsiteCount = 0;
    let onlineCount = 0;

    const matrix = {};
    LEVEL_ORDER.forEach(function (lvl) {
      matrix[lvl] = { onsite: 0, online: 0 };
    });

    list.forEach(function (s) {
      if (s.decoded.isPrimary) {
        primaryCount += 1;
      } else if (s.decoded.isSecondary) {
        secondaryCount += 1;
      }

      if (s.decoded.isOnline) {
        onlineCount += 1;
      } else {
        onsiteCount += 1;
      }

      if (!matrix[s.level]) {
        matrix[s.level] = { onsite: 0, online: 0 };
      }
      if (s.decoded.isOnline) {
        matrix[s.level].online += 1;
      } else {
        matrix[s.level].onsite += 1;
      }
    });

    els.statTotal.textContent = list.length.toLocaleString('th-TH');
    els.statPrimary.textContent = primaryCount.toLocaleString('th-TH');
    els.statSecondary.textContent = secondaryCount.toLocaleString('th-TH');
    els.statOnsite.textContent = onsiteCount.toLocaleString('th-TH');
    els.statOnline.textContent = onlineCount.toLocaleString('th-TH');

    const metaText = state.dataMeta.updatedAt
      ? state.dataMeta.name + ' (' + state.dataMeta.updatedAt + ')'
      : state.dataMeta.name;
    els.adminSourceName.textContent = metaText;
    els.adminSourceBadge.textContent = state.dataSource === 'custom' ? 'LocalStorage' : 'Default CSV';
    els.adminSourceBadge.classList.toggle('is-custom', state.dataSource === 'custom');

    const tbodyHtml = Object.keys(matrix).map(function (lvl) {
      const row = matrix[lvl];
      const sum = row.onsite + row.online;
      return (
        '<tr>' +
        '<td>' + escapeHtml(lvl) + '</td>' +
        '<td>' + row.onsite.toLocaleString('th-TH') + '</td>' +
        '<td>' + row.online.toLocaleString('th-TH') + '</td>' +
        '<td><strong>' + sum.toLocaleString('th-TH') + '</strong></td>' +
        '</tr>'
      );
    }).join('');

    els.adminGroupTbody.innerHTML = tbodyHtml;
  }

  function handleAdminCsvFile(file) {
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      const text = String(event.target.result || '');
      const rows = parseCsvText(text);
      const parsed = mapRowsToStudents(rows);

      if (parsed.length === 0) {
        showAdminFeedback('ไม่พบข้อมูลนักเรียนที่ถูกต้องในไฟล์ CSV กรุณาตรวจสอบหัวคอลัมน์และรหัสสอบ 6 หลัก', true);
        return;
      }

      const nowStr = new Date().toLocaleString('th-TH', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      state.students = parsed;
      state.dataSource = 'custom';
      state.dataMeta = { name: file.name, updatedAt: nowStr };

      try {
        localStorage.setItem(STORAGE_KEY_CSV, text);
        localStorage.setItem(STORAGE_KEY_META, JSON.stringify(state.dataMeta));
      } catch (err) {
        showAdminFeedback('นำเข้าข้อมูลสำเร็จ ' + parsed.length.toLocaleString('th-TH') + ' รายการ (ไฟล์ขนาดใหญ่เกินพื้นที่ localStorage จึงใช้งานได้เฉพาะเซสชันนี้)', false);
        updateAdminDashboard();
        updateSearchReadyStatus();
        performSearch();
        return;
      }

      showAdminFeedback('นำเข้าข้อมูลสำเร็จ ' + parsed.length.toLocaleString('th-TH') + ' รายการ และบันทึกลง localStorage เรียบร้อยแล้ว', false);
      updateAdminDashboard();
      updateSearchReadyStatus();
      performSearch();
    };

    reader.onerror = function () {
      showAdminFeedback('เกิดข้อผิดพลาดในการอ่านไฟล์ CSV', true);
    };

    reader.readAsText(file, 'UTF-8');
  }

  function downloadCsvTemplate() {
    const csvContent =
      '\uFEFF' +
      'รหัสสอบ 6 หลัก,คำนำหน้า,ชื่อจริง,นามสกุล,ชื่อ-นามสกุล (EN),ระดับชั้น,รูปแบบการสอบ,สถานะ,หมายเหตุสถานะ\r\n' +
      '141001,ด.ช.,ตัวอย่าง,ประถมศึกษา,SAMPLE PRIMARY,ป.4,On-site,ปกติ,\r\n' +
      '232001,น.ส.,ตัวอย่าง,มัธยมศึกษา,SAMPLE SECONDARY,ม.3,Online,ย้ายรูปแบบ,ย้ายมาจาก On-site (รหัสเดิม 231015)\r\n' +
      '161098,ด.ช.,ตัวอย่าง,เปลี่ยนระดับชั้น,SAMPLE LEVEL CHANGE,ป.6,On-site,เปลี่ยนระดับชั้น,เปลี่ยนจาก ม.1 On-site เป็น ป.6 On-site (รหัสเดิม 211097)\r\n' +
      '161099,ด.ญ.,ตัวอย่าง,สละสิทธิ์,SAMPLE WITHDRAWN,ป.6,On-site,สละสิทธิ์,\r\n';

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'baankrumod-pretest-2027-template.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async function resetToDefaultData() {
    try {
      localStorage.removeItem(STORAGE_KEY_CSV);
      localStorage.removeItem(STORAGE_KEY_META);
    } catch (err) {
      /* Ignore storage removal errors */
    }
    await loadDefaultCsv();
    performSearch();
    showAdminFeedback('คืนค่าข้อมูลเริ่มต้น (data/students.csv) เรียบร้อยแล้ว', false);
  }

  function checkAdminUrlTrigger() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get(ADMIN_QUERY_KEY) === ADMIN_QUERY_VALUE) {
        openAdminModal();
      }
    } catch (err) {
      /* Ignore URL parsing errors */
    }
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    /* Search input & form */
    els.searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearTimeout(state.debounceTimer);
      els.searchInput.blur();
      performSearch({ focusIfEmpty: true });
      if (els.searchInput.value.trim().length > 0) {
        scrollToResultsOnMobile();
      }
    });

    els.searchInput.addEventListener('input', function () {
      els.clearSearchBtn.hidden = els.searchInput.value.length === 0;
      clearTimeout(state.debounceTimer);
      state.debounceTimer = setTimeout(function () {
        performSearch();
      }, 80);
    });

    els.clearSearchBtn.addEventListener('click', function () {
      els.searchInput.value = '';
      performSearch();
      els.searchInput.focus();
    });

    /* Level filter tabs (iOS 27 Sliding Pill Segmented Control) */
    els.levelTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const level = tab.getAttribute('data-level') || 'ALL';
        state.selectedLevel = level;
        els.levelTabs.forEach(function (item) {
          const active = item === tab;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });
        updateLevelIndicator(false);
        updateSearchReadyStatus();
        if (els.searchInput.value.trim().length > 0) {
          performSearch();
        }
      });
    });

    /* Preview modal controls */
    els.sizeTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.previewSize = tab.getAttribute('data-size') === 'a5' ? 'a5' : 'a4';
        updateSizeTabsUI();
        renderModalPreview();
      });
    });

    els.closePreviewBtn.addEventListener('click', closePreviewModal);
    els.cancelPreviewBtn.addEventListener('click', closePreviewModal);
    els.previewModal.addEventListener('click', function (e) {
      if (e.target === els.previewModal) {
        closePreviewModal();
      }
    });

    if (els.sharePdfBtn) {
      els.sharePdfBtn.addEventListener('click', function () {
        if (state.selectedStudent) {
          shareAdmitCardPdf(state.selectedStudent, state.previewSize, els.sharePdfBtn);
        }
      });
    }

    if (els.downloadPdfBtn) {
      els.downloadPdfBtn.addEventListener('click', function () {
        if (state.selectedStudent) {
          downloadAdmitCardPdf(state.selectedStudent, state.previewSize, els.downloadPdfBtn);
        }
      });
    }

    els.confirmPrintBtn.addEventListener('click', function () {
      if (state.selectedStudent) {
        printAdmitCard(state.selectedStudent, state.previewSize);
      }
    });

    /* Brand logo / title home reset (clears search, resets filter & scrolls smoothly to top) */
    if (els.brandHomeLink) {
      els.brandHomeLink.addEventListener('click', function (e) {
        e.preventDefault();
        clearTimeout(state.debounceTimer);
        els.searchInput.value = '';
        els.searchInput.blur();
        state.selectedLevel = 'ALL';
        els.levelTabs.forEach(function (item) {
          const isAll = item.getAttribute('data-level') === 'ALL';
          item.classList.toggle('is-active', isAll);
          item.setAttribute('aria-selected', String(isAll));
        });
        updateLevelIndicator(false);
        performSearch();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* Hidden Admin Mode Trigger: Ctrl+Shift+A / Cmd+Shift+A (only keyboard shortcut + ?admin=bkma2027 URL) */
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (els.adminModal.hidden) {
          openAdminModal();
        } else {
          closeAdminModal();
        }
        return;
      }

      if (e.key === 'Escape') {
        if (!els.previewModal.hidden) {
          closePreviewModal();
        } else if (!els.adminModal.hidden) {
          closeAdminModal();
        }
      }
    });

    /* Admin modal controls */
    els.closeAdminBtn.addEventListener('click', closeAdminModal);
    els.adminModal.addEventListener('click', function (e) {
      if (e.target === els.adminModal) {
        closeAdminModal();
      }
    });

    els.adminDropzone.addEventListener('click', function () {
      els.adminCsvInput.click();
    });

    els.adminDropzone.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        els.adminCsvInput.click();
      }
    });

    els.adminCsvInput.addEventListener('change', function () {
      if (els.adminCsvInput.files && els.adminCsvInput.files[0]) {
        handleAdminCsvFile(els.adminCsvInput.files[0]);
        els.adminCsvInput.value = '';
      }
    });

    els.adminDropzone.addEventListener('dragover', function (e) {
      e.preventDefault();
      els.adminDropzone.classList.add('is-dragover');
    });

    els.adminDropzone.addEventListener('dragleave', function () {
      els.adminDropzone.classList.remove('is-dragover');
    });

    els.adminDropzone.addEventListener('drop', function (e) {
      e.preventDefault();
      els.adminDropzone.classList.remove('is-dragover');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleAdminCsvFile(e.dataTransfer.files[0]);
      }
    });

    els.downloadTemplateBtn.addEventListener('click', downloadCsvTemplate);
    els.resetDefaultBtn.addEventListener('click', resetToDefaultData);
  }

  /* ------------------------------------------------------------------------
     iOS 27 Micro-Interactions (Sliding Pill Segmented Control & Scroll Edge)
     ------------------------------------------------------------------------ */
  function updateLevelIndicator(immediate) {
    if (!els.levelTabsWrap || !els.levelTabsIndicator) {
      return;
    }
    const activeTab = els.levelTabsWrap.querySelector('.level-tab.is-active');
    if (!activeTab) {
      return;
    }

    if (immediate) {
      els.levelTabsIndicator.classList.remove('is-ready');
    }

    const left = activeTab.offsetLeft;
    const top = activeTab.offsetTop;
    const width = activeTab.offsetWidth;
    const height = activeTab.offsetHeight;

    els.levelTabsIndicator.style.width = width + 'px';
    els.levelTabsIndicator.style.height = height + 'px';
    els.levelTabsIndicator.style.transform = 'translate3d(' + left + 'px, ' + top + 'px, 0)';
    els.levelTabsWrap.classList.add('has-indicator');
    els.levelTabsIndicator.classList.add('is-visible');

    if (immediate) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          els.levelTabsIndicator.classList.add('is-ready');
        });
      });
    }
  }

  function initLiquidGlassInteractions() {
    /* Sticky Top Bar Scroll Edge Effect */
    if (els.navbar) {
      let ticking = false;
      function syncScrollState() {
        ticking = false;
        els.navbar.classList.toggle('is-scrolled', window.scrollY > 10);
      }
      window.addEventListener('scroll', function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(syncScrollState);
        }
      }, { passive: true });
      syncScrollState();
    }

    /* Sliding Pill Segmented Control Layout Sync */
    updateLevelIndicator(true);
    let resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        updateLevelIndicator(true);
      }, 60);
    }, { passive: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        updateLevelIndicator(true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Initialize App
     ------------------------------------------------------------------------ */
  async function init() {
    bindEvents();
    initLiquidGlassInteractions();
    await loadInitialData();
    checkAdminUrlTrigger();
  }

  init();
})();
