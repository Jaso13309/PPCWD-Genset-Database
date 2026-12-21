import React from 'react';
import ReactDOM from 'react-dom';
import QRCode from 'qrcodejs';
    const { useState, useMemo } = React;
function __roUi(init){var r=useState(init);var raw=r[1];var w=React.useCallback(function(v){if(window.__PPCWD_VIEW_ONLY__&&typeof v!=="function"&&v)return;return raw(v);},[raw]);return[r[0],w];}
function __roData(init){var r=useState(init);var raw=r[1];var w=React.useCallback(function(v){if(window.__PPCWD_VIEW_ONLY__&&window.__roLocked)return;return raw(v);},[raw]);return[r[0],w];}


    // ═══════════════════════════════════════════════════════════════════════
    // PPCWD GENSET DATABASE — v19 (high-impact improvements)
    // Changes from v18 (tidied v17):
    //   SECURITY
    //   • PIN comparison now uses WebCrypto SHA-256 hash — plaintext PIN
    //     no longer exposed in source code. Default PIN: 1234
    //     (hash: 67f556efdf36682c3d4a9eef7c78e85ae98ea73df8e14870ed145ec0c113d07b)
    //
    //   DATA INTEGRITY
    //   • addHoursReading now validates: rejects negative/impossible values,
    //     warns and requires confirmation when new reading < previous reading
    //     (catches typos like 390 vs 39000 before data is corrupted)
    //   • saveBulkReadings tracks and reports skipped entries
    //
    //   HEALTH SCORE ACCURACY
    //   • calculateHealthScore now accepts pmStatus parameter (3rd arg)
    //   • PM overdue → -20pts, DUE SOON → -12pts, UPCOMING → -5pts
    //   • All call sites updated to pass current PM status
    //
    //   VISIBILITY
    //   • PM table column: high-hours units (≥5000 hrs) with no PM schedule
    //     now show a clickable ⚠ SET PM badge (previously showed just —)
    //
    //   CODEBASE (v18 tidying, carried forward)
    //   • Removed dead PAGE_SIZE/paged/totalPages pagination state
    //   • Extracted scrollOverflowRef, StatusBadge, PRINT_CSS_SHARED
    //   • Unified REPAIR_TYPE_COLORS, merged 5 filter useEffects → 1
    //   • Fixed importData: merges PM/repairs/hours rather than overwriting
    //   • Autosave fix: data/repairs/PM/hours saves no longer cancel each other
    //     (imported units, repairs and PM schedules were lost on reload)
    //   • importData hardened: validates before applying, accepts common JSON shapes
    //     (bare array / units / { data }), restores inspection reports, shows the
    //     real reason on failure, resets the file input only after reading
    // ═══════════════════════════════════════════════════════════════════════

    const RAW_DATA = [
      { id: "GS-002", location: "HG III MONTIBLE", engineModel: "DM100", engineSerial: "73430", engineMaker: "HINO", altVoltage: "220", altKva: "35/40", altMaker: "", runningHours: 10368.69 },
      { id: "GS-003", location: "MOBILE (CONST. DIVISION)", engineModel: "DM100", engineSerial: "22044", engineMaker: "HINO", altVoltage: "230", altKva: "40", altMaker: "-", runningHours: 4857.2 },
      { id: "GS-004", location: "MOTORPOOL COMPOUND", engineModel: "6BT5.9-G1", engineSerial: "69327637", engineMaker: "CUMMINS", altVoltage: "440", altKva: "91", altMaker: "STAMFORD", runningHours: 39756.9 },
      { id: "GS-005", location: "NEW MARKET PUMP STATION", engineModel: "6BT5.9-G1", engineSerial: "69327639", engineMaker: "CUMMINS", altVoltage: "440", altKva: "91", altMaker: "STAMFORD", runningHours: 1737.87 },
      { id: "GS-006", location: "MOTORPOOL COMPOUND", engineModel: "F600", engineSerial: "00258619", engineMaker: "IVECO", altVoltage: "220", altKva: "50", altMaker: "IVECO", runningHours: 1359.48 },
      { id: "GS-007", location: "MOTORPOOL COMPOUND", engineModel: "F600", engineSerial: "00258360", engineMaker: "IVECO", altVoltage: "440", altKva: "50", altMaker: "IVECO", runningHours: 953.51 },
      { id: "GS-008", location: "MACASAET PUMP STATION", engineModel: "B601", engineSerial: "00248357", engineMaker: "IVECO", altVoltage: "440", altKva: "135", altMaker: "IVECO", runningHours: 617.81 },
      { id: "GS-009", location: "MANALO BOOSTER PUMP STATION", engineModel: "H46D", engineSerial: "185019015", engineMaker: "LISTER PETTER", altVoltage: "440", altKva: "220", altMaker: "MARELLI", runningHours: 39543.05 },
      { id: "GS-010", location: "PABLICO PUMP STATION", engineModel: "1004TG13", engineSerial: "HC531579P13", engineMaker: "PERKINS LOVOL", altVoltage: "220", altKva: "50", altMaker: "MARELLI", runningHours: 3595.6 },
      { id: "GS-012", location: "VILLA PRINCESA PUMP STN", engineModel: "BF4M2011", engineSerial: "D20C412", engineMaker: "DEUTZ", altVoltage: "440", altKva: "50", altMaker: "MARELLI", runningHours: 7449 },
      { id: "GS-013", location: "PRINCE VILLE PUMP STATION", engineModel: "STAMFORD", engineSerial: "C02EEBC7T", engineMaker: "PERKINS", altVoltage: "440", altKva: "125", altMaker: "STAMFORD", runningHours: 2466 },
      { id: "GS-014", location: "MOTORPOOL COMPOUND", engineModel: "F0043", engineSerial: "U445552U", engineMaker: "PERKINS", altVoltage: "440", altKva: "87.5", altMaker: "FRONTIERS", runningHours: 2722.1 },
      { id: "GS-015", location: "PUMP CENTER COMPOUND", engineModel: "KTA19-G2", engineSerial: "41128867", engineMaker: "CUMMINS", altVoltage: "440", altKva: "625", altMaker: "STAMFORD", runningHours: null },
      { id: "GS-016", location: "LAPU LAPU WTP", engineModel: "KTA19-G4", engineSerial: "41166166", engineMaker: "CUMMINS", altVoltage: "440", altKva: "625", altMaker: "LEROY SOMER", runningHours: 4190.5 },
      { id: "GS-018", location: "INAGAWAN PUMP STATION", engineModel: "4JB1", engineSerial: "C24138", engineMaker: "ISUZU", altVoltage: "220", altKva: "31", altMaker: "", runningHours: 4849.09 },
      { id: "GS-019", location: "MAIN OFFICE", engineModel: "6CTA8.3-G2", engineSerial: "87606346", engineMaker: "CUMMINS", altVoltage: "220", altKva: "237", altMaker: "LEROY SOMER", runningHours: 11842.89 },
      { id: "GS-020", location: "LAPU LAPU WTP", engineModel: "6BT5.9-G2", engineSerial: "87067721", engineMaker: "CUMMINS", altVoltage: "440", altKva: "95", altMaker: "LEROY SOMER", runningHours: 1878.44 },
      { id: "GS-021", location: "MOTORPOOL COMPOUND", engineModel: "1104D-E44TA", engineSerial: "U209779X", engineMaker: "PERKINS", altVoltage: "220/440", altKva: "100", altMaker: "LEROY SOMER", runningHours: 33089.45 },
      { id: "GS-022", location: "MOTORPOOL COMPOUND", engineModel: "SD22", engineSerial: "391161", engineMaker: "NISSAN", altVoltage: "220", altKva: "20", altMaker: "DENYO", runningHours: 106.51 },
      { id: "GS-023", location: "PRINCE VILLE PS (TEMPORARY)", engineModel: "1104D-E44TA", engineSerial: "U234217Y", engineMaker: "PERKINS", altVoltage: "440", altKva: "100", altMaker: "LEROY SOMER", runningHours: 5541.51 },
      { id: "GS-024", location: "MOTORPOOL COMPOUND", engineModel: "1104D-E44TA", engineSerial: "U234205Y", engineMaker: "PERKINS", altVoltage: "440", altKva: "100", altMaker: "LEROY SOMER", runningHours: null },
      { id: "GS-025", location: "MOTORPOOL COMPOUND", engineModel: "1104D-E44TA", engineSerial: "U234212Y", engineMaker: "PERKINS", altVoltage: "440", altKva: "100", altMaker: "LEROY SOMER", runningHours: 9729.4 },
      { id: "GS-026", location: "CAMPO UNO DAM", engineModel: "SD22", engineSerial: "389352", engineMaker: "NISSAN", altVoltage: "220", altKva: "17.5/22", altMaker: "DENYO", runningHours: 8854 },
      { id: "GS-027", location: "MOTORPOOL COMPOUND", engineModel: "C240", engineSerial: "557858", engineMaker: "ISUZU", altVoltage: "220", altKva: "17.5/22", altMaker: "DENYO", runningHours: 477.48 },
      { id: "GS-028", location: "MOTORPOOL COMPOUND", engineModel: "F650", engineSerial: "1350603", engineMaker: "IVECO", altVoltage: "440", altKva: "126", altMaker: "DENYO", runningHours: 46.65 },
      { id: "GS-029", location: "STA.LUCIA PUMP STATION", engineModel: "F650", engineSerial: "1349999", engineMaker: "IVECO", altVoltage: "440", altKva: "126", altMaker: "DENYO", runningHours: 13783.1 },
      { id: "GS-030", location: "BALDOSANO PS", engineModel: "F650", engineSerial: "1350605", engineMaker: "IVECO", altVoltage: "440", altKva: "126", altMaker: "DENYO", runningHours: 8700.11 },
      { id: "GS-031", location: "MOTORPOOL COMPOUND", engineModel: "S3F", engineSerial: "005005", engineMaker: "MITSUBISHI", altVoltage: "240", altKva: "20/25", altMaker: "DENYO", runningHours: null },
      { id: "GS-032", location: "PRODUCTION SHOP", engineModel: "6GF-ME(188F)", engineSerial: "14084228", engineMaker: "LUTIAN", altVoltage: "230", altKva: "7.5", altMaker: "DENYO", runningHours: 330.3 },
      { id: "GS-033", location: "MAOYON PS (TEMPORARY)", engineModel: "4TNV98T-GGE", engineSerial: "W8281", engineMaker: "YANMAR", altVoltage: "230", altKva: "50", altMaker: "DENYO", runningHours: 34258.37 },
      { id: "GS-034", location: "IG WTP", engineModel: "4TNV98T-GGE", engineSerial: "W8333", engineMaker: "YANMAR", altVoltage: "230", altKva: "50", altMaker: "DENYO", runningHours: 22667.26 },
      { id: "GS-035", location: "30 MLD LAPU-LAPU WTP", engineModel: "F4GE/F650", engineSerial: "001410157", engineMaker: "IVECO", altVoltage: "240", altKva: "83", altMaker: "DENYO", runningHours: 7683.01 },
      { id: "GS-036", location: "BOS II PS (TEMPORARY)", engineModel: "6BT5.9-G2", engineSerial: "78337177", engineMaker: "CUMMINS", altVoltage: "440", altKva: "126", altMaker: "DENYO", runningHours: 2442.21 },
      { id: "GS-037", location: "MAOYON PS (TEMPORARY)", engineModel: "4TNV98T-GGE", engineSerial: "111635", engineMaker: "YANMAR", altVoltage: "220", altKva: "50", altMaker: "DENYO", runningHours: 5989.48 },
      { id: "GS-038", location: "MOTORPOOL COMPOUND", engineModel: "F650", engineSerial: "1458371", engineMaker: "IVECO", altVoltage: "220/440", altKva: "110", altMaker: "DENYO", runningHours: 4711.11 },
      { id: "GS-039", location: "ABUEG PS", engineModel: "F650", engineSerial: "1458388", engineMaker: "IVECO", altVoltage: "220/440", altKva: "110", altMaker: "DENYO", runningHours: 4780.21 },
      { id: "GS-040", location: "DA #1 PUMP STATION", engineModel: "F650", engineSerial: "1458372", engineMaker: "IVECO", altVoltage: "220/440", altKva: "110", altMaker: "DENYO", runningHours: 8988.6 },
      { id: "GS-041", location: "MOTORPOOL COMPOUND", engineModel: "4TNV98T-GGE", engineSerial: "111599", engineMaker: "YANMAR", altVoltage: "220", altKva: "50", altMaker: "DENYO", runningHours: 8 },
      { id: "GS-042", location: "MOTORPOOL COMPOUND", engineModel: "F650", engineSerial: "1494902", engineMaker: "IVECO", altVoltage: "220/440", altKva: "75", altMaker: "DENYO", runningHours: null },
      { id: "GS-043", location: "MANAEG BOOSTER STATION", engineModel: "F650", engineSerial: "1494904", engineMaker: "IVECO", altVoltage: "220", altKva: "75", altMaker: "DENYO", runningHours: 39763.57 },
      { id: "GS-044", location: "MOBILE GENSET/MACASAET PS", engineModel: "F650", engineSerial: "1452966", engineMaker: "IVECO", altVoltage: "220/440", altKva: "110", altMaker: "DENYO", runningHours: 48.69 },
      { id: "GS-045", location: "MOTORPOOL COMPOUND", engineModel: "4TNV98T-GGE", engineSerial: "111852", engineMaker: "YANMAR", altVoltage: "220", altKva: "50", altMaker: "DENYO", runningHours: 7966.28 },
      { id: "GS-046", location: "MOTORPOOL COMPOUND", engineModel: "F650", engineSerial: "1470772", engineMaker: "IVECO", altVoltage: "220", altKva: "", altMaker: "DENYO", runningHours: 693.39 },
      { id: "GS-047", location: "KALIPAY BOOSTER STATION", engineModel: "F650", engineSerial: "1485403", engineMaker: "IVECO", altVoltage: "220", altKva: "66", altMaker: "DENYO", runningHours: 6246.31 },
      { id: "GS-051", location: "ESTEBAN PS", engineModel: "B601", engineSerial: "1471113", engineMaker: "IVECO", altVoltage: "440", altKva: "120", altMaker: "DENYO", runningHours: 4271.17 },
      { id: "GS-052", location: "MOTORPOOL COMPOUND", engineModel: "F650", engineSerial: "1525118", engineMaker: "IVECO", altVoltage: "230", altKva: "60", altMaker: "DENYO", runningHours: 6487.53 },
      { id: "GS-053", location: "UV TREATMENT FACILITIES (IWAHIG)", engineModel: "F650", engineSerial: "1533982", engineMaker: "IVECO", altVoltage: "230", altKva: "83", altMaker: "DENYO", runningHours: 5330.2 },
      { id: "GS-054", location: "NHA VILLE PUMP STATION", engineModel: "F650", engineSerial: "1496195", engineMaker: "IVECO", altVoltage: "230", altKva: "83", altMaker: "DENYO", runningHours: 2499.57 },
      { id: "GS-055", location: "MOTORPOOL COMPOUND", engineModel: "YD480D", engineSerial: "Y171000421Z", engineMaker: "CHINA YANGDONG", altVoltage: "230", altKva: "16", altMaker: "DENYO", runningHours: 6175.1 },
      { id: "GS-056", location: "SAN RAFAEL", engineModel: "SG7500-S", engineSerial: "517120047", engineMaker: "SHARK DRIVING FORCE", altVoltage: "230", altKva: "7.5", altMaker: "DENYO", runningHours: 70.78 },
      { id: "GS-057", location: "IG WTP", engineModel: "KTA19-G3A", engineSerial: "41270984", engineMaker: "CUMMINS", altVoltage: "440", altKva: "625", altMaker: "DENYO", runningHours: 5366.43 },
      { id: "GS-058", location: "RIZAL OFFICE", engineModel: "GCTA8.362", engineSerial: "78505062", engineMaker: "CUMMINS", altVoltage: "220", altKva: "225", altMaker: "DENYO", runningHours: 888.4 },
      { id: "GS-059", location: "MACASAET PS (TEMPORARY)", engineModel: "F4GE0685B*F650", engineSerial: "001758225", engineMaker: "IVECO", altVoltage: "230/440", altKva: "150", altMaker: "DENYO", runningHours: 689.23 },
      { id: "GS-062", location: "30 MLD MONTIBLE TERUVIAN FACILITY", engineModel: "KT38-G", engineSerial: "41309275", engineMaker: "CUMMINS", altVoltage: "460", altKva: "850", altMaker: "LEROY SOMER", runningHours: 990.13 },
      { id: "GS-063", location: "30 MLD LAPU LAPU WTP", engineModel: "KT38-G", engineSerial: "41309279", engineMaker: "CUMMINS", altVoltage: "460", altKva: "850", altMaker: "LEROY SOMER", runningHours: 1922.6 },
      { id: "GS-064", location: "30 MLD MONTIBLE TERUVIAN FACILITY", engineModel: "KT38-G", engineSerial: "41309277", engineMaker: "CUMMINS", altVoltage: "460", altKva: "850", altMaker: "LEROY SOMER", runningHours: 545.2 },
      { id: "GS-065", location: "CAMPO UNO (TEMPORARY)", engineModel: "KT38-G", engineSerial: "SO21476", engineMaker: "CUMMINS", altVoltage: "460", altKva: "225", altMaker: "LEROY SOMER", runningHours: 134 },
      { id: "GS-066", location: "30 MLD MONTIBLE TERUVIAN FACILITY", engineModel: "KT38-G", engineSerial: "82306525", engineMaker: "CUMMINS", altVoltage: "460", altKva: "100", altMaker: "LEROY SOMER", runningHours: 67.5 },
      { id: "GS-067", location: "30 MLD LAPU-LAPU WTP", engineModel: "KTAA19-G5", engineSerial: "41310388", engineMaker: "CUMMINS", altVoltage: "460", altKva: "650", altMaker: "LEROY SOMER", runningHours: 4358.35 },
      { id: "GS-068", location: "—", engineModel: "KTAA19-G5", engineSerial: "41310391", engineMaker: "CUMMINS", altVoltage: "460", altKva: "650", altMaker: "LEROY SOMER", runningHours: 3865.47 },
      { id: "GS-069", location: "—", engineModel: "", engineSerial: "", engineMaker: "", altVoltage: "220", altKva: "15", altMaker: "", runningHours: null },
      { id: "PE-011", location: "BOURNED DRILLING (CONST.)", engineModel: "4D30", engineSerial: "19181", engineMaker: "MITSUBISHI", altVoltage: "220", altKva: "15", altMaker: "DENYO", runningHours: null },
      { id: "POW-021", location: "MOTOR POOL (DEFECTIVE)", engineModel: "ND60-5", engineSerial: "09591", engineMaker: "NISSAN", altVoltage: "220", altKva: "62.5", altMaker: "", runningHours: 793.53 },
      { id: "POW-214", location: "SAN RAFAEL", engineModel: "AYD15", engineSerial: "18W073068", engineMaker: "YANGDONG", altVoltage: "220", altKva: "15", altMaker: "YANGDONG", runningHours: 9375 },
      { id: "POW-196", location: "LABORATORY (MOTORPOOL)", engineModel: "4TNV88-GGE", engineSerial: "6030.1", engineMaker: "YANMAR", altVoltage: "220", altKva: "20", altMaker: "POWER PLUS", runningHours: null },
      { id: "AC-01", location: "CAMPO UNO DAM", engineModel: "PDS175", engineSerial: "", engineMaker: "AIRMAN", altVoltage: "", altKva: "", altMaker: "", runningHours: 6080.8 },
      { id: "TSG-117", location: "MOTORPOOL COMPOUND", engineModel: "XATS156", engineSerial: "", engineMaker: "ATLASCOPCO", altVoltage: "", altKva: "", altMaker: "", runningHours: 3166.1 },
    ];

    // ─── RUP (Return Unserviceable Property) ───
    // Gensets classified as RUP stay in the database with ALL their data (specs, hours, repairs, PM, inspections)
    // but are excluded from fleet totals, status counts, analytics, PM alerts and reports.
    // Keyed by genset id. Source: Unserviceable_GS.xls (RUP register).
    const RUP_INITIAL = {
      "GS-002": {
        "date": "2022-09-30",
        "rupNo": "2022-09-0062",
        "assetCode": "19999990",
        "propertyNo": "GS 002",
        "qty": 1,
        "description": "Generator Set, 40 KVA Outdoor Type, Brand: Hino Engine; Model: DM#100-73430 (M#1141114 / M#235-1101)",
        "dateAcquired": "2005-05-09",
        "acquisitionCost": 299500,
        "remarks": "Obsolete. Main engine parts are not easily obtainable and partially submerged in flood water during typhoon Odette.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-015": {
        "date": "2020-02-27",
        "rupNo": "2020-02-0034",
        "assetCode": "19999990",
        "propertyNo": "GS 015",
        "qty": 1,
        "description": "Generator Set, 625 KVA, 440/220 Volts, 3 Phase, 60Hz, with ATS Engine Model: KTA19-G2-41128867; Cummins Alternator Model: HC544F-C023036/8 Stamford Model and 1 assy radiator cummins engine model: KTA 19-G2 (replacement of parts)",
        "dateAcquired": "2010-06-17",
        "acquisitionCost": 3710500,
        "remarks": "",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-003": {
        "date": "2021-03-05",
        "rupNo": "2021-03-0030",
        "assetCode": "19999990",
        "propertyNo": "GS 003",
        "qty": 1,
        "description": "Generator Set, 40 KVA Outdoor Type, Brand: Hino Engine; Model: DM#100; (M#1141114 / M#235-1101) Note: Mobile",
        "dateAcquired": "2005-05-09",
        "acquisitionCost": 299500,
        "remarks": "Engine obsolete spare parts; dilapidated genset frame and chassis. main alternator cor winding insulation resistance is down AVR is defective and grounded control wiring.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-022": {
        "date": "2024-06-18",
        "rupNo": "2024-06-0058",
        "assetCode": "19999990",
        "propertyNo": "GS 022",
        "qty": 1,
        "description": "Generator Set, Airman Genset (Slightly used) (Model: SDG weather proof built in Fuel Tank Capacity: approx. 65 liters; Engine Model: Nissan SD22 Diesel Driven; Prime Output: 20 KVA Standby; Phase: Dual (Single /Three Phase) AC Voltage: 220 Volts; Rated Frequency: 60 Hz Enclosure)",
        "dateAcquired": "2014-05-27",
        "acquisitionCost": 212800,
        "remarks": "Extended service life and unavailability of crictical spare parts.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-032": {
        "date": "2024-06-18",
        "rupNo": "2024-06-0059",
        "assetCode": "19999990",
        "propertyNo": "GS 032",
        "qty": 1,
        "description": "Generator Set, 7.5 KVA, Single Phase, Diesel Generator (Brand: Lutian; Model: 6GF-ME; Rated Voltage: 230V; Frequency: 60Hz; Max AC Output: 6.2kw; Rated AC Output: 5.8kw)",
        "dateAcquired": "2016-09-14",
        "acquisitionCost": 64205,
        "remarks": "Extended service life and unavailability of crictical spare parts.",
        "returnedBy": "JIMMY G. PADO\u00d1A",
        "status": "Approved"
      },
      "GS-013": {
        "date": "2024-07-01",
        "rupNo": "2024-07-0062",
        "assetCode": "19999990",
        "propertyNo": "GS 013",
        "qty": 1,
        "description": "Generator Set, Perkins, 100 KVA (Slightly used) (Rated Power Factor: 0.8; Rated Frequency Dual: 50/60Hz; Rated Speed: 60Hz -1800rpm; Rated Voltage Dual: 440/220V / 3 phase; Degree of protection (cubicle)-ip54; Capacity of Fuel Tank: 400L; with ATS; Engine S/N: C02EEBC7T; Alternator Model: UC1274D16-C02608078; Brand: Stamford)",
        "dateAcquired": "2010-05-21",
        "acquisitionCost": 975000,
        "remarks": "Extended service life and unavailability of critical spare parts.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-023": {
        "date": "2025-10-07",
        "rupNo": "2025-10-0030",
        "assetCode": "10698990",
        "propertyNo": "GS 023",
        "qty": 1,
        "description": "Generator Set, Atlas Copco (Model: 1104D-E44TA; Engine S/N: NJ51617*U234217Y; Alternator Model: LSA 44.3S5J 6/4; S/N: 318297/6; Maker: Leroy Somer (USA); Capacity: 110 KVA (88kw) pr 100 KVA (80kw)",
        "dateAcquired": "2015-03-19",
        "acquisitionCost": 1498000,
        "remarks": "The unit sustained catastrophic fire damage resulting in complete destruction of the electrical system and severe thermal damage to mechanical components.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-035": {
        "date": "2026-04-08",
        "rupNo": "2026-04-0023",
        "assetCode": "10698990",
        "propertyNo": "GS 035",
        "qty": 1,
        "description": "Generator Set with accessories, 70 KVA, Dual Voltage (Brand: HUUTOAN; Model: HT5F8; S/N: 11-170300018; Rating: 73/83 kva; 183.3 amps; 3 phase; 133 / 230 volt; 60Hz / ENGINE- Brand: IVECO; Model: F4GEO485C *F650; S/N: 001410157 / ALTERNATOR - Brand: MECC ALTE; Model: ECP32 4L4; S/N: 0001906725)",
        "dateAcquired": "2017-03-16",
        "acquisitionCost": 1040000,
        "remarks": "Busted starter motor, damaged digital controller, burned main alternator winding and damaged charging alternator.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-052": {
        "date": "2026-04-08",
        "rupNo": "2026-04-0024",
        "assetCode": "10698990",
        "propertyNo": "GS 052",
        "qty": 1,
        "description": "Generator Set with accessories, 60 KVA, Primepower, Dual Voltage (Brand: HUUTOAN; Model: HT5F6; S/N: 17W3570756re-tappable, 3 phase, 60hz, 12 leads, 4 pole, 1800 RPM, mechanical governor, with sound proof canopy)",
        "dateAcquired": "2018-03-16",
        "acquisitionCost": 978000,
        "remarks": "Damaged starter motor, injection pump and injectors need cleaning and calibration, recommended for engine overhauling. Total cost of repair will exceed 30% of the purchased cost.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-046": {
        "date": "2026-04-08",
        "rupNo": "2026-04-0025",
        "assetCode": "10698990",
        "propertyNo": "GS 046",
        "qty": 1,
        "description": "Generator Set with accessories, 60 KVA, 3 phase, Primepower, Dual Voltage (230 & 440vac) re-tappable, 60hz, 12 leads, 4-pole, mechanical governor with soundproof canopy (Brand: HUUTOAN; Model: HT5F6; S/N: 17W2280481 / RATING - KVA: 66/73; Amps: 173; Pf: 0.8; KW: 53/58; Phase: 3; Rpm: 1800; Volt: 220/440; Hz: 60 / ENGINE - Brand: IVECO; Model: F4GE0455A \"F650\"; S/N: 1470772 / ALTERNATOR - Brand: MECC ALTE; Model: ECP322M4; Excite Volt: 22.3; Exciter Amps: 2.1; S/N: H055679)",
        "dateAcquired": "2017-12-29",
        "acquisitionCost": 984000,
        "remarks": "Damaged engine block. Injection pump and injectors need cleaning and calibration, damaged digital controller display, Total cost of repair will exceed 30% of purchased cost.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-027": {
        "date": "2026-04-08",
        "rupNo": "2026-04-0026",
        "assetCode": "10698990",
        "propertyNo": "GS 027",
        "qty": 1,
        "description": "Generator Set, 20 KVA, DENYO (Slightly used) (Model: DCA20SSN; Engine Model: Diesel Driven; Prime Output: 20 KVA; Standby Output: 22KVA; Number of Phase: Dual (Single/Three Phase) AC Voltage: 220 Volts; Rated Frequency: 60 Hertz; Enclosure: Weather Proof, Box Type, Built-in Fuel Tank Capacity: Approx. 65 Liters)",
        "dateAcquired": "2014-11-12",
        "acquisitionCost": 250000,
        "remarks": "Obsolete spare parts. Injection pump and injectors need cleaning and calibration. Total cost of repair will exceed 30% of purchased cost.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      },
      "GS-016": {
        "date": "2026-06-11",
        "rupNo": "2026-06-0039",
        "assetCode": "10698990",
        "propertyNo": "GS 016",
        "qty": 1,
        "description": "Generator Set, Cummins, 625 KVA (Engine Model: KTA19-G4-41166166; Alternator Model: LSA: 47.255J6/4-040332001; Brand: Leroy Somer; Including 1 unit heavy duty automatic trickle charger; 1 unit dry type step down transformer 225 KVA, 440/220 volts, 3-phase, in NEMA 12 enclosure; 1 unit manual transfer switch rated & designed for 625 KVA genset; 100 meters THHN 500mm stranded copper wire; 18 pcs terminal lug copper, for 500 MCM wire allen screw type; 9 pcs solderless connector copper fit to splice 2 pcs 500mm wire; 9 pcs RSC pipe 4\"\u00f8 x 3m electrical conduit; 8 pcs RSC coupling 4\"\u00f8; 3 pcs RSC long span elbow 4\"\u00f8; 1 pc terminal block w/ 6 terminals & w/ jumper at terminal 1 & 3, 2 & 4, 3 & 6 1000 amps frame",
        "dateAcquired": "2012-04-19",
        "acquisitionCost": 4397300,
        "remarks": "Inefficient fuel injection system or internal mechanical failure.",
        "returnedBy": "CESAR G. GAVILAN",
        "status": "Approved"
      }
    };

    const RUP_UNIT_LABELS = {
      location: "Location", engineMaker: "Engine Maker", engineModel: "Engine Model", engineSerial: "Engine Serial No.",
      altVoltage: "Voltage", altKva: "Capacity (kVA)", altMaker: "Alternator Maker", runningHours: "Running Hours",
      status: "Status in database", fuelConsumption: "Fuel Consumption", oilConsumption: "Oil Consumption",
      fuelTankCapacity: "Fuel Tank Capacity", dateBooked: "Date Booked / Acquired", acquisitionCost: "Acquisition Cost",
      usefulLife: "Useful Life (yrs)", fullyDepreciated: "Fully Depreciated", notes: "Notes / Remarks",
    };
    function __rupPeso(n) {
      const v = parseFloat(String(n == null ? "" : n).replace(/,/g, ""));
      return isNaN(v) ? "\u2014" : "\u20b1" + v.toLocaleString("en-PH");
    }
    function __rupEsc(s) {
      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    function __rupDescribe(u) {
      if (!u) return "";
      const parts = ["Generator Set"];
      if (u.altKva) parts.push(u.altKva + " KVA");
      const eng = [u.engineMaker, u.engineModel].filter(Boolean).join(" ");
      if (eng) parts.push("Engine: " + eng);
      if (u.engineSerial) parts.push("S/N: " + u.engineSerial);
      return parts.join(", ");
    }

    // Initial repair history data (from Excel)
    const INITIAL_REPAIRS = {
      "GS-004": [
        { id: "R001", date: "2021-03-15", type: "Preventive Maintenance", description: "Oil change, filter replacement, belt inspection", technician: "J. Santos", cost: "12500", status: "Completed" },
        { id: "R002", date: "2022-08-10", type: "Corrective Repair", description: "Injector pump overhaul, fuel system cleaning", technician: "M. Reyes", cost: "45000", status: "Completed" },
        { id: "R003", date: "2023-11-20", type: "Preventive Maintenance", description: "Major overhaul - 40,000 hr service", technician: "J. Santos", cost: "85000", status: "Completed" },
      ],
      "GS-009": [
        { id: "R004", date: "2020-05-12", type: "Corrective Repair", description: "Governor replacement, engine tune-up", technician: "R. Cruz", cost: "32000", status: "Completed" },
        { id: "R005", date: "2022-02-18", type: "Preventive Maintenance", description: "Coolant flush, thermostat replacement", technician: "M. Reyes", cost: "8500", status: "Completed" },
        { id: "R006", date: "2024-01-05", type: "Emergency Repair", description: "Crankshaft seal replacement - oil leak", technician: "J. Santos", cost: "15000", status: "Completed" },
      ],
      "GS-021": [
        { id: "R007", date: "2021-09-22", type: "Preventive Maintenance", description: "30,000 hr PM service - full inspection", technician: "R. Cruz", cost: "55000", status: "Completed" },
        { id: "R008", date: "2023-04-14", type: "Corrective Repair", description: "AVR replacement, alternator re-winding", technician: "E. Lim", cost: "28000", status: "Completed" },
      ],
      "GS-043": [
        { id: "R009", date: "2019-07-30", type: "Corrective Repair", description: "Engine rebuild - worn piston rings", technician: "J. Santos", cost: "120000", status: "Completed" },
        { id: "R010", date: "2022-12-01", type: "Preventive Maintenance", description: "Annual PM - 39,000 hr inspection", technician: "M. Reyes", cost: "18000", status: "Completed" },
      ],
      "GS-033": [
        { id: "R011", date: "2020-11-08", type: "Preventive Maintenance", description: "Valve clearance adjustment, fuel injectors cleaned", technician: "R. Cruz", cost: "9500", status: "Completed" },
        { id: "R012", date: "2023-06-17", type: "Emergency Repair", description: "Cooling fan belt failure - emergency replacement", technician: "J. Santos", cost: "4200", status: "Completed" },
        { id: "R013", date: "2024-03-25", type: "Preventive Maintenance", description: "Major service - 34,000 hr milestone", technician: "M. Reyes", cost: "72000", status: "Completed" },
      ],
      "GS-019": [
        { id: "R014", date: "2021-06-10", type: "Preventive Maintenance", description: "Oil/filter change, battery replacement", technician: "E. Lim", cost: "11000", status: "Completed" },
        { id: "R015", date: "2023-09-05", type: "Corrective Repair", description: "Turbocharger replacement", technician: "J. Santos", cost: "65000", status: "Completed" },
      ],
    };

    // ─── SHARED CONSTANTS ──────────────────────────────────────────────────
    const REPAIR_TYPE_COLORS = {
      "Preventive Maintenance": { color: "#22c55e", bg: "#052e16" },
      "Corrective Repair":      { color: "#f59e0b", bg: "#2d1a00" },
      "Emergency Repair":       { color: "#ef4444", bg: "#3b0a0a" },
      "Overhaul":               { color: "#818cf8", bg: "#1e1b4b" },
      "Other":                  { color: "#64748b", bg: "#1e293b" },
    };

    const STATUS_OPTS   = ["Operational","Under Repair","Decommissioned"];
    const STATUS_COLORS = { "Operational":"#22c55e", "Under Repair":"#ef4444", "Decommissioned":"#64748b" };

    const HOUR_THRESHOLDS = { low: 5000, medium: 20000, high: 35000 };
    try { const __cfg = JSON.parse(localStorage.getItem("ppcwd_config") || "null"); if (__cfg && __cfg.hours) { HOUR_THRESHOLDS.low = +__cfg.hours.low || HOUR_THRESHOLDS.low; HOUR_THRESHOLDS.medium = +__cfg.hours.medium || HOUR_THRESHOLDS.medium; HOUR_THRESHOLDS.high = +__cfg.hours.high || HOUR_THRESHOLDS.high; } } catch {}

    function getHourStatus(hours) {
      if (hours === null || hours === undefined) return { label: "No Data", color: "#64748b", bg: "#1e293b" };
      if (hours >= HOUR_THRESHOLDS.high)   return { label: "Critical",  color: "#ef4444", bg: "#3b0a0a" };
      if (hours >= HOUR_THRESHOLDS.medium) return { label: "High",      color: "#f59e0b", bg: "#2d1a00" };
      if (hours >= HOUR_THRESHOLDS.low)    return { label: "Moderate",  color: "#22c55e", bg: "#052e16" };
      return                                      { label: "Low",       color: "#4db8e8", bg: "#0c1a2e" };
    }

    // Health score: 0–100. Factors: running hours (40pts), repairs (30pts),
    //   critical repair types (20pts), unit status (10pts), PM compliance (20pts).
    // pmStatus is the result of getPmStatus() — pass null if unavailable.
    function calculateHealthScore(unit, repairs, pmStatus) {
      let score = 100;

      // ① Running hours penalty (max -40)
      if (unit.runningHours === null)                                score -= 10;
      else if (unit.runningHours >= HOUR_THRESHOLDS.high)           score -= 40;
      else if (unit.runningHours >= HOUR_THRESHOLDS.medium)         score -= 25;
      else if (unit.runningHours >= HOUR_THRESHOLDS.low)            score -= 10;

      // ② Repair frequency penalty (max -30)
      if (repairs && repairs.length >= 5)                            score -= 30;
      else if (repairs && repairs.length >= 3)                       score -= 20;
      else if (repairs && repairs.length >= 1)                       score -= 10;

      // ③ Corrective/Emergency repair penalty (max -20)
      const crit = repairs ? repairs.filter(r =>
        r.type === "Corrective Repair" || r.type === "Emergency Repair").length : 0;
      if (crit >= 3)                                                 score -= 20;
      else if (crit >= 1)                                            score -= 10;

      // ④ Unit operational status penalty (max -10 / zeroed)
      if (unit.status === "Under Repair")                            score -= 10;
      else if (unit.status === "Decommissioned")                     return 0;

      // ⑤ PM compliance penalty (max -20) — only applied when PM is scheduled
      if (pmStatus) {
        if      (pmStatus.label === "OVERDUE")   score -= 20;
        else if (pmStatus.label === "DUE SOON")  score -= 12;
        else if (pmStatus.label === "UPCOMING")  score -= 5;
        // "OK" → no penalty
      }

      return Math.max(0, score);
    }

    function getHealthColor(score) {
      if (score >= 80) return { label: "Excellent", color: "#22c55e", bg: "#052e16" };
      if (score >= 60) return { label: "Good",      color: "#4db8e8", bg: "#0c1a2e" };
      if (score >= 40) return { label: "Fair",      color: "#f59e0b", bg: "#2d1a00" };
      return                  { label: "Poor",      color: "#ef4444", bg: "#3b0a0a" };
    }

    function calculateTotalCost(repairs) {
      if (!repairs || repairs.length === 0) return 0;
      return repairs.reduce((sum, r) => sum + (parseFloat(r.cost) || 0), 0);
    }

    function calculateCostPerHour(unit, repairs) {
      if (!unit.runningHours || unit.runningHours === 0) return 0;
      return (calculateTotalCost(repairs) / unit.runningHours).toFixed(2);
    }

    // Table column definitions (key = data field; _ prefix = computed/virtual)
    const COLS = [
      { key: "id",           label: "Genset No."    },
      { key: "location",     label: "Location"      },
      { key: "engineMaker",  label: "Engine Maker"  },
      { key: "engineModel",  label: "Engine Model"  },
      { key: "engineSerial", label: "Engine Serial" },
      { key: "altVoltage",   label: "Voltage"       },
      { key: "altKva",       label: "kVA"           },
      { key: "altMaker",     label: "Alternator"    },
      { key: "runningHours", label: "Running Hours" },
      { key: "_unitStatus",  label: "Unit Status"   },
      { key: "_pm",          label: "PM Status"     },
      { key: "_repairs",     label: "Repairs"       },
    ];

    const COLORS = ["#4db8e8","#818cf8","#34d399","#fb923c","#f472b6","#a3e635","#facc15","#60a5fa"];

    const inputStyle = { background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: 6, color: "var(--text)", padding: "8px 12px", width: "100%", fontSize: 13, outline: "none" };
    const labelStyle = { fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4, display: "block" };

    // Highlight search term in text
    function HighlightMatch({ text, query }) {
      if (!query || !text) return React.createElement(React.Fragment, null, text || "—");
      const q = query.toLowerCase();
      const str = String(text);
      const idx = str.toLowerCase().indexOf(q);
      if (idx === -1) return React.createElement(React.Fragment, null, str);
      return React.createElement(React.Fragment, null,
        str.slice(0, idx),
        React.createElement("mark", { style: { background: "#f5c51844", color: "#f5c518", borderRadius: 2, padding: "0 1px" } }, str.slice(idx, idx + q.length)),
        str.slice(idx + q.length)
      );
    }

    // Reusable ref callback for horizontal scroll overflow indicator
    function scrollOverflowRef(el) {
      if (!el) return;
      const check = () => el.classList.toggle("has-overflow", el.scrollWidth > el.clientWidth + 4);
      check();
      new ResizeObserver(check).observe(el);
    }

    // ─── STATUS BADGE HELPER ─────────────────────────────────────────────────
    function StatusBadge({ status }) {
      const s = status || "Operational";
      const color = STATUS_COLORS[s] || "#22c55e";
      const icon = s === "Under Repair" ? "🔧" : s === "Standby" ? "◌" : s === "Decommissioned" ? "✕" : "●";
      return React.createElement("span", {
        className: "badge",
        style: { background: color + "18", color, border: `1px solid ${color}44` }
      }, React.createElement("span", { style: { fontSize: 8 } }, icon), s);
    }

    // ─── VOLTAGE DISPLAY HELPER ──────────────────────────────────────────────
    function VoltageDisplay({ voltage }) {
      if (!voltage) return React.createElement("span", { style: { color: "var(--dim)" } }, "—");
      const parts = String(voltage).split("/").map(function(v){ return v.trim(); }).filter(Boolean);
      if (parts.length === 1) {
        return React.createElement("span", { style: { fontWeight: 600 } }, parts[0] + "V");
      }
      const colors = ["#4db8e8", "#818cf8"];
      const bgs    = ["#0c1a2e", "#1e1b4b"];
      const children = [];
      parts.forEach(function(v, i) {
        children.push(React.createElement("span", {
          key: "v" + i,
          style: {
            background: bgs[i % bgs.length],
            color: colors[i % colors.length],
            border: "1px solid " + colors[i % colors.length] + "55",
            borderRadius: 4,
            padding: "1px 6px",
            fontSize: "0.85em",
            fontWeight: 700,
            letterSpacing: "0.5px",
            whiteSpace: "nowrap",
          }
        }, v + "V"));
        if (i < parts.length - 1) {
          children.push(React.createElement("span", {
            key: "sep" + i,
            style: { color: "var(--dim)", fontSize: "0.8em" }
          }, "/"));
        }
      });
      return React.createElement("span", {
        style: { display: "inline-flex", alignItems: "center", gap: 4 }
      }, children);
    }

    // Shared print-window styles (injected into popup windows for genset/PM reports)
    const PRINT_CSS_SHARED = `
      body { font-family: Arial, sans-serif; font-size: 11px; margin: 20px; color: #000; }
      h1 { font-size: 15px; margin: 0; }
      h2 { font-size: 12px; color: #555; margin: 4px 0 14px; }
      .hdr { text-align: center; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 16px; }
      table { width: 100%; border-collapse: collapse; }
      th { background: #1a3a5c; color: #fff; padding: 6px 8px; text-align: left; font-size: 10px; }
      td { padding: 5px 8px; border-bottom: 1px solid #ddd; font-size: 10px; }
      tr:nth-child(even) { background: #f5f5f5; }
      .ft { margin-top: 20px; font-size: 9px; color: #777; border-top: 1px solid #ccc; padding-top: 6px; }
      @media print { body { margin: 8px; } }
    `;

    // ── PRINT PERIOD PICKER — proper component so hooks are legal ────────────
    function PrintPeriodModal({ unit, repairs: baseRepairs, onClose, onPrint }) {
      const isGlobal = !unit;
      const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

      const allDates = (baseRepairs || []).map(r => r.date).filter(Boolean).sort();
      const years = [...new Set(allDates.map(d => d.slice(0, 4)))].sort((a, b) => b - a);

      const [pMode,  setPMode]  = React.useState("all");
      const [pYear,  setPYear]  = React.useState(years[0] || String(new Date().getFullYear()));
      const [pMonth, setPMonth] = React.useState("01");

      const filtered = React.useMemo(() => {
        if (pMode === "all")   return baseRepairs;
        if (pMode === "year")  return baseRepairs.filter(r => r.date && r.date.startsWith(pYear));
        if (pMode === "month") return baseRepairs.filter(r => r.date && r.date.startsWith(`${pYear}-${pMonth}`));
        return baseRepairs;
      }, [pMode, pYear, pMonth, baseRepairs]);

      const periodLabel =
        pMode === "all"   ? "All Records" :
        pMode === "year"  ? `Year ${pYear}` :
        `${MONTH_NAMES[parseInt(pMonth, 10) - 1]} ${pYear}`;

      const totalCostFiltered = filtered.reduce((s, r) => s + (parseFloat(r.cost) || 0), 0);
      const btnBase = { border: "none", cursor: "pointer", borderRadius: 6, fontFamily: "'Courier New', monospace", fontSize: 11, padding: "7px 16px", fontWeight: 700, transition: "all .15s" };

      return (
        <div onClick={onClose}
          style={{ position: "fixed", inset: 0, zIndex: 9999, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={e => e.stopPropagation()}
            style={{ background: "#071828", border: "1px solid #1e3a4a", borderRadius: 16, width: "100%", maxWidth: 480, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.85)" }}>

            {/* Header */}
            <div style={{ padding: "18px 24px 14px", background: "#06101e", borderBottom: "1px solid #1e3a4a", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#f59e0b", letterSpacing: 1 }}>🖨 PRINT REPAIR HISTORY</div>
                <div style={{ fontSize: 10, color: "#475569", marginTop: 3 }}>
                  {isGlobal ? "Global Repair Log" : `Unit: ${unit.id} — ${unit.location}`}
                </div>
              </div>
              <div onClick={onClose}
                style={{ width: 24, height: 24, borderRadius: "50%", background: "#0a1220", border: "1px solid #1e3a4a", color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 12 }}>✕</div>
            </div>

            {/* Body */}
            <div style={{ padding: "20px 24px" }}>

              {/* Period mode selector */}
              <div style={{ fontSize: 9, color: "#475569", letterSpacing: 1.5, fontWeight: 700, marginBottom: 10 }}>SELECT COVERAGE PERIOD</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
                {[
                  { key: "all",   label: "📋 ALL RECORDS" },
                  { key: "year",  label: "📅 BY YEAR" },
                  { key: "month", label: "🗓 BY MONTH" },
                ].map(opt => (
                  <button key={opt.key} onClick={() => setPMode(opt.key)}
                    style={{ ...btnBase, flex: 1,
                      background: pMode === opt.key ? "#f59e0b" : "#0a1220",
                      color:      pMode === opt.key ? "#000"    : "#64748b",
                      border:     pMode === opt.key ? "1px solid #f59e0b" : "1px solid #1e3a4a" }}>
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Year selector */}
              {(pMode === "year" || pMode === "month") && (
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 9, color: "#475569", letterSpacing: 1.5, fontWeight: 700, marginBottom: 8 }}>YEAR</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {years.length > 0 ? years.map(y => (
                      <button key={y} onClick={() => setPYear(y)}
                        style={{ ...btnBase, padding: "5px 14px",
                          background: pYear === y ? "#1a3a5c" : "#0a1220",
                          color:      pYear === y ? "#4db8e8" : "#475569",
                          border:     pYear === y ? "1px solid #4db8e8" : "1px solid #1e3a4a" }}>
                        {y}
                      </button>
                    )) : (
                      <input type="number" value={pYear} min="2000" max="2099"
                        onChange={e => setPYear(e.target.value)}
                        style={{ background: "#0a1220", border: "1px solid #1e3a4a", borderRadius: 6, color: "#e2e8f0", padding: "6px 10px", fontSize: 12, fontFamily: "'Courier New', monospace", width: 100, outline: "none" }} />
                    )}
                  </div>
                </div>
              )}

              {/* Month selector */}
              {pMode === "month" && (
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 9, color: "#475569", letterSpacing: 1.5, fontWeight: 700, marginBottom: 8 }}>MONTH</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 6 }}>
                    {MONTH_NAMES.map((m, i) => {
                      const mm = String(i + 1).padStart(2, "0");
                      const hasRecords = (baseRepairs || []).some(r => r.date && r.date.startsWith(`${pYear}-${mm}`));
                      return (
                        <button key={mm} onClick={() => { if (hasRecords) setPMonth(mm); }}
                          style={{ ...btnBase, padding: "5px 4px", fontSize: 10,
                            background: pMonth === mm ? "#2d1a00" : "#0a1220",
                            color:      pMonth === mm ? "#f59e0b" : hasRecords ? "#64748b" : "#1e293b",
                            border:     pMonth === mm ? "1px solid #f59e0b" : hasRecords ? "1px solid #1e3a4a" : "1px solid #0f1a28",
                            opacity:    hasRecords ? 1 : 0.38, cursor: hasRecords ? "pointer" : "default" }}>
                          {m.slice(0, 3).toUpperCase()}
                        </button>
                      );
                    })}
                  </div>
                  {!(baseRepairs || []).some(r => r.date && r.date.startsWith(`${pYear}-${pMonth}`)) && (
                    <div style={{ fontSize: 10, color: "#ef4444", marginTop: 8 }}>⚠ No records for {MONTH_NAMES[parseInt(pMonth, 10) - 1]} {pYear}</div>
                  )}
                </div>
              )}

              {/* Preview strip */}
              <div style={{ background: "#040c18", border: "1px solid #1e3a4a", borderRadius: 8, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 9, color: "#334155", letterSpacing: 1.5, marginBottom: 4 }}>COVERAGE PERIOD</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>{periodLabel}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 9, color: "#334155", letterSpacing: 1.5, marginBottom: 4 }}>RECORDS TO PRINT</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: filtered.length > 0 ? "#4db8e8" : "#ef4444" }}>
                    {filtered.length} record{filtered.length !== 1 ? "s" : ""}
                    {totalCostFiltered > 0 && (
                      <span style={{ fontSize: 10, color: "#f59e0b", marginLeft: 8 }}>
                        ₱{totalCostFiltered.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  disabled={filtered.length === 0}
                  onClick={() => onPrint(unit, filtered, periodLabel)}
                  style={{ ...btnBase, flex: 1, background: filtered.length > 0 ? "#f59e0b" : "#1e293b",
                    color: filtered.length > 0 ? "#000" : "#475569", fontSize: 12, padding: "10px 0",
                    opacity: filtered.length > 0 ? 1 : 0.5, cursor: filtered.length > 0 ? "pointer" : "not-allowed" }}>
                  🖨 PRINT {periodLabel.toUpperCase()}
                </button>
                <button onClick={onClose}
                  style={{ ...btnBase, background: "transparent", color: "#475569", border: "1px solid #1e3a4a", padding: "10px 18px" }}>
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // ── Standalone data loader ───────────────────────────────────────────
    // Baked-in data (window.__PPCWD_DATA__, written by EXPORT HTML) is the starting
    // point on every terminal. Browser-saved data only wins when the user has edited
    // or imported on top of THAT SAME baked version (matching exportDate stamp).
    window.__ppcwdReady = false; window.__ppcwdTouched = false;
    function __ppcwdBase() { return String((window.__PPCWD_DATA__ || {}).exportDate || ""); }
    function __loadStore(lsKey, embKey, fallback) {
      var emb = window.__PPCWD_DATA__;
      var embHas = !!(emb && emb[embKey] !== undefined && emb[embKey] !== null);
      var useLocal = !embHas;
      if (embHas) {
        try { useLocal = localStorage.getItem("ppcwd_dirty") === "1" && localStorage.getItem("ppcwd_base") === __ppcwdBase(); }
        catch (e) { useLocal = false; }
      }
      if (useLocal) { try { var s = localStorage.getItem(lsKey); if (s) return JSON.parse(s); } catch (e) {} }
      return embHas ? emb[embKey] : fallback;
    }
    // Manual PM entries: one array per unit. Entries are the same if they share an id, or date+hours+service+JO.
    function __pmKey(e) { e = e || {}; return (e.id != null && e.id !== "") ? "i" + e.id : [e.date, e.hours, e.service || e.description, e.jo || e.jobOrderNo].join("|"); }
    // Safety net: also pull in any manual PM entries still sitting in THIS browser's saved copy,
    // so a baked-in file or a failed import can never hide service history that was already saved here.
    function __recoverManual(base) {
      var out = {}; Object.keys(base || {}).forEach(function (k) { out[k] = Array.isArray(base[k]) ? base[k].slice() : []; });
      try {
        var raw = localStorage.getItem("ppcwd_manual_pm"); var ls = raw ? JSON.parse(raw) : null;
        if (ls && typeof ls === "object") Object.keys(ls).forEach(function (k) {
          if (!Array.isArray(ls[k])) return;
          var cur = out[k] || (out[k] = []); var seen = {}; cur.forEach(function (e) { seen[__pmKey(e)] = 1; });
          ls[k].forEach(function (e) { if (e && typeof e === "object" && !seen[__pmKey(e)]) { cur.push(e); seen[__pmKey(e)] = 1; } });
        });
      } catch (e) {}
      return out;
    }
    function __markDirty() { try { localStorage.setItem("ppcwd_base", __ppcwdBase()); localStorage.setItem("ppcwd_dirty", "1"); } catch (e) {} }
    // ── Supabase (server-side auth + shared data) ─────────────────────────
    // Active only when window.__PPCWD_SUPABASE__ has url + anonKey. When inactive the
    // app behaves exactly as before (baked-in/localStorage data; Admin sign-in fails closed).
    // When active: everyone reads the shared ppcwd_state row (RLS SELECT for anon),
    // but writes are accepted by RLS only from an authenticated user — and the only
    // Supabase Auth user that exists is the Admin. Browser tampering cannot bypass RLS.
    function __sbConfigured() { var c = window.__PPCWD_SUPABASE__ || {}; return !!(c.url && c.anonKey); }
    function __sbSession() { try { return JSON.parse(localStorage.getItem("ppcwd_supabase_session") || "null"); } catch (e) { return null; } }
    function __sbSaveSession(s) { try { if (s) localStorage.setItem("ppcwd_supabase_session", JSON.stringify(s)); else localStorage.removeItem("ppcwd_supabase_session"); } catch (e) {} }
    async function __sbAuthToken(body) {
      var c = window.__PPCWD_SUPABASE__;
      var gt = (body && body.grant_type) || "password";
      var r = await fetch(c.url.replace(/\/$/, "") + "/auth/v1/token?grant_type=" + encodeURIComponent(gt), { method: "POST", headers: { "apikey": c.anonKey, "Content-Type": "application/json" }, body: JSON.stringify(body) });
      var d = await r.json().catch(function () { return {}; });
      if (!r.ok || !d.access_token) throw new Error("auth failed " + r.status);
      var s = { access_token: d.access_token, refresh_token: d.refresh_token || "", expires_at: d.expires_at || (Math.floor(Date.now() / 1000) + (d.expires_in || 3600)), user_email: (d.user && d.user.email) || "", user_id: (d.user && d.user.id) || "" };
      __sbSaveSession(s); return s;
    }
    async function __sbSignIn(email, password) { return __sbAuthToken({ email: email, password: password, grant_type: "password" }); }
    async function __sbRefresh() { var s = __sbSession(); if (!s || !s.refresh_token) return null; try { return await __sbAuthToken({ grant_type: "refresh_token", refresh_token: s.refresh_token }); } catch (e) { __sbSaveSession(null); return null; } }
    async function __sbAccessToken() { var s = __sbSession(); if (!s) return null; if (!s.expires_at || s.expires_at * 1000 < Date.now() + 60000) { var n = await __sbRefresh(); return n ? n.access_token : null; } return s.access_token; }
    async function __sbLoadState() {
      var c = window.__PPCWD_SUPABASE__; var s = __sbSession();
      var r = await fetch(c.url.replace(/\/$/, "") + "/rest/v1/ppcwd_state?select=payload,updated_at&id=eq.1", { headers: { "apikey": c.anonKey, "Authorization": "Bearer " + (s ? s.access_token : c.anonKey) } });
      if (!r.ok) throw new Error("load failed " + r.status);
      var rows = await r.json();
      return (rows && rows[0] && rows[0].payload) ? rows[0].payload : null;
    }
    async function __sbSaveState(payload) {
      var c = window.__PPCWD_SUPABASE__; var tok = await __sbAccessToken(); if (!tok) return false;
      var s = __sbSession();
      var body = { id: 1, payload: payload, updated_at: new Date().toISOString(), updated_by: (s && s.user_id) || null };
      var r = await fetch(c.url.replace(/\/$/, "") + "/rest/v1/ppcwd_state", { method: "POST", headers: { "apikey": c.anonKey, "Authorization": "Bearer " + tok, "Content-Type": "application/json", "Prefer": "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(body) });
      if (r.status === 401 || r.status === 403) { var n = await __sbRefresh(); if (n) return __sbSaveState(payload); }
      return r.ok;
    }
    async function __sbSignOut() { var s = __sbSession(); __sbSaveSession(null); if (!s || !__sbConfigured()) return; try { var c = window.__PPCWD_SUPABASE__; await fetch(c.url.replace(/\/$/, "") + "/auth/v1/logout", { method: "POST", headers: { "apikey": c.anonKey, "Authorization": "Bearer " + s.access_token } }); } catch (e) {} }

    // One QR text format shared by the QR button and the printed labels; the phone app matches units on the ID inside it.
    function __ppcwdQrText(u) {
      const a = (x) => String(x == null ? "" : x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\x20-\x7e]/g, "-").replace(/\s+/g, " ").trim();
      const eng = a([u.engineMaker, u.engineModel].filter(Boolean).join(" ")) || "-", loc = a(u.location) || "-";
      const full = "PPCWD GENSET: " + u.id + " | " + loc + " | ENGINE: " + eng + " | S/N: " + (a(u.engineSerial) || "-");
      return full.length <= 110 ? full : "PPCWD GENSET: " + u.id + " | " + loc.slice(0, 60);
    }


    function App() {
      // allData = every genset record (incl. RUP). data = active fleet only (RUP units excluded) — used for all counts, stats and lists.
      const [allData, setData] = __roData(() => (__loadStore("ppcwd_data", "gensets", RAW_DATA) || []).map(u => (u && u.status === "Standby") ? { ...u, status: "Operational" } : u));
      const [rupRecords, setRupRecords] = __roData(() => __loadStore("ppcwd_rup", "rup", RUP_INITIAL));
      const data = useMemo(() => allData.filter(u => !rupRecords[u.id]), [allData, rupRecords]);
      const [rupSearch, setRupSearch] = useState("");
      const [rupOpenId, setRupOpenId] = useState(null);
      const [rupForm, setRupForm] = __roUi(null);   // null | { mode: "add" | "edit", id, ...RUP fields }
      const [search, setSearch] = useState(() => { try { return localStorage.getItem("ppcwd_filter_search") || ""; } catch { return ""; } });
      const [filterMaker, setFilterMaker] = useState(() => { try { return localStorage.getItem("ppcwd_filter_maker") || "ALL"; } catch { return "ALL"; } });
      const [filterVoltage, setFilterVoltage] = useState(() => { try { return localStorage.getItem("ppcwd_filter_volt") || "ALL"; } catch { return "ALL"; } });
      const [filterStatus, setFilterStatus] = useState(() => { try { return localStorage.getItem("ppcwd_filter_status") || "ALL"; } catch { return "ALL"; } });
      const [filterUnitStatus, setFilterUnitStatus] = useState(() => { try { return localStorage.getItem("ppcwd_filter_unitstatus") || "ALL"; } catch { return "ALL"; } });
      const [filterFuelSpec,   setFilterFuelSpec]   = useState("ALL");
      const [filterLocation,   setFilterLocation]   = useState(() => { try { return localStorage.getItem("ppcwd_filter_loc") || "ALL"; } catch { return "ALL"; } });
      const [readOnly, setReadOnly] = useState(() => {if(window.__PPCWD_VIEW_ONLY__)return true;
        // localStorage explicit choice always wins (set when user changes mode via PIN)
        try {
          const ls = localStorage.getItem("ppcwd_readonly");
          if (ls !== null) return ls === "1";  // user has explicitly chosen a mode
        } catch {}
        // Fall back to embedded data (exported file's baked-in mode)
        const emb = window.__PPCWD_DATA__;
        if (emb && emb.readOnly !== undefined) return !!emb.readOnly;
        return false;
      });
      const [sortKey, setSortKey] = useState("id");
      const [sortAsc, setSortAsc] = useState(true);
      const [view, setView] = useState(() => { try { const u = JSON.parse(localStorage.getItem("ppcwd_pilot_user") || "null"); return u && u.role === "Technician" ? "pm" : "dashboard"; } catch { return "dashboard"; } });
      const [listLayout, setListLayout] = useState(() => { try { const u = JSON.parse(localStorage.getItem("ppcwd_pilot_user") || "null"); if (u && u.role === "Technician") return "cards"; } catch {} return window.innerWidth < 760 ? "cards" : "table"; }); // last used list layout: "table" | "cards"
      React.useEffect(() => { if (view === "table" || view === "cards") setListLayout(view); }, [view]);
      React.useEffect(() => { const onR = () => { const w = window.innerWidth; setView(v => { if (v === "table" && w < 760) return "cards"; if (v === "cards" && w >= 760) return "table"; return v; }); }; window.addEventListener("resize", onR); return () => window.removeEventListener("resize", onR); }, []);
      const [selected, setSelected] = useState(null);
      const [editForm, setEditForm] = __roUi(null);
      const [repairHistory, setRepairHistory] = __roData(() => __loadStore("ppcwd_repairs", "repairHistory", INITIAL_REPAIRS));
      const [repairForm, setRepairForm] = __roUi(null);
      const [editRepairId, setEditRepairId] = useState(null);
      const [theme, setTheme] = useState(() => localStorage.getItem("ppcwd_theme") || "light");
      const [density, setDensity] = useState(() => { try { return localStorage.getItem("ppcwd_density") || "comfortable"; } catch { return "comfortable"; } });
      const [repairFilter, setRepairFilter] = useState({ date: "", type: "ALL", tech: "" });
      const [repairSearch, setRepairSearch] = useState("");
      const [qrTarget, setQrTarget] = useState(null);
      const [toast, setToast] = useState(null);
      const [inlineEditId, setInlineEditId] = __roUi(null);
      const [inlineEditVal, setInlineEditVal] = useState("");
      const [lastSaved, setLastSaved] = useState(() => {
        try { return localStorage.getItem("ppcwd_last_saved") || null; } catch { return null; }
      });
      const [isDirty, setIsDirty] = useState(false);
      const saveTimerRef = React.useRef(null);
      const pendingSaveRef = React.useRef({});

      const [analyticsDateRange, setAnalyticsDateRange] = useState({ from: "", to: "" });
      const [repairTypeModalSort, setRepairTypeModalSort] = useState({ key: "date", asc: false });
      const [repairBannerOpen, setRepairBannerOpen] = useState(false);
      const DEFAULT_TECHNICIAN_LIST = [
        "Alvin Reginio", "J. Santos", "M. Reyes", "R. Cruz", "E. Lim",
        "A. Garcia", "R. Dela Cruz", "J. Mendoza", "C. Bautista", "R. Villanueva",
      ];
      const [TECHNICIAN_LIST, setTechnicianList] = __roData(() => __loadStore("ppcwd_tech_list", "techList", DEFAULT_TECHNICIAN_LIST));
      const [techListModalOpen, setTechListModalOpen] = __roUi(false);
      const [techListDraft, setTechListDraft] = useState([]);
      const [newTechName, setNewTechName] = useState("");
      const [editTechIdx, setEditTechIdx] = useState(null);
      const [editTechVal, setEditTechVal] = useState("");
      const [techSearch, setTechSearch] = useState("");

      // ── Styled confirm dialog (replaces native browser dialogs) ──
      const [confirmState, setConfirmState] = useState(null);

      function showConfirm({ title, message, detail, confirmLabel = "Confirm", danger = true }) {
        return new Promise(resolve => {
          setConfirmState({ title, message, detail, confirmLabel, danger, resolve });
        });
      }

      React.useEffect(() => {
        if (!confirmState) return;
        function onKey(e) {
          if (e.key === "Enter") { confirmState.resolve(true); setConfirmState(null); }
          if (e.key === "Escape") { confirmState.resolve(false); setConfirmState(null); }
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
      }, [confirmState]);

      // ── Print period picker modal state ──
      const [printModal, setPrintModal] = useState(null); // null | { unit, repairs }
      const [inspModal, setInspModal]   = useState(null); // null | { unit }
      const [inspForm,  setInspForm]    = __roUi({});
      const [inspectionReports, setInspectionReports] = __roData(() => __loadStore("ppcwd_insp", "inspectionReports", {}));
      // Remarks typed on the Generator Status Report — saved per genset so they carry over to the next report
      const [statusRemarks, setStatusRemarks] = __roData(() => __loadStore("ppcwd_status_remarks", "statusRemarks", {}));
      const [inspTab, setInspTab] = useState("new"); // "new" | "history" 
      const [currentUser, setCurrentUser] = __roUi(() => { try { const __u = JSON.parse(localStorage.getItem("ppcwd_pilot_user") || "null"); return (__u && ["Technician", "Guest", "Admin"].indexOf(__u.role) >= 0 ? __u : null) || window.__PPCWD_PILOT_DEFAULT_USER__ || null; } catch { return null; } });
      const [loginName, setLoginName] = useState(() => { try { return localStorage.getItem("ppcwd_tech_name") || ""; } catch { return ""; } });
      const [loginRole, setLoginRole] = useState("Technician");
      const [loginPassword, setLoginPassword] = useState("");
      const [loginEmail, setLoginEmail] = useState("");
      const [loginError, setLoginError] = useState("");
      const [auditLog, setAuditLog] = __roUi(() => { try { return JSON.parse(localStorage.getItem("ppcwd_audit") || "[]"); } catch { return []; } });
      React.useEffect(() => { if (currentUser) setReadOnly(currentUser.role === "Guest"); }, [currentUser]);
      const [showTransfer, setShowTransfer] = useState(false);
      const [showConfig, setShowConfig] = useState(false);
      const [cfgDraft, setCfgDraft] = useState(() => ({ low: HOUR_THRESHOLDS.low, medium: HOUR_THRESHOLDS.medium, high: HOUR_THRESHOLDS.high, overhaulCost: ((JSON.parse(localStorage.getItem("ppcwd_config") || "{}").overhaulCost) || 200000) }));
      const [transferForm, setTransferForm] = useState({ to: "", reason: "", date: new Date().toISOString().slice(0, 10) });
      const QUICK_ITEMS = ["Engine oil level", "Coolant level", "Fuel supply", "Battery & terminals", "Belts & hoses / leaks", "Air filter", "Alternator & AVR area", "Exhaust & muffler"];
      const [quickCheck, setQuickCheck] = useState({});
      const [timelineFilter, setTimelineFilter] = useState("ALL");
      const [dashFeedFilter, setDashFeedFilter] = useState("ALL");

      // Persist filter state
      React.useEffect(() => {
        try {
          localStorage.setItem("ppcwd_filter_search",     search);
          localStorage.setItem("ppcwd_filter_maker",      filterMaker);
          localStorage.setItem("ppcwd_filter_volt",       filterVoltage);
          localStorage.setItem("ppcwd_filter_status",     filterStatus);
          localStorage.setItem("ppcwd_filter_unitstatus", filterUnitStatus);
          localStorage.setItem("ppcwd_filter_loc",        filterLocation);
        } catch {}
      }, [search, filterMaker, filterVoltage, filterStatus, filterUnitStatus]);

      // Sync readOnly badge and expose setter to window for the mode switcher
      React.useEffect(() => {
        const badge = document.getElementById('ro-badge');
        if (badge) badge.style.display = readOnly ? 'inline-block' : 'none';
        if (readOnly) document.body.classList.add('read-only-mode');
        else document.body.classList.remove('read-only-mode');
        try { localStorage.setItem("ppcwd_readonly", readOnly ? "1" : "0"); } catch {}
        window.__setReadOnly=window.__PPCWD_VIEW_ONLY__?function(){}:function(v){ if(v===false){ try{ const u=JSON.parse(localStorage.getItem("ppcwd_pilot_user")||"null"); if(!u||u.role!=="Admin") return; if(__sbConfigured()&&!__sbSession()) return; }catch(e){ return; } } setReadOnly(v); };
        window.__PPCWD_MANUAL_SAVE__ = function(gensetId, entries) { try { const u=JSON.parse(localStorage.getItem("ppcwd_pilot_user")||"null"); if(!u||u.role!=="Admin"||window.__PPCWD_VIEW_ONLY__) return; if(__sbConfigured()&&!__sbSession()) return; setManualPmLog(function(prev){ var n={}; for(var k in prev){ n[k]=prev[k]; } n[gensetId]=entries; return n; }); } catch(e){} };
        window.__PPCWD_MANUAL_SAVE__ = function(gensetId, entries) { try { setManualPmLog(function(prev){ var n={}; for(var k in prev){ n[k]=prev[k]; } n[gensetId]=entries; return n; }); } catch(e){} };
      }, [readOnly]);

      // ─── Auto-Save with indicator ─────────────────────────────────────────
      function setIndicator(cls, text, opacity) {
        const ind = document.getElementById("autosave-indicator");
        const txt = document.getElementById("autosave-text");
        if (!ind) return;
        ind.className = cls;
        if (opacity !== undefined) ind.style.opacity = opacity;
        if (txt) txt.textContent = text;
      }

      function triggerSave(saveData, saveRepairs, savePm, saveHours, saveManualPm) {
        if (window.__ppcwdReady) window.__ppcwdTouched = true;   // real user change (not the first mount save)
        const pend = pendingSaveRef.current;
        if (saveData    !== undefined) pend.data    = saveData;
        if (saveRepairs !== undefined) pend.repairs = saveRepairs;
        if (savePm      !== undefined) pend.pm      = savePm;
        if (saveHours   !== undefined) pend.hours   = saveHours;
        if (saveManualPm!== undefined) pend.manualPm= saveManualPm;
        setIndicator("saving", "SAVING…");
        setIsDirty(true);
        if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
        saveTimerRef.current = setTimeout(() => {
          const batch = pendingSaveRef.current;
          pendingSaveRef.current = {};
          try {
            if (batch.data    !== undefined) localStorage.setItem("ppcwd_data",    JSON.stringify(batch.data));
            if (batch.repairs !== undefined) localStorage.setItem("ppcwd_repairs", JSON.stringify(batch.repairs));
            if (batch.pm      !== undefined) localStorage.setItem("ppcwd_pm",      JSON.stringify(batch.pm));
            if (batch.hours   !== undefined) localStorage.setItem("ppcwd_hours",   JSON.stringify(batch.hours));
            if (batch.manualPm!== undefined) localStorage.setItem("ppcwd_manual_pm", JSON.stringify(batch.manualPm));
            const timeStr = new Date().toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
            localStorage.setItem("ppcwd_last_saved", timeStr);
            // Server sync (only when Supabase configured + this browser holds the Admin's Supabase session;
            // RLS rejects writes from anyone else). Fire-and-forget: local save above already succeeded.
            try {
              if (__sbConfigured() && __sbSession() && __stateRef && __stateRef.current && __stateRef.current.gensets) {
                var __refs = __stateRef.current;
                __sbSaveState({ exportDate: new Date().toISOString(), version: "1.0", gensets: __refs.gensets, rup: __refs.rup, repairHistory: __refs.repairHistory, pmSchedules: __refs.pmSchedules, hoursLog: __refs.hoursLog, manualPmLog: __refs.manualPmLog, inspectionReports: __refs.inspectionReports, statusRemarks: __refs.statusRemarks, techList: __refs.techList, fuelLog: __refs.fuelLog, spares: __refs.spares, readOnly: false }).catch(function () {});
              }
            } catch (e) {}
            const __b = __ppcwdBase();
            if (localStorage.getItem("ppcwd_base") !== __b) { localStorage.setItem("ppcwd_base", __b); localStorage.setItem("ppcwd_dirty", "0"); }
            if (window.__ppcwdTouched) localStorage.setItem("ppcwd_dirty", "1");
            setLastSaved(timeStr);
            setIsDirty(false);
            setIndicator("saved", `SAVED  ${timeStr}`);
            setTimeout(() => setIndicator("", `Last saved: ${timeStr}`, "0.5"), 2500);
          } catch {
            pendingSaveRef.current = { ...batch, ...pendingSaveRef.current };
            setIndicator("dirty", "SAVE FAILED");
          }
        }, 600);
      }

      // Persist data changes (single effect handles all four stores)
      React.useEffect(() => { triggerSave(allData,       undefined,     undefined, undefined); }, [allData]);
      React.useEffect(() => { triggerSave(undefined, repairHistory,     undefined, undefined); }, [repairHistory]);
      React.useEffect(() => { try { localStorage.setItem("ppcwd_insp", JSON.stringify(inspectionReports)); } catch {} if (window.__ppcwdReady) __markDirty(); }, [inspectionReports]);
      React.useEffect(() => { try { localStorage.setItem("ppcwd_tech_list", JSON.stringify(TECHNICIAN_LIST)); } catch {} if (window.__ppcwdReady) __markDirty(); }, [TECHNICIAN_LIST]);
      React.useEffect(() => { try { localStorage.setItem("ppcwd_status_remarks", JSON.stringify(statusRemarks)); } catch {} if (window.__ppcwdReady) __markDirty(); }, [statusRemarks]);
      React.useEffect(() => { try { localStorage.setItem("ppcwd_rup", JSON.stringify(rupRecords)); } catch {} if (window.__ppcwdReady) __markDirty(); }, [rupRecords]);
      React.useEffect(() => { try { localStorage.setItem("ppcwd_density", density); document.body.classList.toggle("density-compact", density === "compact"); } catch {} }, [density]);
      React.useEffect(() => {
        try {
          localStorage.setItem("ppcwd_theme", theme);
          // Apply theme to document body and html element
          if (theme === "light") {
            document.documentElement.classList.add("light");
            document.body.classList.add("light");
          } else {
            document.documentElement.classList.remove("light");
            document.body.classList.remove("light");
          }
        } catch {}
      }, [theme]);

      // beforeunload warning when unsaved changes are pending
      React.useEffect(() => {
        function onBeforeUnload(e) {
          if (isDirty) {
            e.preventDefault();
            e.returnValue = "You have unsaved changes. Are you sure you want to leave?";
            return e.returnValue;
          }
        }
        window.addEventListener("beforeunload", onBeforeUnload);
        return () => window.removeEventListener("beforeunload", onBeforeUnload);
      }, [isDirty]);

      // Initialize indicator with last saved time on mount
      React.useEffect(() => {
        const ind = document.getElementById("autosave-indicator");
        const txt = document.getElementById("autosave-text");
        if (ind && txt) {
          if (lastSaved) {
            ind.className = "";
            ind.style.opacity = "0.5";
            txt.textContent = `Last saved: ${lastSaved}`;
          } else {
            ind.className = "saved";
            txt.textContent = "ALL CHANGES SAVED";
          }
        }
      }, []);

      // Toast helper
      function showToast(msg, type = "success") {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 2800);
      }
      // Phase 1 pilot: audit log, pilot sign-in, unit transfer
      function logAudit(action, detail) {
        try {
          const entry = { at: new Date().toISOString(), user: currentUser ? currentUser.name + " (" + currentUser.role + ")" : "system", action, detail: String(detail || "") };
          const next = [entry, ...JSON.parse(localStorage.getItem("ppcwd_audit") || "[]")].slice(0, 500);
          localStorage.setItem("ppcwd_audit", JSON.stringify(next));
          setAuditLog(next);
        } catch {}
      }
      // Only the Admin (password-gated sign-in) may add, edit, delete or modify records
      function requireAdmin(what) {
        if (window.__PPCWD_VIEW_ONLY__ || readOnly || !(currentUser && currentUser.role === "Admin")) { showToast("Only the Admin can " + (what || "modify records") + ". Sign in as Admin to continue.", "warn"); return false; }
        return true;
      }
      async function doPilotLogin() {
        if (loginRole === "Admin") {
          const auditAdminFail = (detail) => { try { const entry = { at: new Date().toISOString(), user: ((loginName || "").trim() || (loginEmail || "").trim() || "Admin") + " (Admin)", action: "SIGN-IN FAILED", detail }; const next = [entry, ...JSON.parse(localStorage.getItem("ppcwd_audit") || "[]")].slice(0, 500); localStorage.setItem("ppcwd_audit", JSON.stringify(next)); } catch {} };
          if (__sbConfigured()) {
            const email = (loginEmail || "").trim();
            if (!email || !loginPassword) { setLoginError("Enter the Admin email and password."); return; }
            try { await __sbSignIn(email, loginPassword); }
            catch (e) { setLoginError("Admin sign-in failed: the server rejected that email/password."); auditAdminFail("Supabase Admin sign-in rejected"); return; }
          } else {
            setLoginError("Admin sign-in is unavailable in this copy (cloud authentication not configured). Contact Engineering.");
            auditAdminFail("Admin sign-in unavailable (cloud not configured)");
            return;
          }
        }
        setLoginError("");
        const name = (loginName || "").trim() || ((loginRole === "Admin" && (loginEmail || "").trim()) || loginRole);
        const u = { name, role: loginRole, at: new Date().toISOString() };
        try { if (loginRole === "Technician") { localStorage.setItem("ppcwd_pilot_user", JSON.stringify(u)); localStorage.setItem("ppcwd_tech_name", name); try { const __tl = JSON.parse(localStorage.getItem("ppcwd_tech_names") || "[]"); const __cl = (Array.isArray(__tl) ? __tl : []).filter(x => x && String(x).toLowerCase() !== String(name).toLowerCase()); localStorage.setItem("ppcwd_tech_names", JSON.stringify([name, ...__cl].slice(0, 20))); } catch {} } } catch {}
        setCurrentUser(u);
        setLoginPassword(""); setLoginEmail("");
        if (loginRole === "Guest") setReadOnly(true); else setReadOnly(false); setView(loginRole === "Technician" ? "pm" : "dashboard"); setListLayout(loginRole === "Technician" ? "cards" : (window.innerWidth < 760 ? "cards" : "table"));
        try {
          const entry = { at: new Date().toISOString(), user: name + " (" + loginRole + ")", action: "SIGN-IN", detail: name + " as " + loginRole };
          const next = [entry, ...JSON.parse(localStorage.getItem("ppcwd_audit") || "[]")].slice(0, 500);
          localStorage.setItem("ppcwd_audit", JSON.stringify(next));
          setAuditLog(next);
        } catch {}
      }
      function doPilotLogout() {
        logAudit("SIGN-OUT", currentUser ? currentUser.name : "");
        __sbSignOut().catch(function () {});
        try { localStorage.removeItem("ppcwd_pilot_user"); } catch {}
        setCurrentUser(null);
        // Never retain Admin credentials in the sign-in form after switching user
        setLoginEmail(""); setLoginPassword(""); setLoginError(""); setLoginRole("Technician");
      }
      function saveTransfer() {
        if (window.__PPCWD_VIEW_ONLY__ || readOnly) return;
        if (!transferForm.to) { showToast("Select a destination location.", "warn"); return; }
        const from = selected.location || "-";
        const rec = { ...selected, location: transferForm.to, locationHistory: [...(selected.locationHistory || []), { from, to: transferForm.to, date: transferForm.date || new Date().toISOString().slice(0, 10), reason: transferForm.reason || "", by: currentUser ? currentUser.name : "unknown" }] };
        setData(prev => prev.map(u => u.id === selected.id ? rec : u));
        setSelected(rec);
        setShowTransfer(false);
        logAudit("TRANSFER", selected.id + ": " + from + " -> " + transferForm.to + (transferForm.reason ? " (" + transferForm.reason + ")" : ""));
        showToast(selected.id + " transferred to " + transferForm.to);
      }
      function saveFuelLog() {
        if (window.__PPCWD_VIEW_ONLY__ || readOnly) return;
        const litres = parseFloat(fuelForm.litres);
        if (!fuelForm.date || isNaN(litres) || litres <= 0) { showToast("Enter a valid date and litres (> 0).", "warn"); return; }
        const hrs = fuelForm.hours === "" ? null : parseFloat(fuelForm.hours);
        if (hrs !== null && (isNaN(hrs) || hrs < 0)) { showToast("Meter hours must be a positive number.", "warn"); return; }
        const entry = { date: fuelForm.date, litres, hours: hrs, note: fuelForm.note || "", by: currentUser ? currentUser.name : "unknown" };
        setFuelLog(prev => { const arr = [...(prev[selected.id] || []), entry].sort((a, b) => new Date(a.date) - new Date(b.date)); return { ...prev, [selected.id]: arr }; });
        if (hrs !== null) setData(prev => prev.map(d => d.id === selected.id ? { ...d, runningHours: hrs } : d));
        logAudit("FUEL LOG", selected.id + " " + litres + " L @ " + fuelForm.date);
        setFuelForm({ date: new Date().toISOString().split("T")[0], litres: "", hours: "", note: "" });
        showToast("Fuel entry saved for " + selected.id);
      }

      function addSpare() {
        if (window.__PPCWD_VIEW_ONLY__ || readOnly) return;
        const name = (spareForm.name || "").trim();
        if (!name) { showToast("Spare item name is required.", "warn"); return; }
        const item = { id: "SP-" + Date.now(), name, qty: parseInt(spareForm.qty, 10) || 0, min: parseInt(spareForm.min, 10) || 0 };
        setSpares(prev => [...prev, item]);
        setSpareForm({ name: "", qty: "", min: "" });
        logAudit("ADD SPARE", name + " x" + item.qty + " (min " + item.min + ")");
        showToast("Spare item added: " + name);
      }
      function adjustSpare(id, delta) {
        if (window.__PPCWD_VIEW_ONLY__ || readOnly) return;
        setSpares(prev => prev.map(s => s.id === id ? { ...s, qty: Math.max(0, (parseInt(s.qty, 10) || 0) + delta) } : s));
        const sp = spares.find(s => s.id === id);
        logAudit("SPARE ADJUST", (sp ? sp.name : id) + " " + (delta > 0 ? "+" : "") + delta);
      }
      async function deleteSpare(id) {
        if (window.__PPCWD_VIEW_ONLY__ || readOnly) return;
        if (currentUser && currentUser.role === "Technician") { showToast("Technicians cannot delete spares in the pilot. Ask an Engineer.", "warn"); return; }
        const sp = spares.find(s => s.id === id);
        const ok = await showConfirm({ title: "Delete Spare Item", message: "Delete " + (sp ? sp.name : id) + " from inventory?", detail: "This does not affect past repair records that used this item.", confirmLabel: "Delete" });
        if (!ok) return;
        setSpares(prev => prev.filter(s => s.id !== id));
        logAudit("DELETE SPARE", sp ? sp.name : id);
        showToast("Spare item deleted", "warn");
      }

      function saveQuickInspection() {

        if (window.__PPCWD_VIEW_ONLY__ || readOnly) return;

        const missing = QUICK_ITEMS.filter(it => !quickCheck[it]);

        if (missing.length) { showToast("Mark all items PASS/FAIL first. Missing: " + missing.join(", "), "warn"); return; }

        const fails = QUICK_ITEMS.filter(it => quickCheck[it] === "FAIL");

        const record = {

          id: "IR-" + Date.now(), gensetId: selected.id, savedAt: new Date().toISOString(),

          date: new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" }),

          location: selected.location || "", scope: "Quick inspection checklist",

          concern: fails.length ? ("FAIL: " + fails.join(", ")) : "Routine quick inspection - all items pass",

          findings: QUICK_ITEMS.map(it => it + ": " + quickCheck[it]).join("\n"),

          remarks: "", preparedBy: currentUser ? currentUser.name : "", notedBy: "", verifiedBy: "",

          quickCheck: { ...quickCheck },

        };

        setInspectionReports(prev => ({ ...prev, [selected.id]: [record, ...(prev[selected.id] || [])] }));

        logAudit("QUICK INSPECTION", selected.id + (fails.length ? " (" + fails.length + " FAIL: " + fails.join(", ") + ")" : " (all pass)"));

        setQuickCheck({});

        showToast("Quick inspection saved for " + selected.id);

      }


      function saveConfig() {

        if (window.__PPCWD_VIEW_ONLY__ || readOnly) { showToast("Read-only: sign in as Engineer/Technician to change settings.", "warn"); return; }

        const low = parseInt(cfgDraft.low, 10), medium = parseInt(cfgDraft.medium, 10), high = parseInt(cfgDraft.high, 10);

        if (![low, medium, high].every(n => !isNaN(n) && n > 0) || !(low < medium && medium < high)) { showToast("Thresholds must be positive and increasing (Low < High < Critical).", "warn"); return; }

        HOUR_THRESHOLDS.low = low; HOUR_THRESHOLDS.medium = medium; HOUR_THRESHOLDS.high = high;

        try { localStorage.setItem("ppcwd_config", JSON.stringify({ hours: { low, medium, high }, overhaulCost: parseInt(cfgDraft.overhaulCost, 10) || 200000 })); } catch {}

        logAudit("CONFIG", "Hour thresholds set to " + low + "/" + medium + "/" + high);

        setShowConfig(false);

        showToast("Threshold settings saved");

      }




      // Keyboard shortcuts
      const exportAsJSONRef  = React.useRef(null);
      const exportAsHTMLRef  = React.useRef(null);

      React.useEffect(() => {
        function onKey(e) {
          if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
          if (e.key === "/" ) { e.preventDefault(); document.getElementById("main-search")?.focus(); }
          if (e.key === "Escape") { setView("table"); setQrTarget(null); setShowPmAlert(false); }
          if (e.key === "t" || e.key === "T") setView("table");
          if (e.key === "a" || e.key === "A") setView("dashboard");
          if (e.key === "r" || e.key === "R") setView("repairs");
          if (e.key === "p" || e.key === "P") setView("pm");
          if (e.key === "n" || e.key === "N") openAdd();
          if ((e.ctrlKey || e.metaKey) && e.key === "j") { e.preventDefault(); exportAsJSONRef.current?.(); }
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
      }, []);

      const makers    = useMemo(() => ["ALL", ...Array.from(new Set(data.map(d => d.engineMaker).filter(Boolean))).sort()], [data]);
      const locations = useMemo(() => ["ALL", ...Array.from(new Set(data.map(d => (d.location||"").toUpperCase().trim()).filter(Boolean))).sort()], [data]);
      const voltages = useMemo(() => ["ALL", ...Array.from(new Set(data.map(d => d.altVoltage).filter(Boolean))).sort()], [data]);

      const filtered = useMemo(() => {
        let d = data.filter(row => {
          const q = search.toLowerCase();
          const matchSearch = !q || Object.values(row).some(v => String(v ?? "").toLowerCase().includes(q));
          const matchMaker = filterMaker === "ALL" || row.engineMaker === filterMaker;
          const matchVoltage = filterVoltage === "ALL" || row.altVoltage === filterVoltage;
          const hourStat = getHourStatus(row.runningHours).label;
          const matchStatus = filterStatus === "ALL" || hourStat === filterStatus;
          const matchUnitStatus = filterUnitStatus === "ALL" || (row.status || "Operational") === filterUnitStatus;
          const hasFuelSpec = row.fuelConsumption && row.fuelTankCapacity;
          const matchFuelSpec = filterFuelSpec === "ALL"
            || (filterFuelSpec === "missing"  && !hasFuelSpec)
            || (filterFuelSpec === "complete" &&  hasFuelSpec);
          const matchLocation = filterLocation === "ALL" || (row.location||"").toUpperCase().trim() === filterLocation;
          return matchSearch && matchMaker && matchVoltage && matchStatus && matchUnitStatus && matchFuelSpec && matchLocation;
        });
        d = [...d].sort((a, b) => {
          // Always float "Under Repair" to top when that filter/sort is active
          if (sortKey === "_unitStatus") {
            const ORDER = { "Under Repair": 0, "Operational": 2, "Decommissioned": 3 };
            const oa = ORDER[a.status] ?? 2, ob = ORDER[b.status] ?? 2;
            return sortAsc ? oa - ob : ob - oa;
          }
          let va = a[sortKey] ?? ""; let vb = b[sortKey] ?? "";
          if (typeof va === "number" && typeof vb === "number") return sortAsc ? va - vb : vb - va;
          return sortAsc ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
        });
        return d;
      }, [data, search, filterMaker, filterVoltage, filterStatus, filterUnitStatus, filterFuelSpec, filterLocation, sortKey, sortAsc]);

      const stats = useMemo(() => {
        const valid = data.filter(d => d.runningHours !== null);
        return {
          total: data.length,
          critical: data.filter(d => (d.runningHours ?? 0) >= HOUR_THRESHOLDS.high).length,
          avgHours: valid.length ? (valid.reduce((s, d) => s + d.runningHours, 0) / valid.length).toFixed(0) : 0,
          makers: Array.from(new Set(data.map(d => d.engineMaker).filter(Boolean))).length,
          operational: data.filter(d => !d.status || d.status === "Operational").length,
          underRepair: data.filter(d => d.status === "Under Repair").length,
          standby: data.filter(d => d.status === "Standby").length,
        };
      }, [data]);

      const hourDistribution = useMemo(() => {
        const bins = [
          { label: "0–5K", min: 0, max: 5000, count: 0 },
          { label: "5K–10K", min: 5000, max: 10000, count: 0 },
          { label: "10K–20K", min: 10000, max: 20000, count: 0 },
          { label: "20K–35K", min: 20000, max: 35000, count: 0 },
          { label: "35K+", min: 35000, max: Infinity, count: 0 },
        ];
        data.forEach(d => { if (d.runningHours !== null) { const b = bins.find(b => d.runningHours >= b.min && d.runningHours < b.max); if (b) b.count++; } });
        return bins;
      }, [data]);

      const makerDist = useMemo(() => {
        const m = {};
        data.forEach(d => { if (d.engineMaker) m[d.engineMaker] = (m[d.engineMaker] || 0) + 1; });
        return Object.entries(m).sort((a, b) => b[1] - a[1]);
      }, [data]);

      const handleSort = React.useCallback((key) => {
        if (sortKey === key) setSortAsc(a => !a);
        else { setSortKey(key); setSortAsc(true); }
      }, [sortKey]);

      function saveInlineHours(id, val) {if(window.__PPCWD_VIEW_ONLY__)return;
        const hrs = parseFloat(val);
        if (!isNaN(hrs) && hrs >= 0) {
          const date = new Date().toISOString().split("T")[0];
          addHoursReading(id, date, hrs, "Inline edit");
          showToast(`${id} hours updated to ${hrs.toLocaleString()}`);
        }
        setInlineEditId(null);
        setInlineEditVal("");
      }

    // Floating cards removed in de-duplication sprint: row click opens the canonical Unit Detail view.
    const handleRowClick = (e, row) => openDetail(row);
      const openDetail = React.useCallback((row) => { setSelected(row); setView("detail"); }, []);
      const openEdit   = React.useCallback((row) => {if(window.__PPCWD_VIEW_ONLY__)return; setEditForm({ ...row }); setView("edit"); }, []);
      const openAdd = React.useCallback(() => {if(window.__PPCWD_VIEW_ONLY__)return; setEditForm({ id: "", location: "", engineModel: "", engineSerial: "", engineMaker: "", altVoltage: "", altKva: "", altMaker: "", runningHours: "", fuelConsumption: "", oilConsumption: "", fuelTankCapacity: "", status: "Operational", notes: "", dateBooked: "", acquisitionCost: "", usefulLife: "", fullyDepreciated: false }); setView("add"); }, []);

      function saveRecord() {if(window.__PPCWD_VIEW_ONLY__)return;
        const trimmedId = (editForm.id || "").trim();
        if (!trimmedId) { showToast("Genset ID is required.", "warn"); return; }
        const rec = { ...editForm, id: trimmedId, runningHours: editForm.runningHours === "" ? null : parseFloat(editForm.runningHours) };
        const __prevUnit = allData.find(d => d.id === rec.id);
        if (__prevUnit && rec.runningHours !== null && rec.runningHours !== undefined && rec.runningHours !== "" && Number(rec.runningHours) !== Number(__prevUnit.runningHours)) {
          const __hrs = parseFloat(rec.runningHours);
          if (!isNaN(__hrs) && __hrs >= 0) {
            const __today = new Date().toISOString().split("T")[0];
            setHoursLog(prev => { const arr = [...(prev[rec.id] || [])]; if (!arr.some(e => e.date === __today && Number(e.hours) === __hrs)) arr.push({ date: __today, hours: __hrs, note: "Edited via unit form" }); return { ...prev, [rec.id]: arr.sort((a, b) => new Date(a.date) - new Date(b.date)) }; });
          }
        }
        if (view === "add") {
          if (allData.some(d => d.id === trimmedId)) { showToast(`ID "${trimmedId}" already exists.`, "warn"); return; }
          setData(prev => [...prev, rec]);
          showToast(`${rec.id} added successfully`); logAudit("ADD UNIT", rec.id);
        } else {
          setData(prev => prev.map(d => d.id === rec.id ? rec : d));
          showToast(`${rec.id} updated`); logAudit("EDIT UNIT", rec.id);
        }
        setView("table");
      }

      async function deleteRecord(id) {if(window.__PPCWD_VIEW_ONLY__||!requireAdmin("delete genset records"))return;
        const ok = await showConfirm({ title: "Delete Genset", message: `Delete ${id} from the database?`, detail: "This will also remove all associated repair records, PM schedules, hours log and manual entries. This cannot be undone.", confirmLabel: "Delete" });
        if (!ok) return;
        setData(prev => prev.filter(d => d.id !== id));
        setRepairHistory(prev => { const n = {...prev}; delete n[id]; return n; });
        setPmSchedules(prev => { const n = {...prev}; delete n[id]; return n; });
        setHoursLog(prev => { const n = {...prev}; delete n[id]; return n; });
        setManualPmLog(prev => { const n = {...prev}; delete n[id]; return n; });
        setRupRecords(prev => { const n = { ...prev }; delete n[id]; return n; });
        showToast(`${id} deleted`, "warn"); logAudit("DELETE UNIT", id);
        setView("table");
      }

      // ── RUP registry actions ──
      function openRupAdd() {if(window.__PPCWD_VIEW_ONLY__)return;
        setRupForm({ mode: "add", id: "", date: new Date().toISOString().slice(0, 10), rupNo: "", assetCode: "", propertyNo: "", qty: 1,
          description: "", dateAcquired: "", acquisitionCost: "", remarks: "", returnedBy: "", status: "Approved" });
      }
      function openRupEdit(id) {if(window.__PPCWD_VIEW_ONLY__)return;
        const r = rupRecords[id]; if (!r) return;
        setRupForm({ mode: "edit", id, ...r });
      }
      function pickRupUnit(id) {
        const u = allData.find(x => x.id === id);
        setRupForm(f => ({ ...f, id,
          propertyNo: f.propertyNo || (id ? id.replace("-", " ") : ""),
          description: f.description || __rupDescribe(u),
          dateAcquired: f.dateAcquired || (u && u.dateBooked) || "",
          acquisitionCost: (f.acquisitionCost === "" || f.acquisitionCost == null) ? ((u && u.acquisitionCost) || "") : f.acquisitionCost }));
      }
      function saveRup() {if(window.__PPCWD_VIEW_ONLY__)return;
        const f = rupForm; if (!f) return;
        const id = String(f.id || "").trim();
        if (!id) { showToast("Select the genset being returned.", "warn"); return; }
        if (!String(f.rupNo || "").trim()) { showToast("RUP No. is required.", "warn"); return; }
        const costNum = parseFloat(String(f.acquisitionCost == null ? "" : f.acquisitionCost).replace(/,/g, ""));
        const rec = {
          date: f.date || "", rupNo: String(f.rupNo).trim(), assetCode: String(f.assetCode || "").trim(),
          propertyNo: String(f.propertyNo || "").trim(), qty: parseInt(f.qty, 10) || 1, description: f.description || "",
          dateAcquired: f.dateAcquired || "", acquisitionCost: isNaN(costNum) ? "" : costNum,
          remarks: f.remarks || "", returnedBy: f.returnedBy || "", status: f.status || "Approved",
        };
        setRupRecords(prev => ({ ...prev, [id]: rec }));
        showToast(f.mode === "add" ? `${id} classified as RUP \u2014 no longer counted in the fleet` : `RUP record for ${id} updated`);
        setRupForm(null); setRupOpenId(id);
      }
      async function restoreFromRup(id) {
        if (!requireAdmin("restore units from RUP")) return;
        const ok = await showConfirm({ title: "Restore to Fleet", message: `Remove the RUP classification from ${id}?`,
          detail: "The genset will be counted again in fleet totals, status counts, analytics and the PM schedule. Its RUP record details will be removed; the genset's own data is not deleted.",
          confirmLabel: "Restore", danger: false });
        if (!ok) return;
        setRupRecords(prev => { const n = { ...prev }; delete n[id]; return n; });
        setRupOpenId(null);
        showToast(`${id} restored to the active fleet`);
      }
      function printRupList() {
        const rows = Object.keys(rupRecords).map(id => ({ id, r: rupRecords[id] }))
          .sort((a, b) => String(b.r.date || "").localeCompare(String(a.r.date || "")) || a.id.localeCompare(b.id));
        const today = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
        const total = rows.reduce((s, x) => s + (parseFloat(x.r.acquisitionCost) || 0), 0);
        const e = __rupEsc;
        const html = `<!DOCTYPE html><html><head><title>RUP Register</title>
        <style>${PRINT_CSS_SHARED} td, th { vertical-align: top; }</style></head><body>
        <div class="hdr">
          <h1>PUERTO PRINCESA CITY WATER DISTRICT</h1>
          <h2>Return Unserviceable Property (RUP) \u2014 Generator Sets &nbsp;|&nbsp; As of ${today}</h2>
        </div>
        <table><thead><tr><th>RUP Date</th><th>RUP No.</th><th>Genset</th><th>Property No.</th><th>Asset Code</th><th>Qty</th><th>Description</th><th>Date Acquired</th><th>Acq. Cost (\u20b1)</th><th>Remarks</th><th>Returned By</th><th>Status</th></tr></thead><tbody>
        ${rows.map(x => `<tr><td>${e(x.r.date)}</td><td>${e(x.r.rupNo)}</td><td><b>${e(x.id)}</b></td><td>${e(x.r.propertyNo)}</td><td>${e(x.r.assetCode)}</td><td>${e(x.r.qty)}</td><td>${e(x.r.description)}</td><td>${e(x.r.dateAcquired)}</td><td style="text-align:right">${e(isNaN(parseFloat(x.r.acquisitionCost)) ? "" : parseFloat(x.r.acquisitionCost).toLocaleString("en-PH"))}</td><td>${e(x.r.remarks)}</td><td>${e(x.r.returnedBy)}</td><td>${e(x.r.status)}</td></tr>`).join("")}
        <tr><td colspan="8"><b>TOTAL ACQUISITION COST</b></td><td style="text-align:right"><b>${total.toLocaleString("en-PH")}</b></td><td colspan="3"></td></tr>
        </tbody></table>
        <div class="ft">PPCWD Genset Asset Management System &nbsp;|&nbsp; Printed: ${today}</div>
        </body></html>`;
        const w = window.open("", "_blank");
        if (!w) { showToast("Allow pop-ups to print the RUP list.", "warn"); return; }
        w.document.write((window.__roClean||function(h){return h;})(html));
        w.document.close();
        setTimeout(() => w.print(), 500);
      }
function printBoardPack() {

        const today = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
        const nowYear = String(new Date().getFullYear());
        const act = data;
        const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
        const num = v => { const n = parseFloat(String(v == null ? "" : v).replace(/,/g, "")); return isNaN(n) ? 0 : n; };
        const fmt = n => Math.round(n || 0).toLocaleString("en-PH");
        const peso = n => "\u20b1" + fmt(n || 0);
        const pctOf = (n, d) => d ? Math.round(n / d * 100) : 0;
        const kvaOf = d => num(d.altKva);
        let estCost = 200000;
        try { const c = JSON.parse(localStorage.getItem("ppcwd_config") || "{}"); if (c.overhaulCost) estCost = parseInt(c.overhaulCost, 10) || 200000; } catch {}

        // ── Fleet position ──
        const byStatus = { op: 0, rep: 0, sb: 0, decom: 0, other: 0 };
        act.forEach(d => {
          const s = d.status || "Operational";
          if (s === "Operational") byStatus.op++; else if (s === "Under Repair") byStatus.rep++;
          else if (s === "Standby") byStatus.sb++; else if (s === "Decommissioned") byStatus.decom++; else byStatus.other++;
        });
        const totalKva = act.reduce((s, d) => s + kvaOf(d), 0);
        const offlineKva = act.filter(d => d.status === "Under Repair" || d.status === "Decommissioned").reduce((s, d) => s + kvaOf(d), 0);
        const onlineKva = totalKva - offlineKva;
        const rupCount = Object.keys(rupRecords || {}).length;
        const withHrs = act.filter(d => d.runningHours !== null && d.runningHours !== undefined && d.runningHours !== "");
        const noRead = act.filter(d => d.runningHours === null || d.runningHours === undefined || d.runningHours === "");
        const avgHrs = withHrs.length ? Math.round(withHrs.reduce((s, d) => s + num(d.runningHours), 0) / withHrs.length) : 0;
        const crit = act.filter(d => num(d.runningHours) >= HOUR_THRESHOLDS.high && d.runningHours != null && d.runningHours !== "").sort((a, b) => num(b.runningHours) - num(a.runningHours));
        const watch = act.filter(d => { const h = num(d.runningHours); return d.runningHours != null && d.runningHours !== "" && h >= HOUR_THRESHOLDS.medium && h < HOUR_THRESHOLDS.high; }).sort((a, b) => num(b.runningHours) - num(a.runningHours));
        const underRepair = act.filter(d => d.status === "Under Repair").sort((a, b) => String(a.id).localeCompare(String(b.id)));

        // ── PM position ──
        const pmRows = act.map(d => ({ d, st: getPmStatus(d.id, d.runningHours), hasSched: !!pmSchedules[d.id] }));
        const withSched = pmRows.filter(x => x.hasSched);
        // PM risk counts follow the dashboard definition: units under repair / decommissioned are already out of service, so their PM due dates are not counted as fleet PM exposure.
        const pmEligible = x => x.d.status !== "Under Repair" && x.d.status !== "Decommissioned";
        const overdueList = pmRows.filter(x => pmEligible(x) && x.st && x.st.label === "OVERDUE").sort((a, b) => (a.st.hoursRemaining ?? 0) - (b.st.hoursRemaining ?? 0));
        const dueSoonList = pmRows.filter(x => pmEligible(x) && x.st && x.st.label === "DUE SOON").sort((a, b) => (a.st.hoursRemaining ?? 0) - (b.st.hoursRemaining ?? 0));
        const pmOkCount = withSched.filter(x => pmEligible(x) && x.st && !x.st.urgent).length;
        const noSched = act.filter(d => !pmSchedules[d.id]);

        // ── Money (active fleet repair records) ──
        const actIds = new Set(act.map(d => d.id));
        const allR = [];
        Object.entries(repairHistory || {}).forEach(([gid, rs]) => { if (actIds.has(gid)) (rs || []).forEach(r => allR.push({ ...r, _gid: gid })); });
        const totalCost = allR.reduce((s, r) => s + num(r.cost), 0);
        const yearCost = allR.filter(r => String(r.date || "").slice(0, 4) === nowYear).reduce((s, r) => s + num(r.cost), 0);
        const byType = {};
        allR.forEach(r => { const t = r.type || "Other"; byType[t] = byType[t] || { cost: 0, count: 0 }; byType[t].cost += num(r.cost); byType[t].count++; });
        const byYear = {};
        allR.forEach(r => { const y = String(r.date || "").slice(0, 4); if (/^\d{4}$/.test(y)) byYear[y] = (byYear[y] || 0) + num(r.cost); });
        const byUnit = {};
        allR.forEach(r => { const u = byUnit[r._gid] || (byUnit[r._gid] = { cost: 0, count: 0, last: "" }); u.cost += num(r.cost); u.count++; if (String(r.date || "") > u.last) u.last = r.date; });
        const topCostly = Object.entries(byUnit).sort((a, b) => b[1].cost - a[1].cost).slice(0, 5);

        // ── Composition ──
        const countBy = keyFn => { const m = {}; act.forEach(d => { const k = keyFn(d) || "—"; m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
        const topLoc = countBy(d => d.location).slice(0, 6);
        const topMaker = countBy(d => d.engineMaker).slice(0, 6);
        const largest = [...act].sort((a, b) => kvaOf(b) - kvaOf(a)).slice(0, 10);
        const kvaBands = [[0, 50, "< 50 kVA"], [50, 100, "50–100 kVA"], [100, 250, "101–250 kVA"], [250, 500, "251–500 kVA"], [500, Infinity, "> 500 kVA"]].map(([lo, hi, lab]) => ({ lab, n: act.filter(d => kvaOf(d) >= lo && kvaOf(d) < hi).length }));

        // ── Data quality / spares ──
        const lowSpares = (spares || []).filter(s => (parseInt(s.qty, 10) || 0) <= (parseInt(s.min, 10) || 0));
        const noInspCount = act.filter(d => !((inspectionReports || {})[d.id] || []).length).length;

        const pastOverhaul = u => {
          const ov = (repairHistory[u.id] || []).filter(r => r.type === "Overhaul" || /overhaul/i.test(r.description || ""));
          return ov.length ? { n: ov.length, cost: ov.reduce((s, r) => s + num(r.cost), 0), last: ov.map(r => r.date).sort().slice(-1)[0] } : null;
        };
        const monthsToCrit = u => {
          try { const a = getAvgDailyHours(u.id); if (!a || a <= 0) return null; const m = Math.round((HOUR_THRESHOLDS.high - num(u.runningHours)) / a / 30.44); return m >= 0 ? m : 0; } catch (e) { return null; }
        };

        const reserveCrit = crit.length * estCost;
        const watchExposure = watch.length * estCost;

        const bar = (val, max) => `<div class="bar"><i style="width:${max ? Math.max(2, Math.round(val / max * 100)) : 0}%"></i></div>`;
        const kpi = (lab, val, sub, accent) => `<div class="kpi${accent ? " k-" + accent : ""}"><div class="kl">${lab}</div><div class="kv2">${val}</div><div class="ks">${sub}</div></div>`;
        const tbl = (head, body, emptyMsg) => `<table><thead><tr>${head}</tr></thead><tbody>${body || `<tr><td colspan="9">${emptyMsg || "None"}</td></tr>`}</tbody></table>`;
        const unitRows = list => list.map(d => `<tr><td><b>${esc(d.id)}</b></td><td>${esc(d.location || "—")}</td><td>${esc((d.engineMaker || "") + " " + (d.engineModel || ""))}</td><td style="text-align:right">${esc(d.altKva || "—")}</td><td style="text-align:right;font-weight:600">${d.runningHours != null && d.runningHours !== "" ? fmt(num(d.runningHours)) : "—"}</td><td>${esc(d.status || "Operational")}</td></tr>`).join("");
        const maxTypeCost = Math.max(0, ...Object.values(byType).map(x => x.cost));
        const typeRows = Object.entries(byType).sort((a, b) => b[1].cost - a[1].cost).map(([t, x]) => `<tr><td style="width:26%">${esc(t)}</td><td style="width:16%;text-align:right">${x.count} rec.</td><td style="width:38%">${bar(x.cost, maxTypeCost)}</td><td style="width:20%;text-align:right"><b>${peso(x.cost)}</b> (${pctOf(x.cost, totalCost)}%)</td></tr>`).join("");
        const maxYearCost = Math.max(0, ...Object.values(byYear));
        const yearRows = Object.entries(byYear).sort((a, b) => a[0].localeCompare(b[0])).map(([y, c]) => `<tr><td style="width:16%"><b>${esc(y)}</b>${y === nowYear ? " (YTD)" : ""}</td><td style="width:52%">${bar(c, maxYearCost)}</td><td style="width:32%;text-align:right"><b>${peso(c)}</b></td></tr>`).join("");
        const overdueRows = [...overdueList, ...dueSoonList].slice(0, 12).map(x => `<tr><td><b>${esc(x.d.id)}</b></td><td>${esc(x.d.location || "—")}</td><td>${esc(x.st.tier || x.st.label)}</td><td style="text-align:right">${x.st.hoursRemaining != null && x.st.hoursRemaining < 0 ? `<b style="color:#b91c1c">${fmt(-x.st.hoursRemaining)} hrs overdue</b>` : `${fmt(x.st.hoursRemaining || 0)} hrs left`}</td><td style="text-align:right">${esc(x.d.altKva || "—")}</td></tr>`).join("");
        const critRows = crit.map(d => { const po = pastOverhaul(d); return `<tr><td><b>${esc(d.id)}</b></td><td>${esc(d.location || "—")}</td><td>${esc((d.engineMaker || "") + " " + (d.engineModel || ""))}</td><td style="text-align:right">${esc(d.altKva || "—")}</td><td style="text-align:right;font-weight:600">${fmt(num(d.runningHours))}</td><td>${po ? po.n + " (${peso(po.cost)}, last " + esc(po.last || "-") + ")" : "None recorded"}</td><td style="text-align:right">${peso(estCost)}</td></tr>`; }).join("");
        const watchRows = watch.slice(0, 12).map(d => { const mc = monthsToCrit(d); const mcTxt = mc == null ? "—" : (mc > 120 ? "&gt;10 yrs" : mc >= 12 ? "~" + Math.round(mc / 12) + " yrs" : "~" + mc + " mo"); return `<tr><td><b>${esc(d.id)}</b></td><td>${esc(d.location || "—")}</td><td>${esc((d.engineMaker || "") + " " + (d.engineModel || ""))}</td><td style="text-align:right">${esc(d.altKva || "—")}</td><td style="text-align:right;font-weight:600">${fmt(num(d.runningHours))}</td><td style="text-align:right">${fmt(HOUR_THRESHOLDS.high - num(d.runningHours))}</td><td style="text-align:right">${mcTxt}</td></tr>`; }).join("");
        const topCostRows = topCostly.map(([gid, x]) => { const u = act.find(d => d.id === gid) || {}; return `<tr><td><b>${esc(gid)}</b></td><td>${esc(u.location || "—")}</td><td style="text-align:right">${x.count}</td><td style="text-align:right">${esc(x.last || "—")}</td><td style="text-align:right"><b>${peso(x.cost)}</b></td></tr>`; }).join("");

        const bluf = `PPCWD operates <b>${act.length} active generator sets</b> (${rupCount} RUP units excluded), of which <b>${pctOf(byStatus.op, act.length)}% are operational</b> and <b>${fmt(onlineKva)} of ${fmt(totalKva)} kVA</b> is online. <b>${byStatus.rep}</b> unit(s) are under repair and <b>${overdueList.length}</b> are overdue for preventive maintenance${dueSoonList.length ? `, with <b>${dueSoonList.length}</b> more due soon` : ""}. <b>${crit.length}</b> unit(s) have reached critical running hours (≥ ${fmt(HOUR_THRESHOLDS.high)} hrs) representing an estimated overhaul exposure of <b>${peso(reserveCrit)}</b>. Recorded maintenance spend on the active fleet totals <b>${peso(totalCost)}</b> (${peso(yearCost)} in ${nowYear}).`;

        const css = `
          .bp-band{background:#0d3f5f;color:#fff;padding:16px 18px;border-bottom:4px solid #f5c518;print-color-adjust:exact;-webkit-print-color-adjust:exact}
          .bp-band h1{font-size:18px;margin:0} .bp-band h2{color:#cfe3f5;font-size:12px;margin:4px 0 8px}
          .bp-pill{display:inline-block;border:1px solid #f5c518;color:#f5c518;border-radius:10px;padding:1px 8px;font-size:9px;font-weight:700;letter-spacing:1px}
          .kpis{display:flex;gap:8px;margin:12px 0}
          .kpi{flex:1;border:1px solid #cbd5e1;border-top:4px solid #0d3f5f;padding:8px 10px;background:#fff;print-color-adjust:exact;-webkit-print-color-adjust:exact}
          .kpi.k-er{border-top-color:#b91c1c}.kpi.k-wn{border-top-color:#f5c518}.kpi.k-ok{border-top-color:#15803d}
          .kpi .kl{font-size:8.5px;color:#555;letter-spacing:1px;font-weight:700}
          .kpi .kv2{font-size:19px;font-weight:700;margin:2px 0}
          .kpi .ks{font-size:9px;color:#555}
          .bluf{background:#fff8e1;border:1px solid #e8d28a;border-left:5px solid #f5c518;padding:10px 12px;font-size:11px;line-height:1.55;margin-bottom:4px;print-color-adjust:exact;-webkit-print-color-adjust:exact}
          h1.sec{font-size:13px;margin:16px 0 6px;border-bottom:2px solid #0d3f5f;padding-bottom:3px;page-break-after:avoid}
          .two{display:flex;gap:14px}.two>div{flex:1}
          .bar{height:8px;background:#e5e7eb}.bar i{display:block;height:100%;background:#0d3f5f;print-color-adjust:exact;-webkit-print-color-adjust:exact}
          .note{font-size:10px;color:#444;line-height:1.5}
          .dec li{margin-bottom:5px;line-height:1.45}
          tr{page-break-inside:avoid}
          @page{margin:11mm}
        `;

        const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>PPCWD Genset Fleet — Board Pack (Executive Summary)</title><style>${PRINT_CSS_SHARED}${css}</style></head><body>

        <div class="bp-band">
          <h1>PUERTO PRINCESA CITY WATER DISTRICT</h1>
          <h2>Engineering Services Department — Generator Fleet Board Pack</h2>
          <div style="font-size:9.5px"><span class="bp-pill">CONFIDENTIAL</span>&nbsp;&nbsp; Prepared for the Board of Directors &nbsp;|&nbsp; As of ${today} &nbsp;|&nbsp; Prepared by: ${esc((currentUser && currentUser.name) || "Engineering Services Department")}</div>
        </div>

        <h1 class="sec" style="border-bottom:none;margin-top:12px">Bottom line up front</h1>
        <div class="bluf">${bluf}</div>

        <div class="kpis">
          ${kpi("ACTIVE FLEET", act.length, rupCount + " RUP excluded")}
          ${kpi("AVAILABILITY", pctOf(byStatus.op, act.length) + "%", byStatus.op + " operational", "ok")}
          ${kpi("ONLINE CAPACITY", fmt(onlineKva) + " kVA", "of " + fmt(totalKva) + " kVA total")}
          ${kpi("PM OVERDUE / DUE SOON", (overdueList.length + dueSoonList.length), overdueList.length + " overdue · " + dueSoonList.length + " due soon", overdueList.length ? "er" : "wn")}
          ${kpi("MAINTENANCE SPEND", peso(totalCost), peso(yearCost) + " in " + nowYear + " · " + allR.length + " records")}
          ${kpi("OVERHAUL EXPOSURE", peso(reserveCrit), crit.length + " critical × " + peso(estCost), "er")}
        </div>

        <h1 class="sec">1 &nbsp; Fleet position — what we have and where it stands</h1>
        <div class="two">
          <div>
            ${tbl("<th>Status</th><th style='text-align:right'>Units</th><th style='text-align:right'>Share</th><th style='text-align:right'>kVA</th>",
              [["Operational", byStatus.op], ["Under Repair", byStatus.rep], ["Standby", byStatus.sb], ["Decommissioned", byStatus.decom], ["Other / unspecified", byStatus.other]].filter(x => x[1] > 0).map(([s, n]) => `<tr><td>${s}</td><td style="text-align:right"><b>${n}</b></td><td style="text-align:right">${pctOf(n, act.length)}%</td><td style="text-align:right">${fmt(act.filter(d => (d.status || "Operational") === s).reduce((sum, d) => sum + kvaOf(d), 0))}</td></tr>`).join("") +
              `<tr><td><b>Total active</b></td><td style="text-align:right"><b>${act.length}</b></td><td style="text-align:right"><b>100%</b></td><td style="text-align:right"><b>${fmt(totalKva)}</b></td></tr>`)}
            <p class="note">Capacity offline (under repair / decommissioned): <b>${fmt(offlineKva)} kVA</b>. RUP units are excluded from all fleet figures above and listed in the RUP Register.</p>
          </div>
          <div>
            ${tbl("<th>Largest units</th><th>Location</th><th style='text-align:right'>kVA</th><th>Status</th>",
              largest.map(d => `<tr><td><b>${esc(d.id)}</b></td><td>${esc(d.location || "—")}</td><td style="text-align:right">${esc(d.altKva || "—")}</td><td>${esc(d.status || "Operational")}</td></tr>`).join(""))}
            <p class="note">Fleet size mix: ${kvaBands.map(b => `${b.lab}: <b>${b.n}</b>`).join(" · ")}</p>
          </div>
        </div>
        <div class="two">
          <div>
            <p style="font-weight:700;margin:8px 0 4px">Units by location (top 6)</p>
            ${tbl("<th>Location</th><th style='text-align:right'>Units</th>", topLoc.map(([l, n]) => `<tr><td>${esc(l)}</td><td style="text-align:right"><b>${n}</b></td></tr>`).join(""))}
          </div>
          <div>
            <p style="font-weight:700;margin:8px 0 4px">Units by engine make (top 6)</p>
            ${tbl("<th>Engine make</th><th style='text-align:right'>Units</th>", topMaker.map(([l, n]) => `<tr><td>${esc(l)}</td><td style="text-align:right"><b>${n}</b></td></tr>`).join(""))}
          </div>
        </div>
        <p class="note">Average running hours (units with readings): <b>${fmt(avgHrs)} hrs</b> across ${withHrs.length} units. ${noRead.length ? `<b>${noRead.length} unit(s) have no running-hours reading</b> (${noRead.map(d => esc(d.id)).join(", ")}) — their wear cannot be assessed until meter readings are taken.` : "Every active unit has a running-hours reading."}</p>

        <h1 class="sec">2 &nbsp; Reliability risks — what needs attention now</h1>
        <p class="note">PM schedules are recorded for <b>${withSched.length} of ${act.length}</b> active units. Of those, <b>${overdueList.length}</b> are <b>overdue</b>${dueSoonList.length ? ` and <b>${dueSoonList.length}</b> are <b>due soon</b>` : ""}; <b>${pmOkCount}</b> are within their service interval. ${noSched.length ? `<b>${noSched.length} unit(s) have no PM schedule</b> (${noSched.slice(0, 12).map(d => esc(d.id)).join(", ")}${noSched.length > 12 ? ", …" : ""}).` : ""}</p>
        ${tbl("<th>Genset</th><th>Location</th><th>Service due</th><th style='text-align:right'>Position vs. due</th><th style='text-align:right'>kVA</th>", overdueRows, "No overdue or due-soon units.")}
        <p style="font-weight:700;margin:10px 0 4px">Units currently under repair (${underRepair.length})</p>
        ${tbl("<th>Genset</th><th>Location</th><th>Engine</th><th style='text-align:right'>kVA</th><th style='text-align:right'>Running Hrs</th><th>Status</th>", unitRows(underRepair), "None — no units under repair.")}

        <h1 class="sec">3 &nbsp; Ageing fleet &amp; overhaul horizon — what will need money</h1>
        <p class="note">Critical = at/above <b>${fmt(HOUR_THRESHOLDS.high)} running hours</b>. Watchlist = ${fmt(HOUR_THRESHOLDS.medium)}–${fmt(HOUR_THRESHOLDS.high - 1)} hrs, approaching critical. Cost basis: <b>${peso(estCost)} per overhaul</b> (Threshold Settings) — a planning placeholder to be replaced by supplier quotations before appropriation. Critical reserve at this basis: <b>${peso(reserveCrit)}</b>; watchlist phasing exposure: <b>${peso(watchExposure)}</b>.</p>
        <p style="font-weight:700;margin:6px 0 4px">Critical-hours units — overhaul programming candidates (${crit.length})</p>
        ${tbl("<th>Genset</th><th>Location</th><th>Engine</th><th style='text-align:right'>kVA</th><th style='text-align:right'>Running Hrs</th><th>Past overhauls</th><th style='text-align:right'>Est. cost</th>", critRows, "None at/above the critical threshold.")}
        <p style="font-weight:700;margin:10px 0 4px">Watchlist — approaching critical (${watch.length}${watch.length > 12 ? ", top 12 shown" : ""})</p>
        ${tbl("<th>Genset</th><th>Location</th><th>Engine</th><th style='text-align:right'>kVA</th><th style='text-align:right'>Running Hrs</th><th style='text-align:right'>Hrs to critical</th><th style='text-align:right'>Est. time to critical</th>", watchRows, "None in the watchlist band.")}

        <h1 class="sec">4 &nbsp; Maintenance money — where it went</h1>
        <div class="two">
          <div>
            <p style="font-weight:700;margin:0 0 4px">Spend by work type (active fleet, ${allR.length} records)</p>
            ${tbl("<th>Type</th><th style='text-align:right'>Records</th><th>Share of spend</th><th style='text-align:right'>Cost</th>", typeRows, "No repair records on the active fleet.")}
          </div>
          <div>
            <p style="font-weight:700;margin:0 0 4px">Spend by calendar year</p>
            ${tbl("<th>Year</th><th></th><th style='text-align:right'>Cost</th>", yearRows, "No dated repair records.")}
            <p class="note">Total recorded: <b>${peso(totalCost)}</b> · ${nowYear} to date: <b>${peso(yearCost)}</b>. Preventive vs. corrective split is in the table at left (PM-type records under “Preventive Maintenance”).</p>
          </div>
        </div>
        <p style="font-weight:700;margin:6px 0 4px">Highest-cost units (all-time, active fleet)</p>
        ${tbl("<th>Genset</th><th>Location</th><th style='text-align:right'>Repair records</th><th style='text-align:right'>Last repair</th><th style='text-align:right'>Total cost</th>", topCostRows, "No cost history recorded.")}

        <h1 class="sec">5 &nbsp; Data quality &amp; operational gaps</h1>
        <p class="note">
          • Units with <b>no running-hours reading</b>: <b>${noRead.length}</b>${noRead.length ? " (" + noRead.map(d => esc(d.id)).join(", ") + ")" : ""}.<br>
          • Units with <b>no PM schedule</b>: <b>${noSched.length}</b>${noSched.length ? " (" + noSched.slice(0, 12).map(d => esc(d.id)).join(", ") + (noSched.length > 12 ? ", …" : "") + ")" : ""}.<br>
          • Units with <b>no inspection report on record</b>: <b>${noInspCount}</b>.<br>
          • Spares at/below minimum stock: <b>${lowSpares.length}</b>${lowSpares.length ? " — " + lowSpares.slice(0, 10).map(s => `${esc(s.name)} (${parseInt(s.qty, 10) || 0}/${parseInt(s.min, 10) || 0})`).join(", ") + (lowSpares.length > 10 ? ", …" : "") : ""}.<br>
          • RUP units excluded from fleet figures: <b>${rupCount}</b> (see RUP Register for disposal status).
        </p>

        <h1 class="sec">Decisions sought</h1>
        <ol class="dec">
          <li><b>Note</b> the fleet position: ${act.length} active units, ${pctOf(byStatus.op, act.length)}% operational, ${fmt(onlineKva)} kVA online — and the data gaps in §5.</li>
          <li><b>Approve an overhaul reserve of ${peso(reserveCrit)}</b> for the ${crit.length} critical-hours unit(s) in §3, subject to supplier quotations replacing the ${peso(estCost)}-per-unit planning basis.</li>
          <li><b>Direct completion of overdue preventive maintenance</b> for the ${overdueList.length + dueSoonList.length} unit(s) listed in §2, and PM-schedule coverage for the remaining ${noSched.length} unit(s) without a schedule, by next quarter.</li>
          <li><b>Note</b> the ${watch.length} watchlist unit(s) (${peso(watchExposure)} phasing exposure) and direct quarterly re-assessment against running-hours growth.</li>
          <li><b>Note</b> the ${rupCount} RUP unit(s) excluded from the active fleet, for disposal processing per the RUP Register.</li>
        </ol>

        <p class="note" style="margin-top:10px"><b>Basis &amp; definitions.</b> Generated from the Genset Fleet Monitoring system (${today}). Active fleet excludes RUP-classified units. “Operational”, “Under Repair”, “Standby”, “Decommissioned” are the recorded unit statuses. PM overdue/due-soon follows each unit’s tiered PM schedule (250/500/1,000/10,000-hr tiers and calendar rule). Critical/watchlist bands use the configured thresholds (critical ≥ ${fmt(HOUR_THRESHOLDS.high)} hrs; watchlist ≥ ${fmt(HOUR_THRESHOLDS.medium)} hrs). Money figures are sums of recorded repair costs on the active fleet; the overhaul estimate is a planning placeholder, not a quotation. kVA uses the first figure of ranged ratings (e.g. “35/40” = 35).</p>

        <div style="display:flex;gap:40px;margin-top:28px;font-size:10px">
          <div style="border-top:2px solid #000;padding-top:4px;flex:1">Prepared by: Engineering Services Department<br>Date: ${today}</div>
          <div style="border-top:2px solid #000;padding-top:4px;flex:1">Noted by: General Manager<br>Date: ____________</div>
          <div style="border-top:2px solid #000;padding-top:4px;flex:1">Presented to the Board of Directors<br>Date: ____________</div>
        </div>

        <div class="ft">PPCWD Genset Fleet Monitoring &nbsp;|&nbsp; Confidential — Board Pack (Executive Summary) &nbsp;|&nbsp; Generated ${today} by ${esc((currentUser && currentUser.name) || "Engineering Services Department")}</div>

        </body></html>`;

        const w = window.open("", "_blank");

        if (!w) { showToast("Allow popups to print the board pack.", "warn"); return; }

        w.document.write((window.__roClean || function(h) { return h; })(html));

        w.document.close();

        setTimeout(() => w.print(), 500);

        logAudit("PRINT", "Board pack (executive summary)");

      }
      function printDailyDigest() {

        const today = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });

        const esc = s => String(s == null ? "" : s);

        const overdue = data.filter(d => pmSchedules[d.id] && getPmStatus(d.id, d.runningHours)?.urgent)

          .map(d => ({ d, st: getPmStatus(d.id, d.runningHours) }))

          .sort((a, b) => (a.st?.hoursRemaining ?? 99999) - (b.st?.hoursRemaining ?? 99999));

        const noRead = data.filter(d => d.runningHours === null || d.runningHours === undefined);

        const crit = data.filter(d => d.runningHours !== null && d.runningHours !== undefined && d.runningHours >= HOUR_THRESHOLDS.high).sort((a, b) => b.runningHours - a.runningHours);

        const underRepair = data.filter(d => d.status === "Under Repair");
        const lowSpares = spares.filter(s => (parseInt(s.qty, 10) || 0) <= (parseInt(s.min, 10) || 0));

        const sec = (title, body) => `<h1 style="font-size:13px;margin:14px 0 6px">${title}</h1>${body}`;

        const tbl = (heads, body) => `<table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${body || `<tr><td colspan="${heads.length}">None</td></tr>`}</tbody></table>`;

        const html = `<!DOCTYPE html><html><head><title>PPCWD Daily Digest</title><style>${PRINT_CSS_SHARED}</style></head><body>

        <div class="hdr"><h1>PUERTO PRINCESA CITY WATER DISTRICT</h1><h2>Engineering Services Department &mdash; Genset Daily Digest</h2>

        <div style="font-size:9px">${today} &nbsp;|&nbsp; For: ${esc((currentUser&&currentUser.name)||"")} ${esc((currentUser&&currentUser.role)||"")}</div></div>

        ${sec("Overdue / due-soon PM (" + overdue.length + ")", tbl(["Genset","Location","PM state","Hrs remaining"], overdue.map(({d, st}) => `<tr><td><b>${esc(d.id)}</b></td><td>${esc(d.location||"-")}</td><td>${esc(st?.label||"-")}</td><td>${st&&st.hoursRemaining!==undefined?Math.round(st.hoursRemaining).toLocaleString():"-"}</td></tr>`).join("")))}

        ${sec("No running-hours reading (" + noRead.length + ")", tbl(["Genset","Location","Engine"], noRead.map(d => `<tr><td><b>${esc(d.id)}</b></td><td>${esc(d.location||"-")}</td><td>${esc(d.engineMaker||"")} ${esc(d.engineModel||"")}</td></tr>`).join("")))}

        ${sec("Critical-hours units (" + crit.length + ")", tbl(["Genset","Location","Running Hrs"], crit.map(d => `<tr><td><b>${esc(d.id)}</b></td><td>${esc(d.location||"-")}</td><td style="text-align:right;font-weight:600">${Math.round(d.runningHours).toLocaleString()}</td></tr>`).join("")))}

        ${sec("Low / out-of-stock spares (" + lowSpares.length + ")", tbl(["Item", "On hand", "Min level"], lowSpares.map(s => `<tr><td>${esc(s.name)}</td><td>${esc(s.qty)}</td><td>${esc(s.min)}</td></tr>`).join("")))}
        ${sec("Under repair (" + underRepair.length + ")", tbl(["Genset","Location","Engine"], underRepair.map(d => `<tr><td><b>${esc(d.id)}</b></td><td>${esc(d.location||"-")}</td><td>${esc(d.engineMaker||"")} ${esc(d.engineModel||"")}</td></tr>`).join("")))}

        <div class="ft">PPCWD Genset Fleet Monitoring &nbsp;|&nbsp; ${today}</div>

        </body></html>`;

        const w = window.open("", "_blank");

        if (!w) { showToast("Allow popups to print the digest.", "warn"); return; }

        w.document.write((window.__roClean || function(h) { return h; })(html));

        w.document.close();

        setTimeout(() => w.print(), 500);

        logAudit("PRINT", "Daily digest");

      }
      function printVerificationWorksheet() {

        const today = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });

        const esc = s => String(s == null ? "" : s);

        const sorted = [...data].sort((a, b) => String(a.location || "").localeCompare(String(b.location || "")) || a.id.localeCompare(b.id));

        const html = `<!DOCTYPE html><html><head><title>PPCWD Verification Worksheet</title><style>${PRINT_CSS_SHARED}

        td.blank { background: #fffdf5; min-width: 110px; } @media print { body { margin: 8px; } th { font-size: 9px; } td { font-size: 9px; } }</style></head><body>

        <div class="hdr"><h1>PUERTO PRINCESA CITY WATER DISTRICT</h1><h2>Engineering Services Department &mdash; Physical Verification Worksheet</h2>

        <div style="font-size:9px">Instructions: visit each unit; tick Verified only if physically seen. Write the ACTUAL location/meter if different from record, note nameplate photo taken, confirm status, initial &amp; date. Return completed sheets to Engineering for encoding.</div>

        <div style="font-size:9px;margin-top:4px">Site / round: ______________________ &nbsp;|&nbsp; Verified by: ______________________ &nbsp;|&nbsp; Date: ${today}</div></div>

        <table><thead><tr><th>#</th><th>Genset</th><th>Recorded location</th><th>Engine / Serial (recorded)</th><th>Running hrs (recorded)</th><th>Status (recorded)</th><th>Verified?</th><th>Actual location (if different)</th><th>Actual meter reading</th><th>Nameplate photo?</th><th>Confirmed (initials/date)</th></tr></thead><tbody>

        ${sorted.map((d, i) => `<tr><td>${i + 1}</td><td><b>${esc(d.id)}</b></td><td>${esc(d.location || "-")}</td><td>${esc(d.engineMaker || "")} ${esc(d.engineModel || "")}<br>${esc(d.engineSerial || "-")}</td><td>${d.runningHours != null ? Math.round(d.runningHours).toLocaleString() : "-"}</td><td>${esc(d.status || "Operational")}</td><td class="blank"></td><td class="blank"></td><td class="blank"></td><td class="blank"></td><td class="blank"></td></tr>`).join("")}

        </tbody></table>

        <div class="ft">PPCWD Genset Fleet Monitoring &nbsp;|&nbsp; Worksheet generated ${today} &mdash; ${sorted.length} active units (RUP excluded)</div>

        </body></html>`;

        const w = window.open("", "_blank");

        if (!w) { showToast("Allow popups to print the worksheet.", "warn"); return; }

        w.document.write((window.__roClean || function(h) { return h; })(html));

        w.document.close();

        setTimeout(() => w.print(), 500);

        logAudit("PRINT", "Verification worksheet (" + sorted.length + " units)");

      }
      function printOverhaulReport() {
        const today = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
        const esc = s => String(s == null ? "" : s);
        let estCost = 200000;
        try { const c = JSON.parse(localStorage.getItem("ppcwd_config") || "{}"); if (c.overhaulCost) estCost = parseInt(c.overhaulCost, 10) || 200000; } catch {}
        const crit = data.filter(d => d.runningHours != null && d.runningHours >= HOUR_THRESHOLDS.high).sort((a, b) => b.runningHours - a.runningHours);
        const watch = data.filter(d => d.runningHours != null && d.runningHours >= HOUR_THRESHOLDS.medium && d.runningHours < HOUR_THRESHOLDS.high).sort((a, b) => b.runningHours - a.runningHours);
        const pastOverhaul = u => {
          const ov = (repairHistory[u.id] || []).filter(r => r.type === "Overhaul" || /overhaul/i.test(r.description || ""));
          return ov.length ? { n: ov.length, cost: ov.reduce((s, r) => s + (parseFloat(r.cost) || 0), 0), last: ov.map(r => r.date).sort().slice(-1)[0] } : null;
        };
        const row = (u, band) => { const po = pastOverhaul(u); return `<tr><td><b>${esc(u.id)}</b></td><td>${esc(u.location || "-")}</td><td>${esc(u.engineMaker || "")} ${esc(u.engineModel || "")}</td><td>${esc(u.altKva || "-")}</td><td style="text-align:right;font-weight:600">${Math.round(u.runningHours).toLocaleString()}</td><td>${band}</td><td>${po ? po.n + " overhaul(s) - \u20b1" + po.cost.toLocaleString() + " (last " + po.last + ")" : "None recorded"}</td><td style="text-align:right">\u20b1${estCost.toLocaleString()}</td></tr>`; };
        const tbl = (title, list, band) => `<h1 style="font-size:13px;margin:14px 0 6px">${title}</h1><table><thead><tr><th>Genset</th><th>Location</th><th>Engine</th><th>kVA</th><th style="text-align:right">Running Hrs</th><th>Band</th><th>Past overhauls</th><th style="text-align:right">Est. cost</th></tr></thead><tbody>${list.length ? list.map(u => row(u, band)).join("") : `<tr><td colspan="8">None</td></tr>`}</tbody></table>`;
        const html = `<!DOCTYPE html><html><head><title>PPCWD Overhaul Planning Report</title><style>${PRINT_CSS_SHARED}</style></head><body>
        <div class="hdr"><h1>PUERTO PRINCESA CITY WATER DISTRICT</h1><h2>Engineering Services Department &mdash; Overhaul Planning Report</h2>
        <div style="font-size:9px">CONFIDENTIAL &nbsp;|&nbsp; As of ${today} &nbsp;|&nbsp; Estimate basis: \u20b1${estCost.toLocaleString()} per unit (Threshold Settings) &mdash; replace with supplier quotations before appropriation</div></div>
        <div style="display:flex;gap:10px;margin-bottom:6px">
          <div style="background:#fdf0ef;border:1px solid #f0b8b2;padding:10px 12px;flex:1"><div style="font-size:9px;color:#555">CRITICAL UNITS</div><div style="font-size:20px;font-weight:700">${crit.length}</div><div style="font-size:9px;color:#555">at/above ${HOUR_THRESHOLDS.high.toLocaleString()} hrs</div></div>
          <div style="background:#fdf6e3;border:1px solid #e8d28a;padding:10px 12px;flex:1"><div style="font-size:9px;color:#555">WATCHLIST UNITS</div><div style="font-size:20px;font-weight:700">${watch.length}</div><div style="font-size:9px;color:#555">${HOUR_THRESHOLDS.medium.toLocaleString()}&ndash;${(HOUR_THRESHOLDS.high - 1).toLocaleString()} hrs</div></div>
          <div style="background:#f8fafc;border:1px solid #cbd5e1;border-top:4px solid #1a3a5c;padding:10px 12px;flex:1"><div style="font-size:9px;color:#555">RESERVE REQUIRED (CRITICAL)</div><div style="font-size:20px;font-weight:700">\u20b1${(crit.length * estCost).toLocaleString()}</div><div style="font-size:9px;color:#555">${crit.length} x \u20b1${estCost.toLocaleString()}</div></div>
          <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:10px 12px;flex:1"><div style="font-size:9px;color:#555">WATCHLIST EXPOSURE</div><div style="font-size:20px;font-weight:700">\u20b1${(watch.length * estCost).toLocaleString()}</div><div style="font-size:9px;color:#555">phasing candidate</div></div>
        </div>
        ${tbl("Critical units â€” overhaul now / programme", crit, "CRITICAL")}
        ${tbl("Watchlist â€” plan within the year", watch, "HIGH")}
        <h1 style="font-size:13px;margin:14px 0 6px">Recommendation</h1>
        <p>(1) Approve a costed overhaul programme for the ${crit.length} critical unit(s) above, subject to supplier quotations replacing the \u20b1${estCost.toLocaleString()} placeholder. (2) Re-assess watchlist units quarterly against hours growth. (3) For units with past overhauls recorded, base estimates on actual past overhaul costs shown.</p>
        <div style="display:flex;gap:40px;margin-top:28px;font-size:10px">
          <div style="border-top:2px solid #000;padding-top:4px;flex:1">Prepared by: Engineering Services Department<br>Date: ${today}</div>
          <div style="border-top:2px solid #000;padding-top:4px;flex:1">Noted by: General Manager<br>Date: ____________</div>
          <div style="border-top:2px solid #000;padding-top:4px;flex:1">Board approval<br>Date: ____________</div>
        </div>
        <div class="ft">PPCWD Genset Fleet Monitoring &nbsp;|&nbsp; Confidential &mdash; generated ${today} by ${esc((currentUser && currentUser.name) || "")}</div>
        </body></html>`;
        const w = window.open("", "_blank");
        if (!w) { showToast("Allow popups to print the overhaul report.", "warn"); return; }
        w.document.write((window.__roClean || function(h) { return h; })(html));
        w.document.close();
        setTimeout(() => w.print(), 500);
        logAudit("PRINT", "Overhaul planning report");
      }






      function openRepairForm(gensetId, repair = null) {if(window.__PPCWD_VIEW_ONLY__)return;
        setEditRepairId(repair ? repair.id : null);
        setRepairForm(repair ? { ...repair } : {
          id:             "R" + Date.now() + Math.random().toString(36).slice(2, 5),
          date:           new Date().toISOString().split("T")[0],
          type:           "Corrective Repair",
          description:    "",
          jobOrderNo:     "",
          technician:     "",
          cost:           "",
          status:         "Completed",
          hoursAtService: "",
          downtimeHours:  "",
          laborHours:     "",
          partsUsed:      "",
          spareId:        "",
          spareQtyUsed:   "",
        });
      }

      function saveRepair(gensetId) {if(window.__PPCWD_VIEW_ONLY__)return;
        if (!repairForm.date) { showToast("Repair date is required.", "warn"); return; }
        if (!repairForm.description?.trim()) { showToast("Description is required.", "warn"); return; }
        setRepairHistory(prev => {
          const existing = prev[gensetId] || [];
          if (editRepairId) {
            return { ...prev, [gensetId]: existing.map(r => r.id === editRepairId ? repairForm : r) };
          } else {
            return { ...prev, [gensetId]: [...existing, repairForm] };
          }
        });
        setRepairForm(null);
        if (repairForm.spareId && parseInt(repairForm.spareQtyUsed, 10) > 0) {
          const useQty = parseInt(repairForm.spareQtyUsed, 10);
          const spUsed = spares.find(s => s.id === repairForm.spareId);
          setSpares(prev => prev.map(s => s.id === repairForm.spareId ? { ...s, qty: Math.max(0, (parseInt(s.qty, 10) || 0) - useQty) } : s));
          logAudit("SPARE USE", (spUsed ? spUsed.name : repairForm.spareId) + " x" + useQty + " on " + gensetId);
        }
        setEditRepairId(null);
        showToast(editRepairId ? "Repair record updated" : "Repair record saved"); logAudit(editRepairId ? "EDIT REPAIR" : "ADD REPAIR", gensetId);
      }

      async function deleteRepair(gensetId, repairId) {if(window.__PPCWD_VIEW_ONLY__||!requireAdmin("delete repair records"))return;
        const ok = await showConfirm({ title: "Delete Repair Record", message: "Delete this repair record?", detail: "This action cannot be undone.", confirmLabel: "Delete" });
        if (!ok) return;
        setRepairHistory(prev => ({ ...prev, [gensetId]: (prev[gensetId] || []).filter(r => r.id !== repairId) }));
        showToast("Repair record deleted", "warn"); logAudit("DELETE REPAIR", gensetId + " " + repairId);
      }

      async function deleteAllRepairsForUnit(gensetId) {if(window.__PPCWD_VIEW_ONLY__||!requireAdmin("delete repair records"))return;
        const count = (repairHistory[gensetId] || []).length;
        if (!count) return;
        const ok = await showConfirm({ title: "Delete All Repairs", message: `Delete ALL ${count} repair record${count !== 1 ? "s" : ""} for ${gensetId}?`, detail: "This permanently removes the entire repair history for this unit and cannot be undone.", confirmLabel: `Delete ${count} Record${count !== 1 ? "s" : ""}` });
        if (!ok) return;
        setRepairHistory(prev => { const next = { ...prev }; delete next[gensetId]; return next; });
        showToast(`All repairs for ${gensetId} deleted`, "warn");
      }

      async function deleteAllRepairsGlobal() {if(window.__PPCWD_VIEW_ONLY__||!requireAdmin("delete repair records"))return;
        const total = allRepairs.length;
        if (!total) return;
        const ok = await showConfirm({ title: "Clear All Repair History", message: `Delete ALL ${total} repair records across ALL gensets?`, detail: "This permanently clears the entire repair history database and cannot be undone.", confirmLabel: `Delete All ${total} Records` });
        if (!ok) return;
        setRepairHistory({});
        showToast("All repair history cleared", "warn");
      }

      async function deleteFilteredRepairs() {if(window.__PPCWD_VIEW_ONLY__||!requireAdmin("delete repair records"))return;
        const count = filteredRepairs.length;
        if (!count) return;
        const ok = await showConfirm({ title: "Delete Filtered Records", message: `Delete these ${count} filtered repair record${count !== 1 ? "s" : ""}?`, detail: "Only the currently filtered records will be deleted. This cannot be undone.", confirmLabel: `Delete ${count} Record${count !== 1 ? "s" : ""}` });
        if (!ok) return;
        const idsToDelete = new Set(filteredRepairs.map(r => r.id));
        setRepairHistory(prev => {
          const next = {};
          Object.entries(prev).forEach(([gid, repairs]) => {
            const remaining = repairs.filter(r => !idsToDelete.has(r.id));
            if (remaining.length) next[gid] = remaining;
          });
          return next;
        });
        showToast(`${count} repair record${count !== 1 ? "s" : ""} deleted`, "warn");
      }

      // ─── PM SCHEDULING ────────────────────────────────────────────────────
      // PM tier definitions (in running hours)
      const PM_TIERS = [
        { label: "250 hrs",    hours: 250,   color: "#1e40af", badge: "#dbeafe", name: "250-Hr Service"    },
        { label: "500 hrs",    hours: 500,   color: "#166534", badge: "#dcfce7", name: "500-Hr Service"    },
        { label: "1,000 hrs",  hours: 1000,  color: "#6b21a8", badge: "#f3e8ff", name: "1,000-Hr Service"  },
        { label: "10,000 hrs", hours: 10000, color: "#92400e", badge: "#fef3c7", name: "10,000-Hr Service" },
      ];
      const PM_INTERVALS = [
        ...PM_TIERS,
        { label: "Custom", hours: null },
      ];

      // Auto-detect which PM tiers are due based on running hours and last completed hours
      function getMultiTierPmStatus(runningHours, pmData) {
        if (runningHours === null || runningHours === undefined) return [];
        const lastDone = pmData?.lastPMHoursPerTier || {};
        return PM_TIERS.map(tier => {
          const lastAt   = lastDone[tier.hours] ?? 0;
          // How many complete cycles have been done?
          const cyclesDone    = Math.floor(lastAt / tier.hours);
          const nextDueAt     = (cyclesDone + 1) * tier.hours;
          const hoursRemaining = nextDueAt - runningHours;
          const pct = Math.min(100, Math.max(0, ((runningHours - lastAt) / tier.hours) * 100));
          let statusLabel, urgency, color, bg;
          if (hoursRemaining <= 0)  { statusLabel = "OVERDUE";  urgency = 2; color = "#ef4444"; bg = "#3b0a0a"; }
          else if (hoursRemaining <= Math.round(tier.hours * 0.1))
                                    { statusLabel = "DUE SOON"; urgency = 1; color = "#f59e0b"; bg = "#2d1a00"; }
          else if (hoursRemaining <= Math.round(tier.hours * 0.2))
                                    { statusLabel = "UPCOMING"; urgency = 0; color = "#facc15"; bg = "#1c1500"; }
          else                      { statusLabel = "OK";       urgency = 0; color = "#22c55e"; bg = "#052e16"; }
          return { ...tier, nextDueAt, hoursRemaining, pct, statusLabel, urgency, color, bg, lastAt };
        });
      }

      const INITIAL_PM = {
        "GS-004": { intervalHours: 1000, lastPMHours: 39000, lastPMDate: "2023-11-20", notes: "Major overhaul completed at 39,000 hrs", lastPMHoursPerTier: {250:39000,500:39000,1000:39000,10000:30000} },
        "GS-009": { intervalHours: 1000, lastPMHours: 38800, lastPMDate: "2024-01-05", notes: "Seal replacement done" },
        "GS-021": { intervalHours: 1000, lastPMHours: 32500, lastPMDate: "2023-04-14", notes: "AVR replaced" },
        "GS-043": { intervalHours: 1000, lastPMHours: 39000, lastPMDate: "2022-12-01", notes: "Annual PM completed" },
        "GS-033": { intervalHours: 500,  lastPMHours: 34000, lastPMDate: "2024-03-25", notes: "Major service 34K milestone" },
        "GS-019": { intervalHours: 1000, lastPMHours: 11000, lastPMDate: "2023-09-05", notes: "Turbocharger replaced" },
        "GS-016": { intervalHours: 500,  lastPMHours: 4000,  lastPMDate: "2023-06-10", notes: "Routine service" },
        "GS-029": { intervalHours: 1000, lastPMHours: 13000, lastPMDate: "2022-08-15", notes: "Oil change and belt inspection" },
        "GS-040": { intervalHours: 500,  lastPMHours: 8500,  lastPMDate: "2023-12-01", notes: "Scheduled service" },
        "GS-025": { intervalHours: 1000, lastPMHours: 9000,  lastPMDate: "2023-07-20", notes: "Filter and coolant change" },
      };

      const [pmSchedules, setPmSchedules] = __roData(() => __loadStore("ppcwd_pm", "pmSchedules", INITIAL_PM));
      const [pmForm, setPmForm] = __roUi(null);
      const [pmTarget, setPmTarget] = useState(null); // gensetId being edited

      React.useEffect(() => {
        triggerSave(undefined, undefined, pmSchedules, undefined);
      }, [pmSchedules]);

      // Calculate PM status for a unit — returns the most urgent tier
      function getPmStatus(gensetId, runningHours) {
        const pm = pmSchedules[gensetId];
        if (!pm || runningHours === null) return null;
        const tiers = getMultiTierPmStatus(runningHours, pm);
        // Return the most urgent tier
        const worst = tiers.reduce((a, b) => b.urgency > a.urgency ? b : (b.urgency === a.urgency && b.hoursRemaining < a.hoursRemaining ? b : a));
        let calOverdue = false, calDueSoon = false, calDaysLeft = null;
        if (pm.calendarDays && pm.lastPMDate) {
          const calDue = new Date(pm.lastPMDate + "T00:00:00");
          calDue.setDate(calDue.getDate() + parseInt(pm.calendarDays, 10));
          calDaysLeft = Math.ceil((calDue - new Date()) / 86400000);
          if (calDaysLeft < 0) calOverdue = true; else if (calDaysLeft <= 7) calDueSoon = true;
        }
        return {
          label: calOverdue ? "OVERDUE" : (calDueSoon && worst.urgency === 0 ? "DUE SOON" : worst.statusLabel),
          color: calOverdue ? "#ef4444" : worst.color,
          bg: calOverdue ? "#3b0a0a" : worst.bg,
          hoursRemaining: worst.hoursRemaining,
          dueAt: worst.nextDueAt,
          pct: worst.pct,
          urgent: worst.urgency > 0 || calOverdue || calDueSoon, calendarDaysLeft: calDaysLeft,
          tier: worst.label,
          allTiers: tiers,
        };
      }

      // All units with PM status
      const pmSummary = useMemo(() => {
        return data.map(d => {
          const pm = pmSchedules[d.id];
          const status = getPmStatus(d.id, d.runningHours);
          return { ...d, pm, pmStatus: status };
        }).filter(d => d.pm && d.status !== "Decommissioned" && d.status !== "Under Repair"); // only units with PM schedules, excluding decommissioned and under-repair units
      }, [data, pmSchedules]);

      const overdueCount = useMemo(() => {
        // Count units that have ANY tier overdue or due soon
        return pmSummary.filter(d => d.pmStatus?.urgent).length;
      }, [pmSummary]);

      // Units on a 250-hr PM interval that are OVERDUE or DUE SOON for servicing
      const pm250Due = useMemo(() => {
        return pmSummary.filter(d => d.pm?.intervalHours === 250 && d.pmStatus?.urgent)
          .sort((a, b) => (a.pmStatus?.hoursRemaining ?? 99999) - (b.pmStatus?.hoursRemaining ?? 99999));
      }, [pmSummary]);
      const [showPmAlert, setShowPmAlert] = React.useState(false);
      const [showBackupMenu, setShowBackupMenu] = React.useState(false);
      // When was the last backup (HTML or JSON export) made? Kept per browser; an exported file also carries its own export date.
      const [lastBackup, setLastBackup] = React.useState(() => {
        let ls = ""; try { ls = localStorage.getItem("ppcwd_last_backup") || ""; } catch {}
        const emb = (window.__PPCWD_DATA__ && window.__PPCWD_DATA__.exportDate) || "";
        return (ls && emb) ? (ls > emb ? ls : emb) : (ls || emb);
      });
      const markBackupDone = () => { const iso = new Date().toISOString(); try { localStorage.setItem("ppcwd_last_backup", iso); } catch {} setLastBackup(iso); };
      const backupAgeDays = lastBackup ? Math.floor((Date.now() - new Date(lastBackup).getTime()) / 86400000) : null;
      const backupLabel = backupAgeDays === null ? "No backup yet"
        : backupAgeDays <= 0 ? "Last backup: today"
        : backupAgeDays === 1 ? "Last backup: yesterday"
        : "Last backup: " + backupAgeDays + " days ago";
      const backupColor = (backupAgeDays === null || backupAgeDays > 14) ? "#ef4444" : backupAgeDays > 7 ? "#f59e0b" : "var(--muted)";
      const [showReportsMenu, setShowReportsMenu] = React.useState(false);
      const [pmIntervalFilter, setPmIntervalFilter] = React.useState("ALL"); // ALL | 250 | 500 | 1000 | 10000
      const [pmDueOnly, setPmDueOnly] = React.useState(false);

      function openPmForm(gensetId) {if(window.__PPCWD_VIEW_ONLY__)return;
        setPmTarget(gensetId);
        const existing = pmSchedules[gensetId];
        setPmForm(existing ? { ...existing, customHours: "" } : {
          intervalHours: 500, calendarDays: "", lastPMHours: "", lastPMDate: new Date().toISOString().split("T")[0], notes: "", customHours: ""
        });
      }

      function savePm(gensetId) {
        if (!pmForm.intervalHours || pmForm.intervalHours <= 0) { showToast("PM interval must be greater than 0.", "warn"); return; }
        if (pmForm.lastPMHours === "" || isNaN(parseFloat(pmForm.lastPMHours))) { showToast("Last PM hours is required.", "warn"); return; }
        setPmSchedules(prev => ({ ...prev, [gensetId]: { intervalHours: pmForm.intervalHours, lastPMHours: parseFloat(pmForm.lastPMHours) || 0, lastPMDate: pmForm.lastPMDate, notes: pmForm.notes, calendarDays: pmForm.calendarDays ? (parseInt(pmForm.calendarDays, 10) || 0) : 0 } }));
        try { const __d = pmForm.lastPMDate, __h = parseFloat(pmForm.lastPMHours); if (__d && !isNaN(__h)) setHoursLog(prev => { const arr = [...(prev[gensetId] || [])]; if (!arr.some(e => e.date === __d && Number(e.hours) === __h)) arr.push({ date: __d, hours: __h, note: "PM schedule baseline" }); return { ...prev, [gensetId]: arr.sort((a, b) => new Date(a.date) - new Date(b.date)) }; }); } catch {}
        setPmForm(null); setPmTarget(null);
        showToast("PM schedule saved");
      }

      async function deletePm(gensetId) { if (!requireAdmin("delete PM schedules")) return;
        const ok = await showConfirm({ title: "Remove PM Schedule", message: `Remove PM schedule for ${gensetId}?`, detail: "The unit's maintenance interval and history will be cleared. This cannot be undone.", confirmLabel: "Remove Schedule" });
        if (ok) {
          setPmSchedules(prev => { const n = {...prev}; delete n[gensetId]; return n; });
          showToast("PM schedule removed", "warn");
        }
      }

      function markPmDone(gensetId, currentHours, tierHours) {if(window.__PPCWD_VIEW_ONLY__)return;
        const today = new Date().toISOString().split("T")[0];
        setPmSchedules(prev => {
          const existing = prev[gensetId] || {};
          const lastPMHoursPerTier = { ...(existing.lastPMHoursPerTier || {}) };
          const lastPMDatePerTier  = { ...(existing.lastPMDatePerTier  || {}) };
          if (tierHours) {
            // Mark only this specific tier as done
            lastPMHoursPerTier[tierHours] = parseFloat(currentHours);
            lastPMDatePerTier[tierHours]  = today;
          } else {
            // Legacy: mark all tiers
            PM_TIERS.forEach(t => { lastPMHoursPerTier[t.hours] = parseFloat(currentHours); lastPMDatePerTier[t.hours] = today; });
          }
          return { ...prev, [gensetId]: { ...existing, lastPMHours: currentHours, lastPMDate: today, lastPMHoursPerTier, lastPMDatePerTier } };
        });
        const entry = { date: today, hours: parseFloat(currentHours), note: `PM ${tierHours ? tierHours.toLocaleString()+"hr " : ""}completed — auto logged` };
        setHoursLog(prev => {
          const existing = prev[gensetId] || [];
          const filtered = existing.filter(e => e.date !== today);
          return { ...prev, [gensetId]: [...filtered, entry].sort((a,b) => new Date(a.date)-new Date(b.date)) };
        });
        const tierLabel = tierHours ? ` (${tierHours.toLocaleString()}-hr service)` : "";
        showToast(`PM${tierLabel} completed for ${gensetId} at ${currentHours?.toLocaleString()} hrs`);
      }

      // ─── RUNNING HOURS LOG ────────────────────────────────────────────────
      const INITIAL_HOURS_LOG = {
        "GS-004": [
          { date: "2024-01-15", hours: 39200, note: "Monthly reading" },
          { date: "2024-02-15", hours: 39480, note: "Monthly reading" },
          { date: "2024-03-15", hours: 39756, note: "Monthly reading" },
        ],
        "GS-009": [
          { date: "2024-01-10", hours: 39200, note: "Monthly reading" },
          { date: "2024-02-10", hours: 39380, note: "Monthly reading" },
          { date: "2024-03-10", hours: 39543, note: "Monthly reading" },
        ],
        "GS-021": [
          { date: "2024-01-20", hours: 32800, note: "Monthly reading" },
          { date: "2024-02-20", hours: 32950, note: "Monthly reading" },
          { date: "2024-03-20", hours: 33089, note: "Monthly reading" },
        ],
        "GS-033": [
          { date: "2024-01-25", hours: 33900, note: "Monthly reading" },
          { date: "2024-02-25", hours: 34080, note: "Monthly reading" },
          { date: "2024-03-25", hours: 34258, note: "Monthly reading" },
        ],
        "GS-019": [
          { date: "2024-01-05", hours: 11500, note: "Monthly reading" },
          { date: "2024-02-05", hours: 11680, note: "Monthly reading" },
          { date: "2024-03-05", hours: 11842, note: "Monthly reading" },
        ],
      };

      const [repairTypeModal, setRepairTypeModal] = useState(null);
      const [kvaInfoModal, setKvaInfoModal] = useState(null);       // { groups, units }
      const [maintTrendModal, setMaintTrendModal] = useState(null); // { months, costByMo, countByMo, costByMoType, chartTotal }

      const [hoursLog, setHoursLog] = __roData(() => __loadStore("ppcwd_hours", "hoursLog", INITIAL_HOURS_LOG));
      const [fuelLog, setFuelLog] = __roData(() => __loadStore("ppcwd_fuel", "fuelLog", {}));
      const [fuelForm, setFuelForm] = useState({ date: new Date().toISOString().split("T")[0], litres: "", hours: "", note: "" });
      const [spares, setSpares] = __roData(() => __loadStore("ppcwd_spares", "spares", []));
      const [spareForm, setSpareForm] = useState({ name: "", qty: "", min: "" });
      // Repair / hours records of RUP units are kept (see RUP registry) but left out of fleet-wide logs and analytics.
      const activeRepairHistory = useMemo(() => { const o = {}; Object.keys(repairHistory).forEach(k => { if (!rupRecords[k]) o[k] = repairHistory[k]; }); return o; }, [repairHistory, rupRecords]);
      const activeHoursLog = useMemo(() => { const o = {}; Object.keys(hoursLog).forEach(k => { if (!rupRecords[k]) o[k] = hoursLog[k]; }); return o; }, [hoursLog, rupRecords]);
      const [hoursForm, setHoursForm] = __roUi(null);
      const [bulkMode, setBulkMode] = __roUi(false);
      const [bulkReadings, setBulkReadings] = useState({});

      React.useEffect(() => {
        triggerSave(undefined, undefined, undefined, hoursLog);
      }, [hoursLog]);
      React.useEffect(() => { try { localStorage.setItem("ppcwd_fuel", JSON.stringify(fuelLog)); } catch {} }, [fuelLog]);
      React.useEffect(() => { try { localStorage.setItem("ppcwd_spares", JSON.stringify(spares)); } catch {} }, [spares]);

      const [manualPmLog, setManualPmLog] = __roData(() => __recoverManual(__loadStore("ppcwd_manual_pm", "manualPmLog", {})));
      const [manualPmForm, setManualPmForm] = __roUi(null);
      React.useEffect(() => {
        triggerSave(undefined, undefined, undefined, undefined, manualPmLog);
      }, [manualPmLog]);
      // Must stay AFTER every triggerSave effect: marks first-mount saves as "not a user edit"
      const __stateRef = React.useRef({});
      __stateRef.current = { gensets: allData, rup: rupRecords, repairHistory, pmSchedules, hoursLog, manualPmLog, inspectionReports, statusRemarks, techList: TECHNICIAN_LIST, fuelLog, spares };

      // Supabase hydration: when configured, the server row is the source of truth for every browser.
      // Runs once after all stores exist; failures fall back silently to baked-in/local data.
      React.useEffect(() => {
        if (!__sbConfigured()) return;
        let cancelled = false;
        __sbLoadState().then(function (payload) {
          if (cancelled || !payload) return;
          try {
            if (Array.isArray(payload.gensets)) setData(payload.gensets.map(u => (u && u.status === "Standby") ? { ...u, status: "Operational" } : u));
            if (payload.rup) setRupRecords(payload.rup);
            if (payload.repairHistory) setRepairHistory(payload.repairHistory);
            if (payload.pmSchedules) setPmSchedules(payload.pmSchedules);
            if (payload.hoursLog) setHoursLog(payload.hoursLog);
            if (payload.manualPmLog) setManualPmLog(payload.manualPmLog);
            if (payload.inspectionReports) setInspectionReports(payload.inspectionReports);
            if (payload.statusRemarks) setStatusRemarks(payload.statusRemarks);
            if (Array.isArray(payload.techList) && payload.techList.length) setTechnicianList(payload.techList);
            if (payload.fuelLog) setFuelLog(payload.fuelLog);
            if (Array.isArray(payload.spares)) setSpares(payload.spares);
          } catch (e) {}
        }).catch(function () {});
        return function () { cancelled = true; };
      }, []);
      React.useEffect(() => { window.__ppcwdReady = true; }, []);

      function getAvgDailyHours(gensetId) {
        const log = (hoursLog[gensetId] || []).slice().sort((a,b) => new Date(a.date)-new Date(b.date));
        if (log.length < 2) return null;
        const first = log[0], last = log[log.length-1];
        const days = (new Date(last.date) - new Date(first.date)) / 86400000;
        if (days <= 0) return null;
        return (last.hours - first.hours) / days;
      }

      function getEstimatedPmDate(gensetId, currentHours) {
        const pm = pmSchedules[gensetId];
        if (!pm || currentHours === null) return null;
        const dueAt = (pm.lastPMHours || 0) + (pm.intervalHours || 1000);
        const hoursRemaining = dueAt - currentHours;
        if (hoursRemaining <= 0) return { date: null, label: "OVERDUE", daysAway: null };
        const avgDaily = getAvgDailyHours(gensetId);
        if (!avgDaily || avgDaily <= 0) return null;
        const daysAway = Math.ceil(hoursRemaining / avgDaily);
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + daysAway);
        return {
          date: dueDate.toISOString().split("T")[0],
          label: dueDate.toLocaleDateString("en-PH", { year:"numeric", month:"short", day:"numeric" }),
          daysAway,
          avgDaily: avgDaily.toFixed(1),
        };
      }

      async function addHoursReading(gensetId, date, hours, note) {if(window.__PPCWD_VIEW_ONLY__)return;
        if (!gensetId || !date || !hours) return false;
        const hrs = parseFloat(hours);

        // ① Range guard
        if (isNaN(hrs) || hrs < 0) {
          showToast("Invalid hours value — must be a positive number.", "warn");
          return false;
        }
        if (hrs > 200000) {
          showToast("Hours value exceeds 200,000 — please check the reading.", "warn");
          return false;
        }

        // ② Decreasing-value guard: compare against highest recorded reading
        const existingLog = hoursLog[gensetId] || [];
        const maxRecorded = existingLog.reduce((max, e) => Math.max(max, e.hours), -Infinity);
        if (maxRecorded > -Infinity && hrs < maxRecorded) {
          const drop = (maxRecorded - hrs).toLocaleString();
          const ok = await showConfirm({
            title: "⚠ Decreasing Reading Detected",
            message: `Last recorded: ${maxRecorded.toLocaleString()} hrs → New: ${hrs.toLocaleString()} hrs (−${drop} hrs)`,
            detail: "This may indicate a meter replacement, data entry error, or engine swap. Save anyway?",
            confirmLabel: "Save Anyway",
            danger: true,
          });
          if (!ok) return false;
        }

        const entry = { date, hours: hrs, note: note || "Manual entry" };
        setHoursLog(prev => {
          const existing = (prev[gensetId] || []).filter(e => e.date !== date);
          return { ...prev, [gensetId]: [...existing, entry].sort((a, b) => new Date(a.date) - new Date(b.date)) };
        });
        setData(prev => prev.map(d => d.id === gensetId ? { ...d, runningHours: hrs } : d)); logAudit("HOURS READING", gensetId + " " + hrs + " hrs @ " + date);
        return true;
      }

      async function saveBulkReadings() {
        const date = bulkReadings._date || new Date().toISOString().split("T")[0];
        const entries = Object.entries(bulkReadings).filter(([id, hrs]) => id !== "_date" && hrs);
        let saved = 0;
        for (const [id, hrs] of entries) {
          if (await addHoursReading(id, date, hrs, "Bulk meter reading")) saved++;
        }
        setBulkReadings({});
        setBulkMode(false);
        if (saved > 0) showToast(`${saved} unit${saved !== 1 ? "s" : ""} updated`);
        if (saved < entries.length) showToast(`${entries.length - saved} reading(s) skipped`, "warn");
      }

      function printGensetList() {
        const today = new Date().toLocaleDateString("en-PH", { year:"numeric", month:"long", day:"numeric" });
        const html = `<!DOCTYPE html><html><head><title>Genset Master List</title>
        <style>${PRINT_CSS_SHARED}</style></head><body>
        <div class="hdr">
          <h1>PUERTO PRINCESA CITY WATER DISTRICT</h1>
          <h2>Engineering Services Department &mdash; Generator Set Master List</h2>
          <div style="font-size:9px">Generated: ${today} &nbsp;&bull;&nbsp; Total Units: ${data.length}</div>
        </div>
        <table><thead><tr>
          <th>#</th><th>Genset No.</th><th>Location</th><th>Engine Maker</th><th>Engine Model</th>
          <th>Engine Serial</th><th>Voltage</th><th>kVA</th><th>Alternator</th><th>Running Hrs</th><th>Status</th>
        </tr></thead><tbody>
        ${[...data].sort((a,b) => a.id.localeCompare(b.id)).map((d,i) => `<tr>
          <td>${i+1}</td><td><b>${d.id}</b></td>
          <td style="max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${d.location||"—"}</td>
          <td>${d.engineMaker||"—"}</td><td>${d.engineModel||"—"}</td><td>${d.engineSerial||"—"}</td>
          <td>${d.altVoltage?d.altVoltage+"V":""}</td><td>${d.altKva?d.altKva+" kVA":""}</td>
          <td>${d.altMaker||"—"}</td>
          <td style="font-weight:600">${d.runningHours!==null?d.runningHours.toLocaleString():"—"}</td>
          <td>${d.status||"—"}</td>
        </tr>`).join("")}
        </tbody></table>
        <div class="ft">PPCWD Genset Asset Management System &nbsp;|&nbsp; Printed: ${today}</div>
        </body></html>`;
        const w = window.open("","_blank");
        w.document.write((window.__roClean||function(h){return h;})(html));
        w.document.close();
        setTimeout(() => w.print(), 500);
      }

      // ─── EXPORT / IMPORT / PRINT ──────────────────────────────────────────

      async function exportAsHTML() {if(window.__PPCWD_VIEW_ONLY__)return;
        const payload = { exportDate: new Date().toISOString(), version: "1.0", gensets: allData, rup: rupRecords, repairHistory, pmSchedules, hoursLog, manualPmLog, inspectionReports, statusRemarks, techList: TECHNICIAN_LIST, readOnly };
        try {
          const appB64  = window.__PPCWD_APP_SRC_B64__;
          const libsB64 = window.__PPCWD_LIBS_B64__;
          if (!appB64 || !libsB64) throw new Error("App source not available");

          const SO = "\x3cscript";
          const SC = "\x3c/script\x3e";

          // Decode helper — b64 → utf-8 string
          function dec(b64) {
            const s = atob(b64), a = new Uint8Array(s.length);
            for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
            return new TextDecoder().decode(a);
          }

          // Decode app source
          let src = dec(appB64);

          // The compiled app is stored once in this page (not duplicated inside the embedded template):
          // put it back into the template copy that is being exported.
          const compEl = document.getElementById("__app_compiled__");
          const COMP_TOKEN = "\x3c!--PPCWD_COMPILED_APP--\x3e";
          if (compEl && src.indexOf(COMP_TOKEN) >= 0) src = src.split(COMP_TOKEN).join(compEl.outerHTML);
          // same for the phone-version template (kept once in this page)
          const phoneEl = document.getElementById("__phone_tpl__");
          const PHONE_TOKEN = "\x3c!--PPCWD_PHONE_TPL--\x3e";
          if (src.indexOf(PHONE_TOKEN) >= 0) src = src.split(PHONE_TOKEN).join(phoneEl ? phoneEl.outerHTML : "");

          // Libraries are carried once, as the b64 blobs re-embedded below and evaluated by the bootstrap
          // (same as this page). Just drop the CDN <script> tags so the file works fully offline.
          const cdnUrls  = [
            "https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js",
            "https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js",
            "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js",
          ];
          cdnUrls.forEach(u => { src = src.split(SO + ' src="' + u + '">' + SC).join(""); });

          // Inject data safely
          const safeJson = JSON.stringify(payload)
            .replace(/\u003c\/script\u003e/gi, "\\u003c/script\\u003e")
            .replace(/\u003cscript/gi, "\\u003cscript");
          const dataOpen = SO + ' id="ppcwd-embedded-data">';
          src = src.replace(dataOpen + "window.__PPCWD_DATA__ = null;" + SC,
                            () => dataOpen + "window.__PPCWD_DATA__ = " + safeJson + ";" + SC);

          // Re-embed b64 blobs + bootstrap so exported file can also export
          const bootstrap = "(function(){var L=window.__PPCWD_LIBS_B64__;function dec(b){var s=atob(b),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new TextDecoder().decode(a);}['react','reactdom','qrcode'].forEach(function(k){(0,eval)(dec(L[k]));});})();";
          const libsJson  = JSON.stringify(libsB64);
          const reEmbed   =
            SO + ' id="__libs_b64__">window.__PPCWD_LIBS_B64__=' + libsJson + ';'  + SC + "\n" +
            SO + ' id="__app_b64__">window.__PPCWD_APP_SRC_B64__="' + appB64 + '";' + SC + "\n" +
            SO + ' id="__bootstrap__">' + bootstrap + SC;
          src = src.replace("\x3c/head>", () => reEmbed + "\n\x3c/head>");

          const blob = new Blob([src], { type: "text/html" });
          const url  = URL.createObjectURL(blob);
          const a    = document.createElement("a");
          a.href     = url;
          a.download = "PPCWD-Genset-" + new Date().toISOString().split("T")[0] + ".html";
          a.click();
          URL.revokeObjectURL(url);
          markBackupDone();
          showToast("Portable HTML exported — data is baked in!");
        } catch(err) {
          showToast("Export failed: " + err.message, "warn");
        }
      }


      
function exportViewOnly(){
  if(window.__PPCWD_VIEW_ONLY__)return;
  const payload={exportDate:new Date().toISOString(),version:"1.0",gensets:allData,rup:rupRecords,repairHistory,pmSchedules,hoursLog,manualPmLog,inspectionReports,statusRemarks,techList:TECHNICIAN_LIST,readOnly:true};
  try{
    const appB64=window.__PPCWD_APP_SRC_B64__;const libsB64=window.__PPCWD_LIBS_B64__;
    if(!appB64||!libsB64)throw new Error("App source not available");
    const SO="\x3cscript";const SC="\x3c/script\x3e";
    function dec(b64){const s=atob(b64),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new TextDecoder().decode(a);}
    function need(ok,what){if(!ok)throw new Error("page template changed ("+what+")");}
    function cut(from,to,what){need(from>=0&&to>from,what);src=src.slice(0,from)+src.slice(to);}
    // Script placed in the head of the view-only file: locks the page and isolates its storage.
    const roShim=function(){
      window.__PPCWD_VIEW_ONLY__=true;
      var m={};
      var s={getItem:function(k){return Object.prototype.hasOwnProperty.call(m,k)?m[k]:null;},setItem:function(k,v){m[k]=String(v);},removeItem:function(k){delete m[k];},clear:function(){m={};},key:function(i){return Object.keys(m)[i]||null;}};
      Object.defineProperty(s,"length",{get:function(){return Object.keys(m).length;}});
      try{Object.defineProperty(window,"localStorage",{get:function(){return s;},configurable:true});}catch(e){}
      var st=document.createElement("style");
      st.textContent='[title="Click to back up now"],[title^="Save a backup of the app and data"],[title="Mark PM done now"]{display:none!important}';
      document.head.appendChild(st);
      window.addEventListener("load",function(){setTimeout(function(){window.__roLocked=true;},1500);});
      window.__roClean=function(h){
        try{
          h=String(h);
          h=h.replace(/\scontenteditable\s*=\s*(['"])true\1/gi,' contenteditable="false"');
          h=h.replace(/localStorage\.setItem\(KEY,\s*JSON\.stringify\(all\)\)/g,"0");
        }catch(e){}
        return h;
      };
    };
    let src=dec(appB64);
    // 1) drop the readable app source (contains the editing code)
    const jo=SO+' type="text/plain" id="__app_jsx_src__">';
    let a=src.indexOf(jo);need(a>=0,"app source");
    let b=src.indexOf(SC,a);cut(a,b+SC.length,"app source end");
    // Phase 0: PIN overlay/lock button removed from source; view-only HTML export disabled in interim build (see PHASE0-CHECKLIST.md).
    n0=src.length;src=src.replace(/<div id="autosave-indicator"[^>]*>[\s\S]*?<\/div>\s*/,"");need(src.length<n0,"autosave indicator");
    src=src.replace(/<p><span class="kbd-shortcut">Ctrl\+(?:E|J)<\/span>[^<]*<\/p>\s*/g,"");
    need(src.indexOf("READ-ONLY</span>")>=0,"badge");src=src.replace("READ-ONLY</span>","VIEW ONLY</span>");
    need(src.indexOf("PPCWD - Genset Database |")>=0,"title");src=src.replace("PPCWD - Genset Database |","PPCWD - Genset Database (View Only) |");
    ["document.body.classList.add('light');","document.body.classList.remove('light');"].forEach(function(t){need(src.indexOf(t)>=0,"theme script");src=src.replace(t,"if(document.body)"+t);});
    // 4) lock script first in <head>
    const meta='<meta charset="UTF-8" />';need(src.indexOf(meta)>=0,"head");
    src=src.replace(meta,()=>meta+"\n"+SO+">("+roShim.toString()+")();"+SC);
    // 5) data baked in, read-only
    const safeJson=JSON.stringify(payload).replace(/</g,"\\u003c");
    const dataOpen=SO+' id="ppcwd-embedded-data">';const dataOld=dataOpen+"window.__PPCWD_DATA__ = null;"+SC;
    need(src.indexOf(dataOld)>=0,"data slot");
    src=src.replace(dataOld,()=>dataOpen+"window.__PPCWD_DATA__ = "+safeJson+";"+SC);
    // 6) app code (the live compiled app), phone template removed
    const compEl=document.getElementById("__app_compiled__");
    const COMP_TOKEN="\x3c!--PPCWD_COMPILED_APP--\x3e";
    need(compEl&&src.indexOf(COMP_TOKEN)>=0,"compiled app");
    src=src.split(COMP_TOKEN).join(compEl.outerHTML);
    src=src.split("\x3c!--PPCWD_PHONE_TPL--\x3e").join("");
    const cdnUrls=["https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js","https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js","https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"];
    cdnUrls.forEach(u=>{src=src.split(SO+' src="'+u+'">'+SC).join("");});
    // 7) libraries (offline), no editable app template
    const bootstrap="(function(){var L=window.__PPCWD_LIBS_B64__;function dec(b){var s=atob(b),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new TextDecoder().decode(a);}['react','reactdom','qrcode'].forEach(function(k){(0,eval)(dec(L[k]));});})();";
    const reEmbed=SO+' id="__libs_b64__">window.__PPCWD_LIBS_B64__='+JSON.stringify(libsB64)+';'+SC+"\n"+SO+' id="__bootstrap__">'+bootstrap+SC;
    need(src.indexOf("\x3c/head>")>=0,"head end");
    src=src.replace("\x3c/head>",()=>reEmbed+"\n\x3c/head>");
    const blob=new Blob([src],{type:"text/html"});const url=URL.createObjectURL(blob);const an=document.createElement("a");an.href=url;an.download="PPCWD-Genset-ViewOnly-"+new Date().toISOString().split("T")[0]+".html";an.click();URL.revokeObjectURL(url);
    showToast("View-only file exported — locked, no password");
  }catch(err){showToast("View-only export failed: "+err.message,"warn");}
}
function exportAsJSON() {
        const payload = { exportDate: new Date().toISOString(), version: "1.0", gensets: allData, rup: rupRecords, repairHistory, pmSchedules, hoursLog, manualPmLog, inspectionReports, statusRemarks, techList: TECHNICIAN_LIST, readOnly };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = `ppcwd-genset-backup-${new Date().toISOString().split("T")[0]}.json`;
        a.click(); URL.revokeObjectURL(url);
        markBackupDone();
        showToast("JSON backup exported");
      }

      // Keep export ref pointing to latest closure (captures fresh data/repairHistory/etc.)
      React.useLayoutEffect(() => {
        exportAsJSONRef.current = exportAsJSON;
        exportAsHTMLRef.current = exportAsHTML;
      });

      // ── Import (hardened) ────────────────────────────────────────────────
      // Accepts the app's own JSON backup, plus common alternates: a bare array
      // of units, "units"/"genset"/"records" instead of "gensets", a { data: {...} }
      // wrapper, or units keyed by id. Everything is validated BEFORE any state
      // is touched, so a bad file can never leave the database half-imported
      // (or make the app crash on the next launch).
      function parseBackupText(text) {
        text = String(text || "").replace(/^\uFEFF/, "").trim();
        if (!text) throw new Error("The file is empty.");
        if (text[0] === "<") throw new Error("This is an HTML file, not a JSON backup. Use the .json file created by \u2b07 EXPORT JSON.");
        if (text.slice(0, 2) === "PK") throw new Error("This is a ZIP/Excel file, not JSON.");
        try {
          return { value: JSON.parse(text), repaired: false };
        } catch (err1) {
          // Most common hand-edit slip: a trailing comma before } or ]
          try { return { value: JSON.parse(text.replace(/,(\s*[}\]])/g, "$1")), repaired: true }; }
          catch (err2) { throw new Error("The file is not valid JSON (" + err1.message + "). If it was edited by hand, check for a missing quote, comma or bracket."); }
        }
      }

      function normalizeBackup(raw) {
        const isObj = v => v !== null && typeof v === "object" && !Array.isArray(v);
        const notes = [];
        let root = raw;
        // Unwrap { data: {...} } / { backup: {...} } style wrappers
        for (let i = 0; i < 3 && isObj(root) && !("gensets" in root); i++) {
          const inner = root.data ?? root.backup ?? root.payload ?? root.__PPCWD_DATA__;
          if (isObj(inner)) root = inner; else break;
        }

        // ── Unit list ──
        let list = Array.isArray(root) ? root
                 : isObj(root) ? (root.gensets ?? root.genset ?? root.units ?? root.records ?? root.data) : undefined;
        if (isObj(list)) list = Object.entries(list).map(([k, v]) => (isObj(v) ? { id: k, ...v } : v));
        if (!Array.isArray(list)) {
          const keys = isObj(root) ? Object.keys(root).slice(0, 8).join(", ") : typeof root;
          throw new Error('No genset list found. The file should contain a "gensets" list (it contains: ' + (keys || "nothing") + ").");
        }
        const seen = new Map();
        let skipped = 0, dupes = 0, hoursFixed = 0;
        list.forEach(u => {
          if (!isObj(u)) { skipped++; return; }
          const id = String(u.id ?? u.ID ?? u.unitId ?? u.unit_id ?? "").trim();
          if (!id) { skipped++; return; }
          const unit = { ...u, id };
          if (typeof unit.runningHours === "string") {           // "10,368.69" -> 10368.69
            const n = parseFloat(unit.runningHours.replace(/[^0-9.\-]/g, ""));
            unit.runningHours = Number.isFinite(n) ? n : null;
            hoursFixed++;
          }
          if (seen.has(id)) dupes++;
          seen.set(id, unit);
        });
        const gensets = Array.from(seen.values());
        if (!gensets.length) {
          throw new Error(list.length
            ? 'None of the ' + list.length + ' records has an "id" (for example "GS-002"), so they cannot be imported.'
            : "The backup contains no genset records.");
        }
        if (skipped)    notes.push(skipped + " record" + (skipped === 1 ? "" : "s") + " without an id skipped");
        if (dupes)      notes.push(dupes + " duplicate id" + (dupes === 1 ? "" : "s") + " merged (last one kept)");
        if (hoursFixed) notes.push("running hours converted from text for " + hoursFixed + " unit" + (hoursFixed === 1 ? "" : "s"));

        // ── Per-unit collections: keep only entries of the expected type ──
        const pickMap = (names, valueOk, label) => {
          for (const n of names) {
            const v = isObj(root) ? root[n] : undefined;
            if (v === undefined || v === null) continue;
            if (!isObj(v)) { notes.push(label + " ignored (unexpected format)"); return null; }
            const out = {}; let dropped = 0;
            Object.entries(v).forEach(([k, val]) => { if (valueOk(val)) out[k] = val; else dropped++; });
            if (dropped) notes.push(dropped + " malformed " + label + " entr" + (dropped === 1 ? "y" : "ies") + " skipped");
            return out;
          }
          return null;
        };
        const entryKey = e => (e.id != null && e.id !== "") ? "i" + e.id : [e.date, e.hours, e.service || e.description, e.jo || e.jobOrderNo].join("|");
        const pickManual = () => {
          const out = {}; let dropped = 0;
          const add = (rawId, arr) => {
            const id = String(rawId ?? "").trim();
            if (!id || !Array.isArray(arr)) { dropped++; return; }
            arr.forEach(e => {
              if (!isObj(e)) { dropped++; return; }
              const cur = out[id] || (out[id] = []);
              if (!cur.some(x => entryKey(x) === entryKey(e))) cur.push(e);
            });
          };
          let v;
          for (const n of ["manualPmLog", "manualPm", "manualPM", "manual_pm", "pmManual", "manualEntries", "manual"]) {
            if (isObj(root) && root[n] !== undefined && root[n] !== null) { v = root[n]; break; }
          }
          if (isObj(v)) Object.entries(v).forEach(([k, val]) => add(k, Array.isArray(val) ? val : (isObj(val) ? Object.values(val) : null)));
          else if (Array.isArray(v)) v.forEach(e => { if (isObj(e)) add(e.gensetId ?? e.unitId ?? e.genset ?? e.unit, [e]); else dropped++; });
          gensets.forEach(u => { const arr = u.manualPmLog ?? u.manualPm; if (Array.isArray(arr)) add(u.id, arr); });   // entries stored inside the unit record
          if (dropped) notes.push(dropped + " unreadable manual-PM entr" + (dropped === 1 ? "y" : "ies") + " skipped");
          return Object.keys(out).length ? out : null;
        };
        return {
          gensets,
          repairHistory:     pickMap(["repairHistory", "repairs"],         Array.isArray, "repair-history"),
          pmSchedules:       pickMap(["pmSchedules", "pm"],                isObj,         "PM-schedule"),
          hoursLog:          pickMap(["hoursLog", "hours"],                Array.isArray, "hours-log"),
          manualPmLog:       pickManual(),
          inspectionReports: pickMap(["inspectionReports", "inspections"], Array.isArray, "inspection"),
          statusRemarks: (isObj(root) && isObj(root.statusRemarks)) ? root.statusRemarks : null,
          rup: (isObj(root) && isObj(root.rup)) ? root.rup : null,
          techList: (isObj(root) && Array.isArray(root.techList)) ? root.techList.filter(x => typeof x === "string" && x.trim()) : null,
          notes,
        };
      }

      // ─── PHONE VERSION ────────────────────────────────────────────────────
      // Export for phone: bakes a slim copy of the data into the lightweight phone file (template is carried inside this page).
      function exportForPhone() {if(window.__PPCWD_VIEW_ONLY__)return;
        try {
          const tplEl = document.getElementById("__phone_tpl__");
          const mm = tplEl && /__PPCWD_PHONE_TPL_B64__="([^"]+)"/.exec(tplEl.textContent);
          if (!mm) { showToast("The phone template is missing from this file.", "warn"); return; }
          const tpl = new TextDecoder("utf-8").decode(Uint8Array.from(atob(mm[1]), c => c.charCodeAt(0)));
          const keep = ["id","location","engineMaker","engineModel","engineSerial","altVoltage","altKva","altMaker","runningHours","status"];
          const gensets = data.map(d => { const o = {}; keep.forEach(k => { if (d[k] !== undefined) o[k] = d[k]; }); o.status = d.status || "Operational"; return o; });
          const ids = new Set(gensets.map(g => g.id));
          const only = (obj, cap) => { const o = {}; Object.keys(obj || {}).forEach(k => { if (ids.has(k)) o[k] = cap && Array.isArray(obj[k]) ? obj[k].slice(-cap) : obj[k]; }); return o; };
          const payload = {
            exportDate: new Date().toISOString(), gensets,
            repairHistory: only(repairHistory), pmSchedules: only(pmSchedules),
            hoursLog: only(hoursLog, 60), manualPmLog: only(manualPmLog),
            techList: TECHNICIAN_LIST,
          };
          const safe = JSON.stringify(payload).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
          const html = tpl.replace("/*__PPCWD_PHONE_DATA__*/null", () => safe);
          const blob = new Blob([html], { type: "text/html" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "PPCWD-Phone-" + new Date().toISOString().slice(0, 10) + ".html";
          document.body.appendChild(a); a.click();
          setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
          showToast("Phone file saved (" + Math.round(blob.size / 1024) + " KB, " + gensets.length + " units) — copy it to your phone");
        } catch (err) {
          console.error("[PhoneExport]", err);
          showToast("Phone export failed: " + ((err && err.message) || err), "warn");
        }
      }

      // Import phone entries: MERGES PM / repair / hour entries logged on the phone. Nothing is overwritten; duplicates are skipped.
      function importPhoneEntries(file, done) {if(window.__PPCWD_VIEW_ONLY__)return;
        const fail = (message, detail) => showConfirm({ title: "Import Failed", message, detail: detail || "Nothing was changed.", confirmLabel: "OK", danger: true });
        if (!file) { if (done) done(); return; }
        const reader = new FileReader();
        reader.onerror = () => { fail("The file could not be read."); };
        reader.onloadend = () => { if (done) done(); };
        reader.onload = async e => {
          try {
            const v = JSON.parse(e.target.result);
            if (!v || v.format !== "ppcwd-phone-entries" || !Array.isArray(v.entries)) { fail("This is not a phone-entries file.", "Use the file created by “Send entries to desktop” in the phone app."); return; }
            const known = new Set(allData.map(d => d.id));
            const todo = []; let dup = 0, bad = 0;
            v.entries.forEach(en => {
              if (!en || !known.has(en.unitId) || ["pm", "repair", "hours"].indexOf(en.kind) < 0 || !en.date) { bad++; return; }
              if (en.kind === "repair" && (repairHistory[en.unitId] || []).some(r => r.id === en.id)) { dup++; return; }
              if (en.kind === "pm" && (manualPmLog[en.unitId] || []).some(r => r.id === en.id)) { dup++; return; }
              if (en.kind === "hours" && (hoursLog[en.unitId] || []).some(r => r.date === en.date && Number(r.hours) === Number(en.hours))) { dup++; return; }
              todo.push(en);
            });
            const nPm = todo.filter(x => x.kind === "pm").length, nRp = todo.filter(x => x.kind === "repair").length, nHr = todo.filter(x => x.kind === "hours").length;
            const note = (dup ? " " + dup + " already in the dashboard (skipped)." : "") + (bad ? " " + bad + " could not be matched (skipped)." : "");
            if (!todo.length) { await showConfirm({ title: "Phone entries", message: "Nothing new to import.", detail: (note || "The file is empty.").trim(), confirmLabel: "OK", danger: false }); return; }
            const ok = await showConfirm({ title: "Import phone entries", message: "Merge " + todo.length + " entr" + (todo.length === 1 ? "y" : "ies") + " from the phone?",
              detail: [nPm && nPm + " PM service" + (nPm === 1 ? "" : "s"), nRp && nRp + " repair" + (nRp === 1 ? "" : "s"), nHr && nHr + " hours reading" + (nHr === 1 ? "" : "s")].filter(Boolean).join(", ") + ". Nothing is overwritten." + note,
              confirmLabel: "Merge", danger: false });
            if (!ok) return;
            todo.sort((a, b) => String(a.createdAt || "") < String(b.createdAt || "") ? -1 : 1);
            const addRepairs = {}, addManual = {}, pmUps = [], reads = [];
            todo.forEach(en => {
              const id = en.unitId;
              if (en.kind === "hours") reads.push({ id, date: en.date, hours: parseFloat(en.hours), note: en.note || "Phone reading" });
              if (en.kind === "pm") {
                reads.push({ id, date: en.date, hours: parseFloat(en.hours), note: "PM " + (en.tier ? Number(en.tier).toLocaleString() + "hr " : "") + "completed — logged from phone" });
                pmUps.push(en);
                (addManual[id] = addManual[id] || []).push({ id: en.id, date: en.date, hours: en.hours, service: en.service, jo: en.jo || "", tech: en.tech || "", cost: en.cost || "", createdAt: en.createdAt || new Date().toISOString(), source: "phone" });
              }
              if (en.kind === "repair") (addRepairs[id] = addRepairs[id] || []).push({ id: en.id, date: en.date, type: en.type || "Corrective Repair", description: en.description || "", jobOrderNo: en.jo || "", technician: en.tech || "", cost: en.cost || "", status: en.status || "Completed", hoursAtService: en.hours == null ? "" : en.hours });
            });
            const mergeById = (prev, add) => { const n = { ...prev }; Object.keys(add).forEach(k => { const have = n[k] || []; n[k] = have.concat(add[k].filter(x => !have.some(y => y.id === x.id))); }); return n; };
            if (Object.keys(addRepairs).length) setRepairHistory(prev => mergeById(prev, addRepairs));
            if (Object.keys(addManual).length)  setManualPmLog(prev => mergeById(prev, addManual));
            if (pmUps.length) setPmSchedules(prev => {
              const n = { ...prev };
              pmUps.forEach(en => {
                const ex = n[en.unitId] || {}, hrsN = parseFloat(en.hours);
                const per = { ...(ex.lastPMHoursPerTier || {}) }, perD = { ...(ex.lastPMDatePerTier || {}) };
                if (en.tier) { per[en.tier] = hrsN; perD[en.tier] = en.date; }
                const newest = !ex.lastPMDate || en.date >= ex.lastPMDate;
                n[en.unitId] = { ...ex, lastPMHoursPerTier: per, lastPMDatePerTier: perD, ...(newest ? { lastPMHours: hrsN, lastPMDate: en.date } : {}) };
              });
              return n;
            });
            if (reads.length) {
              setHoursLog(prev => {
                const n = { ...prev };
                reads.forEach(r => { if (isNaN(r.hours)) return; const log = (n[r.id] || []).filter(x => x.date !== r.date); log.push({ date: r.date, hours: r.hours, note: r.note }); log.sort((a, b) => new Date(a.date) - new Date(b.date)); n[r.id] = log; });
                return n;
              });
              setData(prev => prev.map(d => { let h = d.runningHours; reads.forEach(r => { if (r.id === d.id && !isNaN(r.hours) && (h == null || r.hours >= h)) h = r.hours; }); return h !== d.runningHours ? { ...d, runningHours: h } : d; }));
            }
            showToast("Merged " + todo.length + " phone entr" + (todo.length === 1 ? "y" : "ies"));
          } catch (err) {
            console.error("[PhoneImport]", err);
            fail((err && err.message) || "Unexpected error while importing.");
          }
        };
        reader.readAsText(file);
      }

      function importData(file, done) {if(window.__PPCWD_VIEW_ONLY__)return;
        const fail = (message, detail) =>
          showConfirm({ title: "Import Failed", message, detail: detail || "Nothing was changed.", confirmLabel: "OK", danger: true });
        if (!file) { if (done) done(); return; }
        const reader = new FileReader();
        reader.onerror = () => {
          fail("The file could not be read.", "Nothing was changed. Try copying the file to a local folder (not a chat app or cloud-drive preview) and importing it again.");
        };
        reader.onloadend = () => { if (done) done(); };      // reset the <input> only AFTER reading
        reader.onload = async e => {
          try {
            const { value, repaired } = parseBackupText(e.target.result);
            const d = normalizeBackup(value);
            if (repaired) d.notes.unshift("trailing commas were removed to make the file valid");
            const dateLabel = (value && typeof value.exportDate === "string" && value.exportDate.slice(0, 10)) || "unknown date";
            const nRepairs = d.repairHistory ? Object.values(d.repairHistory).reduce((s, a) => s + a.length, 0) : 0;
            const nPm      = d.pmSchedules   ? Object.keys(d.pmSchedules).length : 0;
            const nHours   = d.hoursLog      ? Object.values(d.hoursLog).reduce((s, a) => s + a.length, 0) : 0;
            const nManual  = d.manualPmLog   ? Object.values(d.manualPmLog).reduce((s, a) => s + a.length, 0) : 0;
            const nInsp    = d.inspectionReports ? Object.values(d.inspectionReports).reduce((s, a) => s + a.length, 0) : 0;
            const extras = [
              nRepairs && nRepairs + " repair record" + (nRepairs === 1 ? "" : "s"),
              nPm      && nPm + " PM schedule" + (nPm === 1 ? "" : "s"),
              nHours   && nHours + " hours reading" + (nHours === 1 ? "" : "s"),
              nManual  && nManual + " manual PM entr" + (nManual === 1 ? "y" : "ies"),
              nInsp    && nInsp + " inspection report" + (nInsp === 1 ? "" : "s"),
            ].filter(Boolean);
            const detail = `This will overwrite the current genset list (${allData.length} units) with ${d.gensets.length} units from the backup file.`
              + (extras.length ? ` Also merging: ${extras.join(", ")}.` : "")
              + (d.notes.length ? ` Note: ${d.notes.join("; ")}.` : "");
            const ok = await showConfirm({ title: "Import Backup", message: `Import data from ${dateLabel}?`, detail, confirmLabel: "Import & Overwrite", danger: true });
            if (!ok) return;
            setData(d.gensets);
            if (d.repairHistory)     setRepairHistory(prev     => ({ ...prev, ...d.repairHistory }));
            if (d.pmSchedules)       setPmSchedules(prev       => ({ ...prev, ...d.pmSchedules }));
            if (d.hoursLog)          setHoursLog(prev          => ({ ...prev, ...d.hoursLog }));
            if (d.manualPmLog)       setManualPmLog(prev       => {
              const n = { ...prev };
              Object.entries(d.manualPmLog).forEach(([id, arr]) => {
                const have = n[id] || []; const seen = new Set(have.map(__pmKey));
                n[id] = have.concat(arr.filter(e => !seen.has(__pmKey(e))));
              });
              return n;
            });
            if (d.inspectionReports) setInspectionReports(prev => ({ ...prev, ...d.inspectionReports }));
            if (d.statusRemarks)     setStatusRemarks(prev     => ({ ...prev, ...d.statusRemarks }));
            if (d.techList && d.techList.length) setTechnicianList(d.techList);
            if (d.rup) setRupRecords(d.rup);
            showToast("Data imported successfully" + (nManual ? " — " + nManual + " manual PM entr" + (nManual === 1 ? "y" : "ies") + " restored" : ""));
          } catch (err) {
            console.error("[Import]", err);
            fail((err && err.message) || "Unexpected error while importing.");
          }
        };
        reader.readAsText(file);
      }

      function printPmReport() {
        const rows = [...pmSummary].sort((a,b) => (a.pmStatus?.hoursRemaining??99999)-(b.pmStatus?.hoursRemaining??99999));
        const today = new Date().toLocaleDateString("en-PH", { year:"numeric", month:"long", day:"numeric" });
        const html = `<!DOCTYPE html><html><head><title>PM Schedule Report</title>
        <style>${PRINT_CSS_SHARED}
          .ov{background:#fff0f0!important;color:#c00;font-weight:bold}
          .ds{background:#fff8e0!important;color:#a06000;font-weight:bold}
          .sig{margin-top:32px;display:flex;gap:60px}
          .sbox{text-align:center;border-top:1px solid #000;padding-top:4px;width:160px;font-size:10px}
        </style></head><body>
        <div class="hdr">
          <h1>PUERTO PRINCESA CITY WATER DISTRICT</h1>
          <h2>Engineering Services Department &mdash; Preventive Maintenance Schedule Report</h2>
          <div style="font-size:10px">Generated: ${today} &nbsp;&bull;&nbsp; Total Scheduled Units: ${rows.length} &nbsp;&bull;&nbsp; Overdue/Due Soon: ${rows.filter(d=>d.pmStatus?.urgent).length}</div>
        </div>
        <table><thead><tr>
          <th>#</th><th>Genset No.</th><th>Location</th><th>Current Hrs</th>
          <th>Last PM Hrs</th><th>Last PM Date</th><th>Interval</th>
          <th>Due At (Hrs)</th><th>Hrs Remaining</th><th>Est. Due Date</th><th>Daily Usage</th><th>Status</th>
        </tr></thead><tbody>
        ${rows.map((d,i) => {
          const ps = d.pmStatus;
          const est = getEstimatedPmDate(d.id, d.runningHours);
          const cls = ps?.label==="OVERDUE"?"ov":ps?.label==="DUE SOON"?"ds":"";
          return `<tr class="${cls}">
            <td>${i+1}</td><td><b>${d.id}</b></td>
            <td style="max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${d.location||"—"}</td>
            <td>${d.runningHours?.toLocaleString()||"—"}</td>
            <td>${(d.pm?.lastPMHours||0).toLocaleString()}</td>
            <td>${d.pm?.lastPMDate||"—"}</td>
            <td>${(d.pm?.intervalHours||0).toLocaleString()} hrs</td>
            <td>${ps?.dueAt?.toLocaleString()||"—"}</td>
            <td style="font-weight:600">${ps?(ps.label==="OVERDUE"?`<span style="color:#c00">-${Math.abs(ps.hoursRemaining).toFixed(0)}</span>`:ps.hoursRemaining.toFixed(0)):"—"}</td>
            <td>${est?.label||"—"}</td>
            <td>${est?.avgDaily?est.avgDaily+" hrs/day":"—"}</td>
            <td style="font-weight:700">${ps?.label||"—"}</td>
          </tr>`;
        }).join("")}
        </tbody></table>
        <div class="ft">PPCWD Genset Asset Management System &nbsp;|&nbsp; Printed: ${today} &nbsp;|&nbsp; <i>Estimated dates based on average daily usage from hours log entries.</i></div>
        <div class="sig">
          <div><div class="sbox">Prepared by / Date</div></div>
          <div><div class="sbox">Reviewed by / Date</div></div>
          <div><div class="sbox">Approved by / Date</div></div>
        </div>
        </body></html>`;
        const w = window.open("","_blank");
        w.document.write((window.__roClean||function(h){return h;})(html));
        w.document.close();
        setTimeout(() => w.print(), 500);
      }



      const openInspModal = (unit) => {if(window.__PPCWD_VIEW_ONLY__)return;
        const today = new Date().toLocaleDateString("en-PH", { year:"numeric", month:"long", day:"numeric" });
        setInspForm({
          date: today, location: unit.location || "", concern: "", scope: "",
          findings: "", remarks: "",
          preparedBy: "ALVIN C. REGINIO\nSr.WUDO",
          notedBy: "ENGR. NIMROD M. SAGUN\nOIC-Department Manager, ESD",
          verifiedBy: "ENGR. CESAR G. GAVILAN\nDivision Manager, PD",
        });
        setInspModal({ unit });
      };

      // ─── INSPECTION REPORT SAVE ──────────────────────────────────────────────
      const saveInspectionReport = () => {if(window.__PPCWD_VIEW_ONLY__)return;
        if (!inspModal) return;
        const uid = inspModal.unit.id;
        const record = {
          id:        "IR-" + Date.now(),
          gensetId:  uid,
          savedAt:   new Date().toISOString(),
          ...inspForm,
        };
        setInspectionReports(prev => ({
          ...prev,
          [uid]: [record, ...(prev[uid] || [])],
        }));
        showToast("Inspection report saved for " + uid);
      };

      const deleteInspectionReport = async (gensetId, reportId, reportDate) => {if(window.__PPCWD_VIEW_ONLY__||!requireAdmin("delete inspection reports"))return;
        const ok = await showConfirm({
          title:        "Delete Inspection Report",
          message:      `Delete inspection report dated ${reportDate || "unknown date"} for ${gensetId}?`,
          detail:       "This permanently removes the saved report and cannot be undone.",
          confirmLabel: "Delete Report",
          danger:       true,
        });
        if (!ok) return;
        setInspectionReports(prev => ({
          ...prev,
          [gensetId]: (prev[gensetId] || []).filter(r => r.id !== reportId),
        }));
      };

      const loadInspectionReport = (record) => {if(window.__PPCWD_VIEW_ONLY__)return;
        setInspForm({ ...record });
        setInspTab("new");
      };

      // ─── INSPECTION REPORT PRINT ──────────────────────────────────────────
      const printInspectionReport = () => {
        if (!inspModal) return;
        const u = inspModal.unit;
        const f = inspForm;
        const makeRows = (text, indent, bullet) =>
          (text || "").split("\n").filter(Boolean)
            .map(l => "<tr><td colspan='9' style='padding:2px 8px 2px " + indent + "px;font-size:11px;color:#111827;'>" + (bullet ? "• " : "") + l + "</td></tr>")
            .join("") || "<tr><td colspan='9' style='height:40px;'></td></tr>";
        const sigDiv = (lines) =>
          lines.split("\n").map((l,i) => "<div style='font-size:11px;" + (i===0?"font-weight:700;":"color:#374151;") + "'>" + l + "</div>").join("");
        const printDate = new Date().toLocaleDateString("en-PH");
        const html = [
          "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Inspection Report - " + u.id + "</title>",
          "<style>@page{size:A4 portrait;margin:15mm 18mm;}*{box-sizing:border-box;margin:0;padding:0;}",
          "body{font-family:Arial,sans-serif;font-size:11px;background:#fff;color:#111827;-webkit-print-color-adjust:exact;print-color-adjust:exact;}",
          "table{width:100%;border-collapse:collapse;}td{border:1px solid #94a3b8;padding:4px 8px;font-size:11px;vertical-align:top;}",
          ".nb td{border:none;}.sl{font-weight:700;font-size:11px;color:#111827;padding:6px 8px;background:#e2e8f0;border:1px solid #94a3b8;}",
          "h1{font-size:15px;font-weight:900;text-align:center;margin:0;letter-spacing:1px;}",
          "h2{font-size:12px;font-weight:400;text-align:center;margin:2px 0;}",
          ".rt{font-size:18px;font-weight:900;text-decoration:underline;text-align:center;margin:10px 0 6px;letter-spacing:2px;}",
          "@media print{body{background:#fff!important;}}</style></head><body>",
          "<table style='margin-bottom:8px;'><tr class='nb'><td style='border:none;text-align:center;padding:0;'>",
          "<h1>PUERTO PRINCESA CITY WATER DISTRICT</h1>",
          "<h2>Engineering Services Department - Production Division</h2>",
          "<div class='rt'>INSPECTION REPORT</div></td></tr></table>",
          "<table style='margin-bottom:6px;'><tr>",
          "<td style='width:70%;border:none;'>&nbsp;</td>",
          "<td style='width:15%;border:1px solid #94a3b8;font-weight:700;'>DATE:</td>",
          "<td style='width:15%;border:1px solid #94a3b8;'>" + f.date + "</td></tr></table>",
          "<table>",
          "<tr><td colspan='9' class='sl'>NAME / LOCATION OF EQUIPMENT</td></tr>",
          "<tr><td colspan='9' style='padding:6px 8px 6px 18px;font-size:11px;min-height:28px;'>Generator <strong>" + u.id + "</strong>" +
            (u.altKva ? " " + u.altKva + " kVA," : "") + (u.altPhase ? " " + u.altPhase + "-phase" : "") +
            (u.altVoltage ? " " + u.altVoltage + " volts" : "") + (f.location ? " @ " + f.location : "") + "</td></tr>",
          "<tr><td colspan='9' class='sl'>CONCERN / ACTIVITY / EQUIPMENT</td></tr>",
          "<tr><td colspan='9' style='padding:6px 8px 6px 18px;font-size:11px;min-height:38px;'>" + (f.concern||"").replace(/\n/g,"<br>") + "</td></tr>",
          "<tr><td colspan='9' class='sl'>DESCRIPTION OR SCOPE OF WORKS TO BE DONE</td></tr>",
          makeRows(f.scope, 32, false),
          "<tr><td colspan='9' class='sl'>REMARKS AND FINDINGS FOR ACTUAL INSPECTION CONDUCTED</td></tr>",
          makeRows(f.findings, 32, true),
          makeRows(f.remarks, 32, false),
          "<tr><td colspan='9' style='border:none;height:20px;'></td></tr>",
          "<tr>",
          "<td colspan='4' style='border:none;padding:4px 8px;'><div style='font-size:11px;margin-bottom:24px;'>Conducted &amp; Prepared by:</div>" + sigDiv(f.preparedBy||"") + "</td>",
          "<td style='border:none;width:10px;'></td>",
          "<td colspan='4' style='border:none;padding:4px 8px;'><div style='font-size:11px;margin-bottom:24px;'>Noted by:</div>" + sigDiv(f.notedBy||"") + "</td>",
          "</tr>",
          "<tr><td colspan='9' style='border:none;padding:14px 8px 4px;'><div style='font-size:11px;margin-bottom:24px;'>Verified Correct:</div>" + sigDiv(f.verifiedBy||"") + "</td></tr>",
          "</table>",
          "<div style='margin-top:20px;border-top:1px solid #cbd5e1;padding-top:6px;text-align:center;font-size:8px;color:#64748b;'>",
          "PPCWD Genset Asset Management System | " + u.id + " Inspection Report | Printed: " + printDate + " | PPCWD, ESD Production Division</div>",
          "</body></html>"
        ].join("");
        const win = window.open("","_blank","width=900,height=1100");
        if (!win) { alert("Pop-up blocked."); return; }
        win.document.open(); win.document.write((window.__roClean||function(h){return h;})(html)); win.document.close();
        setTimeout(() => win.print(), 600);
        setInspModal(null);
      };

      // ─── GENERATOR STATUS REPORT PRINT ────────────────────────────────────
      // ─── QR LABELS (all units) ─────────────────────────────────────────────
      // One printable label per generator: QR code (same text format as the per-unit QR button) + ID + location.
      const printQrLabels = () => {
        if (typeof QRCode === "undefined") { showToast("QR library is not available in this file.", "warn"); return; }
        const esc = (x) => String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
        const holder = document.createElement("div");
        holder.style.cssText = "position:fixed;left:-9999px;top:0;";
        document.body.appendChild(holder);
        const units = [...data].sort((a, b) => String(a.id).localeCompare(String(b.id), undefined, { numeric: true }));
        const items = units.map(u => {
          let img = "";
          // plain ASCII only (a QR with accented / special characters gets a hidden BOM character in front of the text)
          const ascii = (x) => String(x == null ? "" : x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\x20-\x7e]/g, "-").replace(/\s+/g, " ").trim();
          const eng = ascii([u.engineMaker, u.engineModel].filter(Boolean).join(" ")) || "-";
          const locA = ascii(u.location) || "-";
          // full spec text when it is short enough to scan easily; otherwise just ID + location (keeps the code coarse and easy to read)
          const full = __ppcwdQrText(u);
          const short = `PPCWD GENSET: ${u.id} | ${locA.slice(0, 60)}`;
          const attempts = full.length <= 110
            ? [[full, QRCode.CorrectLevel.M], [short, QRCode.CorrectLevel.M]]
            : [[short, QRCode.CorrectLevel.M], [short, QRCode.CorrectLevel.L]];
          for (let i = 0; i < attempts.length && !img; i++) {
            try {
              const el = document.createElement("div"); holder.appendChild(el);
              new QRCode(el, { text: attempts[i][0], width: 240, height: 240, correctLevel: attempts[i][1] });
              const cv = el.querySelector("canvas");
              if (!cv) continue;
              // add a white "quiet zone" around the code so phone cameras can read it reliably
              const pad = 32, c2 = document.createElement("canvas");
              c2.width = c2.height = cv.width + pad * 2;
              const cx = c2.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, c2.width, c2.height); cx.drawImage(cv, pad, pad);
              img = c2.toDataURL("image/png");
            } catch (err) { /* try next fallback */ }
          }
          return { u, img };
        });
        holder.remove();
        const nDec = units.filter(u => u.status === "Decommissioned").length;
        const locs = [...new Set(units.map(u => (u.location || "").trim() || "(No location)"))].sort((a, b) => a.localeCompare(b));
        const labels = items.map(({ u, img }) => {
          const loc = (u.location || "").trim() || "(No location)";
          const eng = [u.engineMaker, u.engineModel].filter(Boolean).join(" ");
          return "<div class='lb' data-loc='" + esc(loc) + "' data-dec='" + (u.status === "Decommissioned" ? "1" : "0") + "'>"
            + (img ? "<img src='" + img + "' alt=''>" : "<div class='noqr'>QR<br>error</div>")
            + "<div class='tx'><div class='id'>" + esc(u.id) + "</div><div class='loc'>" + esc(loc) + "</div>"
            + (eng ? "<div class='eng'>" + esc(eng) + (u.altKva ? " · " + esc(u.altKva) + " kVA" : "") + "</div>" : "")
            + "<div class='brand'>PPCWD · Engineering Services</div></div></div>";
        }).join("");
        const labelFn = function () {
          var sel = document.getElementById("fLoc"), chk = document.getElementById("fDec");
          function apply() {
            var loc = sel.value, dec = chk && chk.checked, n = 0;
            [].forEach.call(document.querySelectorAll(".lb"), function (el) {
              var show = (loc === "" || el.getAttribute("data-loc") === loc) && (dec || el.getAttribute("data-dec") !== "1");
              el.style.display = show ? "" : "none"; if (show) n++;
            });
            document.getElementById("cnt").textContent = n + " label" + (n === 1 ? "" : "s");
          }
          sel.onchange = apply; if (chk) chk.onchange = apply; apply();
        };
        const css = [
          "@page { size:A4 portrait; margin:8mm; }",
          "* { box-sizing:border-box; } body { margin:0; font-family:Arial,Helvetica,sans-serif; color:#111; background:#fff; }",
          "#tb { position:sticky; top:0; z-index:5; background:#1e3a5f; color:#fff; padding:8px 14px; display:flex; gap:10px; align-items:center; flex-wrap:wrap; font-size:12px; }",
          "#tb b { margin-right:auto; } #tb select { font-size:12px; padding:4px; max-width:210px; } #tb label { display:flex; gap:4px; align-items:center; }",
          "#tb button { border:0; border-radius:5px; padding:7px 14px; font-weight:700; font-size:12px; cursor:pointer; }",
          "#sheet { display:flex; flex-wrap:wrap; justify-content:center; padding:6mm 0; }",
          ".lb { width:62mm; height:35mm; border:1px dashed #9aa5b1; display:flex; align-items:center; gap:1mm; padding:2mm 2mm; break-inside:avoid; page-break-inside:avoid; overflow:hidden; }",
          ".lb img { width:30mm; height:30mm; flex:none; image-rendering:pixelated; } .noqr { width:30mm; flex:none; text-align:center; color:#b91c1c; font-weight:700; }",
          ".tx { min-width:0; flex:1; } .id { font-size:15pt; font-weight:900; letter-spacing:.3px; line-height:1.05; }",
          ".loc { font-size:7.5pt; font-weight:700; margin-top:1.2mm; line-height:1.2; text-transform:uppercase; }",
          ".eng { font-size:6.5pt; color:#444; margin-top:1mm; line-height:1.2; } .brand { font-size:5.5pt; color:#777; margin-top:1.6mm; letter-spacing:.3px; }",
          "@media print { #tb { display:none !important; } #sheet { padding:0; justify-content:flex-start; } .lb { border-color:#bbb; } }",
        ].join("\n");
        const html = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>QR Labels — PPCWD Generators</title><style>" + css + "</style></head><body>"
          + "<div id='tb'><b>QR Labels &mdash; scan with any phone camera</b>"
          + "<label>Location <select id='fLoc'><option value=''>All locations</option>" + locs.map(l => "<option value=\"" + esc(l) + "\">" + esc(l) + "</option>").join("") + "</select></label>"
          + (nDec ? "<label><input type='checkbox' id='fDec'> Include decommissioned (" + nDec + ")</label>" : "")
          + "<span id='cnt'></span><button style='background:#16a34a;color:#fff' onclick='window.print()'>PRINT</button><button style='background:#334155;color:#fff' onclick='window.close()'>Close</button></div>"
          + "<div id='sheet'>" + labels + "</div>"
          + "<script>(" + labelFn.toString() + ")();<\/script></body></html>";
        const w = window.open("", "_blank", "width=900,height=1100,scrollbars=yes");
        if (!w) { showToast("Allow pop-ups to print the QR labels.", "warn"); return; }
        w.document.open(); w.document.write((window.__roClean||function(h){return h;})(html)); w.document.close();
      };

      const printStatusReport = () => {
        // Hooks the report window calls to save / clear the Remarks column (skipped in read-only mode)
        window.__ppcwdSetStatusRemark = (id, text) => { if (readOnly) return; const v = String(text||"").replace(/\u00a0/g," ").trim(); setStatusRemarks(prev => { const n = { ...prev }; if (v) n[id] = v; else delete n[id]; return n; }); };
        window.__ppcwdClearStatusRemarks = () => { if (readOnly) return; setStatusRemarks({}); };
        const runDate = new Date().toLocaleDateString("en-PH", { year:"numeric", month:"long", day:"numeric" });
        const runTime = new Date().toLocaleTimeString("en-PH", { hour:"2-digit", minute:"2-digit" });

        const escS = (x) => String(x==null?"":x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
        const locKey = (u) => { const l = String(u.location||"").trim(); return (l && l !== "\u2014") ? l : "(No location)"; };
        const ORDER = { "Under Repair":0, "Standby":1, "Operational":2 };
        const sorted = [...data].filter(u => (u.status||"Operational") !== "Decommissioned").sort((a,b) => {
          const sa = ORDER[a.status||"Operational"] ?? 4;
          const sb = ORDER[b.status||"Operational"] ?? 4;
          return sa !== sb ? sa - sb : a.id.localeCompare(b.id);
        });

        const tick = "&#10003;";
        const dash = "&mdash;";

        const statusRows = sorted.map((u,i) => {
          const st      = u.status || "Operational";
          const isOp    = st === "Operational";
          const isRep   = st === "Under Repair";
          const isSby   = st === "Standby";

          const repairs = (repairHistory[u.id] || []).slice()
            .sort((a,b) => (b.date||"").localeCompare(a.date||""));

          const inspRec     = repairs.find(r => /inspect/i.test(r.type||"") || /inspect/i.test(r.description||""));
          const savedInsps  = (inspectionReports[u.id] || []);
          const hasInsp     = !!inspRec || savedInsps.length > 0;
          const inspDate    = savedInsps.length > 0 ? savedInsps[0].date
                            : inspRec ? inspRec.date : null;
          const joRec    = repairs.find(r => r.jobOrderNo);
          const joNo     = joRec ? joRec.jobOrderNo : null;
          const joDate   = joRec ? joRec.date : null;

          // ── Latest PM service performed (manual entries + hours-log PM readings + PM schedule + PM repair records)
          const escS = (x) => String(x==null?"":x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
          const pmC = [];
          const looksPM = (t) => /\bPM\b|preventive|periodic|routine|\boil\b|filter|lubric|coolant|\bbelt|\d[\d,]*\s*-?\s*(hr|hrs|hour|hours)\b/i.test(t||"");

          
          (manualPmLog[u.id] || []).forEach(en => { if (en && en.date) pmC.push({ date:en.date, hours:(parseFloat(en.hours)||null), svc:(en.service||en.description||"PM Service"), jo:(en.jo||en.jobOrderNo||""), pri:3 }); });
          (hoursLog[u.id] || []).forEach(en => {
            const h = parseFloat(en.hours)||0; if (h<=0 || !en.date) return;
            const hit = PM_TIERS.slice().reverse().find(t => { const r = h % t.hours; return r<=0.5 || (t.hours-r)<=0.5; });
            if (hit) pmC.push({ date:en.date, hours:h, svc:hit.name, jo:"", pri:2 });
            else if (en.note && looksPM(en.note)) pmC.push({ date:en.date, hours:h, svc:en.note, jo:"", pri:2 });
          });
          const pmS = pmSchedules[u.id];
          if (pmS) {
            const tdt = pmS.lastPMDatePerTier || {}, thr = pmS.lastPMHoursPerTier || {};
            PM_TIERS.forEach(t => { if (tdt[t.hours]) pmC.push({ date:tdt[t.hours], hours:(thr[t.hours]!=null ? parseFloat(thr[t.hours]) : null), svc:t.name, jo:"", pri:2 }); });
            if (pmS.lastPMDate) pmC.push({ date:pmS.lastPMDate, hours:(pmS.lastPMHours!=null ? parseFloat(pmS.lastPMHours) : null), svc:"PM Service", jo:"", pri:1 });
          }
          // A repair-history entry only counts as a PM service if its description actually reads like PM work
          // (entries saved under the default type "Preventive Maintenance" that are really repairs are ignored).
          repairs.forEach(r => { if (/preventive|\bPM\b/i.test(r.type||"") && r.date && looksPM(r.description)) pmC.push({ date:r.date, hours:(parseFloat(r.hoursAtService)||null), svc:r.description, jo:(r.jobOrderNo||""), pri:3 }); });
          pmC.sort((x,y) => {
            const dx = Date.parse(x.date)||0, dy = Date.parse(y.date)||0;
            return dy-dx || y.pri-x.pri || ((y.hours||0)-(x.hours||0));
          });
          const pmL = pmC[0] || null;
          // fill missing hours/JO from other records on the same date
          if (pmL) pmC.forEach(c => { if (c.date===pmL.date) { if (pmL.hours==null && c.hours!=null) pmL.hours=c.hours; if (!pmL.jo && c.jo) pmL.jo=c.jo; } });
          const pmDateCell = pmL
            ? "<span style='font-weight:700;color:#7c2d12;'>" + escS(pmL.date) + "</span>"
              + (pmL.hours!=null ? "<br><span style='font-size:8px;color:#374151;'>" + Number(pmL.hours).toLocaleString("en-PH",{maximumFractionDigits:2}) + " hrs</span>" : "")
            : "<span style='color:#b91c1c;font-size:8px;font-weight:700;'>NO PM<br>RECORD</span>";
          const pmSvcCell = pmL
            ? "<span style='font-size:8.5px;color:#111827;'>" + escS(pmL.svc.length>80 ? pmL.svc.slice(0,78).trim()+"…" : pmL.svc) + "</span>"
              + (pmL.jo ? "<br><span style='font-size:8px;font-weight:700;color:#1e40af;'>JO: " + escS(pmL.jo) + "</span>" : "")
            : dash;

          // Right border accent color by status — no background tint
          const rBorder = isRep   ? "border-right:5px solid #b91c1c;"
                        : isSby   ? "border-right:5px solid #b45309;"
                        :           "border-right:5px solid #15803d;";

          const rowBg = "background:#ffffff;";  // always clean white

          // Inspection cell
          const inspCell = hasInsp
            ? "<span style='color:#15803d;font-weight:900;font-size:13px;'>" + tick + "</span>"
              + "<span style='color:#15803d;font-size:8px;font-weight:700;'>&nbsp;YES</span>"
              + "<br><span style='font-size:8.5px;color:#333;font-style:italic;'>" + (inspDate||"") + "</span>"
            : "<span style='color:#b91c1c;font-weight:900;font-size:13px;'>&#10007;</span>"
              + "<span style='color:#b91c1c;font-size:8px;font-weight:700;'>&nbsp;NO</span>";

          return [
            "<tr data-id='" + escS(u.id) + "' data-st='" + escS(st) + "' data-loc='" + escS(locKey(u)) + "' style='" + rowBg + rBorder + "'>",
              "<td class='rn' style='text-align:center;font-size:9px;color:#64748b;padding:5px 3px;'>" + (i+1) + "</td>",
              "<td style='font-weight:900;font-size:11px;color:#1e3a5f;white-space:nowrap;padding:5px 6px;'>" + u.id + "</td>",
              "<td style='text-align:left;padding:5px 3px;font-size:8px;line-height:1.25;color:#111827;word-break:break-word;white-space:normal;'>" + escS(u.location||"") + "</td>",
              // STATUS ticks — deep color, bold
              "<td style='text-align:center;padding:5px 3px;font-size:14px;font-weight:900;color:" + (isRep   ? "#b91c1c" : "#d1d5db") + ";'>" + (isRep   ? tick : "") + "</td>",
              "<td style='text-align:center;padding:5px 3px;font-size:14px;font-weight:900;color:" + (isOp    ? "#15803d" : "#d1d5db") + ";'>" + (isOp    ? tick : "") + "</td>",
              "<td style='text-align:center;padding:5px 3px;font-size:14px;font-weight:900;color:" + (isSby   ? "#b45309" : "#d1d5db") + ";'>" + (isSby   ? tick : "") + "</td>",
              // Inspection
              "<td style='text-align:center;padding:5px 6px;line-height:1.5;'>" + inspCell + "</td>",
              // JO
              "<td style='text-align:center;padding:5px 6px;font-size:10px;font-weight:700;color:#1e40af;white-space:nowrap;'>" + (joNo||dash) + "</td>",
              "<td style='text-align:center;padding:5px 6px;font-size:10px;color:#374151;white-space:nowrap;'>" + (joDate||dash) + "</td>",
              // Latest PM service
              "<td style='text-align:center;padding:5px 5px;font-size:9.5px;line-height:1.4;white-space:nowrap;'>" + pmDateCell + "</td>",
              "<td style='text-align:left;padding:5px 3px;line-height:1.3;word-break:break-word;white-space:normal;'>" + pmSvcCell + "</td>",
              // Remarks — blank editable
              "<td class='rmk' data-id='" + escS(u.id) + "' contenteditable='true' style='padding:5px 6px;font-size:9px;color:#111827;white-space:pre-wrap;'>" + escS(statusRemarks[u.id]||"") + "</td>",
            "</tr>",
          ].join("");
        }).join("");

        const nOp    = sorted.filter(u => (u.status||"Operational")==="Operational").length;
        const nRep   = sorted.filter(u => u.status==="Under Repair").length;
        const nSby   = sorted.filter(u => u.status==="Standby").length;

        const html = [
          "<!DOCTYPE html><html><head><meta charset='utf-8'>",
          "<title>Generator Status Report - " + runDate + "</title>",
          "<style>",
          "@page { size:A4 portrait; margin:12mm 14mm; }",
          "* { box-sizing:border-box; margin:0; padding:0; }",
          "body { font-family:Arial,sans-serif; font-size:10px; background:#fff; color:#111827;",
          "  -webkit-print-color-adjust:exact; print-color-adjust:exact; }",

          // ── Header — white bg, centered, run date bottom-left, total bottom-right
          ".hdr { background:#fff; color:#000; padding:8px 0 10px; border-bottom:3px solid #1e3a5f; margin-bottom:8px; }",
          ".hdr-top { text-align:center; margin-bottom:6px; }",
          ".org { font-family:'Times New Roman',Times,serif; font-size:20px; font-weight:900; letter-spacing:0.5px; color:#1e3a5f; text-transform:uppercase; }",
          ".org-sub { font-size:11px; color:#1e3a5f; margin-top:3px; font-style:italic; }",
          ".rpt-title { font-size:15px; font-weight:900; letter-spacing:2px; text-transform:uppercase; color:#374151; margin-top:5px; text-decoration:underline; }",
          ".hdr-bottom { display:flex; justify-content:space-between; align-items:baseline; margin-top:5px; }",
          ".run-dt { font-size:9.5px; color:#374151; }",
          ".run-dt strong { color:#000; font-weight:900; }",
          ".ttl { font-size:9.5px; color:#374151; text-align:right; }",
          ".ttl strong { color:#000; font-weight:900; font-size:13px; }",

          // ── Summary strip — no background tints, just borders and black text
          ".summary { display:flex; border:1.5px solid #1e3a5f; border-radius:3px; margin-bottom:8px; overflow:hidden; }",
          ".sbox { flex:1; text-align:center; padding:5px 3px; border-right:1px solid #cbd5e1; background:#fff; }",
          ".sbox:last-child { border-right:none; }",
          ".sv { font-size:17px; font-weight:900; line-height:1; color:#000; }",
          ".sl { font-size:7.5px; letter-spacing:0.8px; color:#374151; margin-top:2px; text-transform:uppercase; font-weight:700; }",

          // ── Table
          "table { width:100%; border-collapse:collapse; table-layout:fixed; }",
          "th { white-space:normal !important; overflow-wrap:anywhere; }",
          "tbody td { padding-left:3px !important; padding-right:3px !important; overflow-wrap:anywhere; }",
          "thead tr:first-child { background:#1e3a5f; color:#fff; }",
          "th { padding:4px 5px; font-size:8px; letter-spacing:0.5px; text-align:center;",
          "  border:1px solid #1e3a5f; font-weight:700; white-space:nowrap; }",
          "th.lft { text-align:left; }",
          "tbody td { border:1px solid #cbd5e1; vertical-align:middle; }",

          // Column group sub-headers — distinct but muted, print clearly
          ".g-status { background:#1e3a5f; color:#fde68a; border-color:#1e3a5f; }",   // navy + gold
          ".g-insp   { background:#312e81; color:#c7d2fe; border-color:#312e81; }",   // indigo
          ".g-jo     { background:#164e63; color:#a5f3fc; border-color:#164e63; }",   // teal
          ".g-rem    { background:#14532d; color:#bbf7d0; border-color:#14532d; }",   // forest green
          ".g-pm     { background:#7c2d12; color:#fed7aa; border-color:#7c2d12; }",   // burnt orange

          // ── Sig / Footer
          ".sig-row { display:flex; margin-top:20px; }",
          ".sig-box { flex:1; border-top:1.5px solid #1e3a5f; padding-top:4px; margin-right:16px; }",
          ".sig-box:last-child { margin-right:0; }",
          ".footer { margin-top:8px; display:flex; justify-content:space-between; font-size:7.5px;",
          "  color:#64748b; border-top:1px solid #cbd5e1; padding-top:4px; }",
          "@media print {",
          "  thead { display:table-header-group; }",
          "  tr { page-break-inside:avoid; }",
          "  body { background:#fff !important; }",
          "}",
          "</style><style id='pgstyle'></style></head><body>",

          // ── Header — centered org + title, run date bottom-left, total bottom-right
          "<div class='hdr'>",
            "<div class='hdr-top'>",
              "<div class='org'>PUERTO PRINCESA CITY WATER DISTRICT</div>",
              "<div class='org-sub'>Engineering Services Department &mdash; Production Division</div>",
              "<div class='rpt-title'>Generator Status Report</div>",
            "</div>",
            "<div class='hdr-bottom'>",
              "<div class='run-dt'>Run Date: <strong>" + runDate + " &nbsp;&nbsp; " + runTime + "</strong><span id='locNote' style='margin-left:12px;font-weight:700;color:#1e3a5f;'></span></div>",
              "<div class='ttl'>Total Units: <strong id='ttl'>" + sorted.length + "</strong></div>",
            "</div>",
          "</div>",

          // ── Summary strip — white bg, colored numbers only
          "<div class='summary'>",
            "<div class='sbox'><div class='sv' id='sv-op' style='color:#15803d;'>" + nOp    + "</div><div class='sl'>Operational</div></div>",
            "<div class='sbox'><div class='sv' id='sv-rep' style='color:#b91c1c;'>" + nRep   + "</div><div class='sl'>Under Repair</div></div>",
            "<div class='sbox'><div class='sv' id='sv-sby' style='color:#b45309;'>" + nSby   + "</div><div class='sl'>Standby</div></div>",
          "</div>",

          // ── Table
          "<table><colgroup><col style='width:18px'><col style='width:52px'><col style='width:84px'><col style='width:28px'><col style='width:28px'><col style='width:28px'><col style='width:66px'><col style='width:66px'><col style='width:62px'><col style='width:62px'><col style='width:80px'><col></colgroup><thead>",
          "<tr>",
            "<th rowspan='2' style='width:20px;background:#1e3a5f;color:#fff;'>#</th>",
            "<th rowspan='2' class='lft' style='width:60px;background:#1e3a5f;color:#fff;'>Genset ID</th>",
            "<th rowspan='2' class='lft' style='background:#1e3a5f;color:#fff;'>Location</th>",
            "<th colspan='3' class='g-status'>STATUS</th>",
            "<th class='g-insp' style='font-size:7px;letter-spacing:0;padding:4px 1px;'>INSPECTION<br>REPORT</th>",
            "<th colspan='2' class='g-jo'>LATEST JOB ORDER</th>",
            "<th colspan='2' class='g-pm'>LATEST PM SERVICE</th>",
            "<th rowspan='2' class='g-rem'>REMARKS</th>",
          "</tr>",
          "<tr>",
            "<th class='g-status' style='height:78px;padding:3px 0;vertical-align:bottom;'><span class='vt'>Under Repair</span></th>",
            "<th class='g-status' style='height:78px;padding:3px 0;vertical-align:bottom;'><span class='vt'>Operational</span></th>",
            "<th class='g-status' style='height:78px;padding:3px 0;vertical-align:bottom;'><span class='vt'>Standby</span></th>",
            "<th class='g-insp' style='font-size:7.5px;'>&#10003;&nbsp;Yes / &#10007;&nbsp;No &amp; Date</th>",
            "<th class='g-jo' style='width:72px;font-size:7.5px;'>JO Number</th>",
            "<th class='g-jo' style='width:60px;font-size:7.5px;'>Date</th>",
            "<th class='g-pm' style='width:58px;font-size:7.5px;'>Date / Hrs</th>",
            "<th class='g-pm' style='font-size:7.5px;'>Service Performed</th>",
          "</tr>",
          "</thead>",
          "<tbody>" + statusRows + "</tbody>",
          "</table>",

          // ── Signature block
          "<div class='sig-row'>",
            "<div class='sig-box'>",
              "<div style='font-size:8px;font-weight:700;color:#1e3a5f;'>Prepared by:</div>",
              "<div style='height:22px;'></div>",
              "<div style='font-size:10px;font-weight:900;color:#000;'>ENGR. HILARIO BACALTOS</div>",
              "<div style='font-size:8.5px;color:#374151;font-style:italic;'>Sr. Engineer A</div>",
              "<div style='font-size:7.5px;color:#64748b;margin-top:3px;'>Signature / Date</div>",
            "</div>",
            "<div class='sig-box'>",
              "<div style='font-size:8px;font-weight:700;color:#1e3a5f;'>Noted by:</div>",
              "<div style='height:22px;'></div>",
              "<div style='font-size:10px;font-weight:900;color:#000;'>ALVIN REGINIO</div>",
              "<div style='font-size:8.5px;color:#374151;font-style:italic;'>Sr. WUDO</div>",
              "<div style='font-size:7.5px;color:#64748b;margin-top:3px;'>Signature / Date</div>",
            "</div>",
            "<div class='sig-box'>",
              "<div style='font-size:8px;font-weight:700;color:#1e3a5f;'>Approved by:</div>",
              "<div style='height:22px;'></div>",
              "<div style='font-size:10px;font-weight:900;color:#000;'>ENGR. CESAR GAVILAN</div>",
              "<div style='font-size:8.5px;color:#374151;font-style:italic;'>Production Division Manager</div>",
              "<div style='font-size:7.5px;color:#64748b;margin-top:3px;'>Signature / Date</div>",
            "</div>",
          "</div>",

          // ── Footer
          "<div class='footer'>",
            "<span>PPCWD Genset Asset Management System &mdash; Generator Status Report</span>",
            "<span>Printed: " + runDate + " " + runTime + " &nbsp;|&nbsp; <span id='ftCount'>" + sorted.length + "</span> units &nbsp;|&nbsp; ESD Production Division</span>",
          "</div>",
          "</body></html>",
        ].join("");

        // Location filter options (with unit counts)
        const locCounts = {};
        sorted.forEach(u => { const k = locKey(u); locCounts[k] = (locCounts[k]||0) + 1; });
        const locOpts = Object.keys(locCounts).sort((a,b) => a.localeCompare(b))
          .map(k => "<option value=\"" + escS(k) + "\">" + escS(k) + " (" + locCounts[k] + ")</option>").join("");
        const selStyle = "font-size:11px;padding:3px 4px;border-radius:4px;border:none;max-width:170px;";
        const lblStyle = "font-size:10px;color:#bfdbfe;margin-left:4px;";

        // Print toolbar — no auto-print
        const ptb = [
          "<div id='ptb' style='position:fixed;top:0;left:0;right:0;z-index:9999;background:#1e3a5f;color:#fff;",
          "padding:7px 16px;display:flex;align-items:center;justify-content:space-between;",
          "box-shadow:0 2px 10px rgba(0,0,0,0.4);font-family:Arial,sans-serif;'>",
            "<span style='font-size:11px;color:#bfdbfe;'>",
              "<strong style='color:#fde68a;'>Generator Status Report</strong>",
              "",
            "</span>",
            "<div style='display:flex;gap:6px;align-items:center;'>",
              "<span style='" + lblStyle + "'>Location</span><select id='fLoc' style='" + selStyle + "'><option value=''>All locations (" + sorted.length + ")</option>" + locOpts + "</select>",
              "<span style='" + lblStyle + "'>Sort</span><select id='fSort' style='" + selStyle + "'><option value='st'>Status</option><option value='loc'>Location</option><option value='id'>Genset ID</option></select>",
              "<span style='" + lblStyle + "'>Page</span><select id='fOri' style='" + selStyle + "'><option value='portrait'>Portrait</option><option value='landscape'>Landscape</option></select>",
              "<button onclick='window.print()' style='background:#15803d;color:#fff;border:none;border-radius:5px;",
              "padding:6px 18px;font-size:12px;font-weight:700;cursor:pointer;letter-spacing:0.5px;'>",
              "&#128438;&nbsp; PRINT</button>",
              "<button onclick='clearRemarks()' style='background:#b91c1c;color:#fff;border:none;border-radius:5px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;'>Clear Remarks</button>",
              "<button onclick=\"document.getElementById('ptb').style.display='none'\" ",
              "style='background:#334155;color:#fff;border:none;border-radius:5px;padding:6px 12px;font-size:12px;cursor:pointer;'>",
              "&#10005; Hide</button>",
            "</div>",
          "</div>",
          "<div style='height:42px;'></div>",
          "<style>",
          "@media print { #ptb { display:none!important; } }",
          "#ptb button, #ptb span { white-space:nowrap; }",
          "[contenteditable]:focus { outline:2px solid #1e3a5f; background:#fffbeb; }",
          "[contenteditable] { min-height:16px; }",
          "</style>",
        ].join("");

        const filterFn = function () {
          var tbody = document.querySelector("table tbody");
          var rows = Array.prototype.slice.call(tbody.querySelectorAll("tr"));
          var ORD = { "Under Repair": 0, "Standby": 1, "Operational": 2 };
          var selLoc = document.getElementById("fLoc"), selSort = document.getElementById("fSort"), selOri = document.getElementById("fOri");
          function setTxt(id, v) { var el = document.getElementById(id); if (el) el.textContent = v; }
          function apply() {
            var loc = selLoc.value, mode = selSort.value;
            rows.sort(function (a, b) {
              var c = 0;
              if (mode === "loc") { c = a.getAttribute("data-loc").localeCompare(b.getAttribute("data-loc")); }
              else if (mode === "st") {
                var sa = ORD[a.getAttribute("data-st")], sb = ORD[b.getAttribute("data-st")];
                c = (sa === undefined ? 9 : sa) - (sb === undefined ? 9 : sb);
              }
              return c || a.getAttribute("data-id").localeCompare(b.getAttribute("data-id"));
            });
            var n = 0, op = 0, rp = 0, sy = 0;
            rows.forEach(function (r) {
              tbody.appendChild(r);
              var show = loc === "" || r.getAttribute("data-loc") === loc;
              r.style.display = show ? "" : "none";
              if (!show) return;
              n++; r.querySelector("td.rn").textContent = n;
              var st = r.getAttribute("data-st");
              if (st === "Operational") op++; else if (st === "Under Repair") rp++; else if (st === "Standby") sy++;
            });
            setTxt("sv-op", op); setTxt("sv-rep", rp); setTxt("sv-sby", sy);
            setTxt("ttl", n); setTxt("ftCount", n);
            setTxt("locNote", loc ? "Location: " + loc : "");
            document.getElementById("pgstyle").textContent = "@page { size:A4 " + selOri.value + "; margin:12mm 14mm; }";
          }
          selLoc.onchange = selSort.onchange = selOri.onchange = apply;
        };
        const rmkScript = [
          "<script>",
          "(function(){",
          "var timers={};",
          "function save(td){ try{ window.opener.__ppcwdSetStatusRemark(td.getAttribute('data-id'), td.innerText); }catch(e){} }",
          "document.addEventListener('input',function(e){ var td=e.target.closest&&e.target.closest('td.rmk'); if(!td) return; var id=td.getAttribute('data-id'); clearTimeout(timers[id]); timers[id]=setTimeout(function(){save(td);},400); });",
          "document.addEventListener('focusout',function(e){ var td=e.target.closest&&e.target.closest('td.rmk'); if(td) save(td); });",
          "window.clearRemarks=function(){ if(!confirm('Clear ALL saved remarks for every generator?')) return; try{ window.opener.__ppcwdClearStatusRemarks(); }catch(e){} document.querySelectorAll('td.rmk').forEach(function(td){ td.innerHTML=''; }); };",
          "})();",
          "<\/script>",
          "<script>(" + filterFn.toString() + ")();<\/script>",
        ].join("");
        const finalHtml = html.replace("</body>", ptb + rmkScript + "</body>");
        const win = window.open("","_blank","width=900,height=1100");
        if (!win) { alert("Pop-up blocked — please allow pop-ups for this page."); return; }
        win.document.open();
        win.document.write((window.__roClean||function(h){return h;})(finalHtml));
        win.document.close();
      };

      // ─── GENERATOR HISTORY REPORT PRINT ─────────────────────────────────────
      const printGenHistory = (unit) => {
        const printDate = new Date().toLocaleDateString("en-PH", { year:"numeric", month:"long", day:"numeric" });
        const printTime = new Date().toLocaleTimeString("en-PH", { hour:"2-digit", minute:"2-digit" });

        // ── collect data ──────────────────────────────────────────────────────
        const repairs   = (repairHistory[unit.id] || []).slice()
          .sort((a,b) => (b.date||"").localeCompare(a.date||""));
        const pm        = pmSchedules[unit.id] || null;
        const hlog      = (hoursLog[unit.id] || []).slice()
          .sort((a,b) => new Date(b.date)-new Date(a.date));
        const insps     = (inspectionReports[unit.id] || []).slice()
          .sort((a,b) => (b.date||"").localeCompare(a.date||""));

        // ── PM tier history: derive completed services from lastPMHoursPerTier ──
        const tierDone = pm ? (pm.lastPMHoursPerTier || {}) : {};
        const tierDoneDate = pm ? (pm.lastPMDatePerTier || {}) : {};
        const pmRows = PM_TIERS.map(tier => {
          const doneAt = tierDone[tier.hours] ?? null;
          if (!doneAt) return null;
          const cycles = Math.floor(doneAt / tier.hours);
          const doneDate = tierDoneDate[tier.hours] || (pm ? pm.lastPMDate : null) || null;
          return { tier, doneAt, doneDate, cycles };
        }).filter(Boolean);

        // ── helpers ───────────────────────────────────────────────────────────
        const esc  = (s) => String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
        const dash = "&mdash;";
        const fmtHrs = (h) => h != null ? Number(h).toLocaleString("en-PH",{maximumFractionDigits:2}) + " hrs" : dash;
        const totalRepairCost = repairs.reduce((s,r) => s + (parseFloat(r.cost)||0), 0);

        // ── Complete PM history: STRICTLY from actual Running Hours Log entries ──
        // Only counts an entry that was actually rendered/logged AT an exact PM interval
        // multiple (e.g. someone logged a reading of exactly 250, 500, 750, 1000 hrs...).
        // No extrapolation or assumption between log entries — if a multiple was never
        // actually entered in the Running Hours Log, it will NOT appear here.
        const hlogAsc = hlog.slice().sort((a,b) => new Date(a.date) - new Date(b.date));
        const TOL = 0.5; // small float-rounding tolerance for "exact" matches

        const pmHistoryAll = [];
        hlogAsc.forEach(entry => {
          const h = parseFloat(entry.hours) || 0;
          if (h <= 0) return;
          PM_TIERS.forEach(tier => {
            const rem = h % tier.hours;
            const isExactMultiple = rem <= TOL || (tier.hours - rem) <= TOL;
            if (isExactMultiple) {
              pmHistoryAll.push({
                date: entry.date,
                hoursAtService: h,
                description: tier.name + (entry.note ? " &mdash; " + esc(entry.note) : " &mdash; actual entry in Running Hours Log"),
                tierLabel: tier.label,
                tierColor: tier.color,
              });
            }
          });
        });
        pmHistoryAll.sort((a,b) => b.hoursAtService - a.hoursAtService || (b.date||"").localeCompare(a.date||""));

        // ── section builder ───────────────────────────────────────────────────
        const sectionHdr = (icon, title, count) =>
          "<tr><td colspan='6' style='background:#1e3a5f;color:#fff;font-weight:700;font-size:9px;" +
          "letter-spacing:1.2px;padding:5px 10px;border:1px solid #1e3a5f;'>" +
          icon + "&nbsp;&nbsp;" + title.toUpperCase() +
          (count != null ? " <span style='background:#ffffff33;padding:1px 7px;border-radius:10px;font-size:8px;margin-left:6px;'>" + count + "</span>" : "") +
          "</td></tr>";

        const emptyRow = (msg) =>
          "<tr><td colspan='6' style='padding:8px 12px;font-size:10px;color:#94a3b8;font-style:italic;border:1px solid #e2e8f0;'>" + msg + "</td></tr>";

        // ── REPAIR rows ───────────────────────────────────────────────────────
        const repairRows = repairs.length === 0
          ? emptyRow("No repair records on file.")
          : repairs.map((r,i) => [
              "<tr style='background:" + (i%2===0?"#fff":"#f8fafc") + ";'>",
                "<td style='padding:4px 8px;font-size:9px;color:#64748b;border:1px solid #e2e8f0;white-space:nowrap;width:70px;'>" + esc(r.date||dash) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;font-weight:700;color:#1e40af;border:1px solid #e2e8f0;white-space:nowrap;width:80px;'>" + esc(r.jobOrderNo||dash) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;width:90px;'>" + esc(r.type||"") + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;'>" + esc(r.description||dash) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;white-space:nowrap;width:80px;'>" + esc(r.technician||dash) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;text-align:right;font-weight:700;color:" + (parseFloat(r.cost||0)>0?"#b91c1c":"#94a3b8") + ";border:1px solid #e2e8f0;white-space:nowrap;width:70px;'>" +
                  (parseFloat(r.cost||0)>0 ? "&#8369;" + parseFloat(r.cost).toLocaleString("en-PH",{minimumFractionDigits:2}) : dash) + "</td>",
              "</tr>",
            ].join("")).join("");

        // ── PM SERVICE rows ───────────────────────────────────────────────────
        const pmServiceRows = pmRows.length === 0
          ? emptyRow("No PM service records. Enable PM tracking on the PM tab to record services.")
          : pmRows.map((p,i) => [
              "<tr style='background:" + (i%2===0?"#fff":"#f8fafc") + ";'>",
                "<td colspan='2' style='padding:4px 8px;font-size:9px;font-weight:700;color:#1e3a5f;border:1px solid #e2e8f0;'>" + esc(p.tier.name) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;'>" +
                  "Completed at " + fmtHrs(p.doneAt) + (p.doneDate ? " <span style='color:#1e40af;font-weight:700;'>on " + esc(p.doneDate) + "</span>" : "") + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;'>" +
                  p.cycles + " cycle" + (p.cycles!==1?"s":"") + " completed</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;'>Next due at " +
                  fmtHrs((p.cycles+1)*p.tier.hours) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;font-weight:700;color:#374151;border:1px solid #e2e8f0;'>" +
                  p.tier.label + " interval</td>",
              "</tr>",
            ].join("")).join("");

        // ── COMPLETE PM HISTORY rows (auto-derived from Running Hours Log crossings) ──
        const pmHistoryLoggedRows = pmHistoryAll.length === 0
          ? emptyRow("No exact PM-interval readings (250/500/1,000/10,000 hrs) found in the Running Hours Log yet. A row appears here only when a logged reading actually lands on an interval mark — nothing is assumed. Fill in the blank rows below by hand if a service was done but not logged at an exact mark.")
          : pmHistoryAll.map((r,i) => [
              "<tr style='background:" + (i%2===0?"#fff":"#f8fafc") + ";'>",
                "<td style='padding:4px 8px;font-size:9px;color:#64748b;border:1px solid #e2e8f0;white-space:nowrap;width:70px;'>" + esc(r.date||dash) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;font-weight:700;color:#1e40af;border:1px solid #e2e8f0;white-space:nowrap;width:80px;'>" +
                  fmtHrs(r.hoursAtService) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;'>" +
                  "<span style='display:inline-block;background:" + r.tierColor + "22;color:" + r.tierColor + ";font-weight:700;font-size:8px;padding:1px 6px;border-radius:8px;margin-right:6px;'>" + esc(r.tierLabel) + "</span>" +
                  r.description + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;white-space:nowrap;width:80px;'>" + dash + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;white-space:nowrap;width:80px;'>" + dash + "</td>",
                "<td style='padding:4px 8px;font-size:9px;text-align:right;font-weight:700;color:#94a3b8;border:1px solid #e2e8f0;white-space:nowrap;width:70px;'>" + dash + "</td>",
              "</tr>",
            ].join("")).join("");

        // ── Manual-entry rows: persisted + 6 blank rows (auto-save) ──
        var savedManualForUnit = (manualPmLog[unit.id] || []).slice().sort(function(a,b){ var da=(a.date||""); var db=(b.date||""); var d=db.localeCompare(da); if(d!==0) return d; var ca=(a.createdAt||""); var cb=(b.createdAt||""); var c=cb.localeCompare(ca); if(c!==0) return c; var ha=parseFloat(a.hours)||0; var hb=parseFloat(b.hours)||0; return hb-ha || (b.id||0)-(a.id||0); });
        // Manual entries are now managed on main display card sheet - do not show blank editable rows in history report
        // Only show saved manual entries if any exist, without the editable placeholders
        var pmManualCellStyle = "padding:5px 8px;font-size:9px;color:#111827;border:1px solid #e2e8f0;background:#fffdf5;";
        var pmManualSavedRows = "";
        if(savedManualForUnit.length > 0){
          // Optional: show saved manual entries as read-only in history report, but without blank rows
          var pmManualHeaderRow = "<tr><td colspan='6' style='background:#fffbeb;color:#92400e;font-weight:700;font-size:8.5px;letter-spacing:0.5px;padding:4px 10px;border:1px solid #e2e8f0;font-style:italic;'>MANUAL PM ENTRIES (from main card)</td></tr>";
          var pmManualRowsContent = savedManualForUnit.map(function(en, idx){
            return [
              "<tr style='background:#fffbeb;'>",
                "<td style='"+pmManualCellStyle+"white-space:nowrap;width:70px;'>" + esc(en.date||"") + "</td>",
                "<td style='"+pmManualCellStyle+"white-space:nowrap;width:80px;'>" + esc(en.hours!=null?String(en.hours):"") + "</td>",
                "<td style='"+pmManualCellStyle+"'>" + esc(en.service||en.description||"") + "</td>",
                "<td style='"+pmManualCellStyle+"white-space:nowrap;width:80px;'>" + esc(en.jo||en.jobOrderNo||"") + "</td>",
                "<td style='"+pmManualCellStyle+"white-space:nowrap;width:80px;'>" + esc(en.tech||en.technician||"") + "</td>",
                "<td style='"+pmManualCellStyle+"text-align:right;white-space:nowrap;width:70px;'>" + esc(en.cost!=null?String(en.cost):"") + "</td>",
              "</tr>"
            ].join("");
          }).join("");
          pmManualSavedRows = pmManualHeaderRow + pmManualRowsContent;
        }
        // No blank editable rows - removed as per request (manual entry made on main display card)
        var pmManualNoticeRow = "";
        var pmManualBlankRows = "";
        var pmHistoryRows = pmManualSavedRows + pmHistoryLoggedRows;

        // ── HOURS LOG rows ────────────────────────────────────────────────────
        const hlogRows = hlog.length === 0
          ? emptyRow("No running hours log entries.")
          : hlog.slice(0,20).map((e,i) => [
              "<tr style='background:" + (i%2===0?"#fff":"#f8fafc") + ";'>",
                "<td style='padding:4px 8px;font-size:9px;color:#64748b;border:1px solid #e2e8f0;white-space:nowrap;width:80px;'>" + esc(e.date||dash) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;font-weight:700;color:#1e3a5f;border:1px solid #e2e8f0;width:80px;'>" + fmtHrs(e.hours) + "</td>",
                "<td colspan='4' style='padding:4px 8px;font-size:9px;color:#64748b;border:1px solid #e2e8f0;font-style:italic;'>" + esc(e.note||"Manual update") + "</td>",
              "</tr>",
            ].join("")).join("") +
            (hlog.length > 20 ? emptyRow("… " + (hlog.length-20) + " older entries not shown.") : "");

        // ── INSPECTION rows ───────────────────────────────────────────────────
        const inspRows = insps.length === 0
          ? emptyRow("No saved inspection reports.")
          : insps.map((r,i) => [
              "<tr style='background:" + (i%2===0?"#fff":"#f8fafc") + ";'>",
                "<td style='padding:4px 8px;font-size:9px;color:#64748b;border:1px solid #e2e8f0;white-space:nowrap;width:80px;'>" + esc(r.date||dash) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;'>" + esc(r.concern||dash) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;'>" + esc((r.findings||"").split("\n")[0]||dash) + "</td>",
                "<td colspan='2' style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;'>" + esc((r.remarks||"").split("\n")[0]||dash) + "</td>",
                "<td style='padding:4px 8px;font-size:9px;color:#374151;border:1px solid #e2e8f0;'>" + esc((r.preparedBy||"").split("\n")[0]||dash) + "</td>",
              "</tr>",
            ].join("")).join("");

        // ── HTML assembly ─────────────────────────────────────────────────────
        const html = [
          "<!DOCTYPE html><html><head><meta charset='utf-8'>",
          "<title>Generator History — " + unit.id + "</title>",
          "<style>",
          "@page { size:A4 portrait; margin:12mm 14mm; }",
          "* { box-sizing:border-box; margin:0; padding:0; }",
          "body { font-family:Arial,sans-serif; font-size:10px; background:#fff; color:#111827; -webkit-print-color-adjust:exact; print-color-adjust:exact; }",
          "table { width:100%; border-collapse:collapse; margin-bottom:12px; }",
          "th { background:#1e3a5f; color:#fff; padding:4px 8px; font-size:8.5px; text-align:left; border:1px solid #1e3a5f; letter-spacing:0.5px; }",
          "th.r { text-align:right; }",
          ".spec-table td { padding:3px 8px; font-size:9.5px; border:1px solid #e2e8f0; vertical-align:top; }",
          ".spec-table td:nth-child(odd) { font-weight:700; color:#1e3a5f; width:90px; background:#f8fafc; }",
          ".spec-table td:nth-child(even) { color:#111827; }",
          ".page-hdr { background:#1e3a5f; color:#fff; padding:9px 14px; border-radius:3px 3px 0 0; margin-bottom:0; }",
          ".org { font-family:'Times New Roman',Times,serif; font-size:15px; font-weight:900; text-align:center; }",
          ".org-sub { font-size:8.5px; color:#bfdbfe; text-align:center; margin-top:1px; }",
          ".rpt-title { font-size:13px; font-weight:900; text-align:center; text-transform:uppercase; letter-spacing:2px; margin-top:5px; }",
          ".unit-banner { background:#0f2040; border:1px solid #1e3a5f; border-top:none; padding:6px 14px 8px; margin-bottom:10px; border-radius:0 0 3px 3px; display:flex; justify-content:space-between; align-items:flex-start; }",
          ".unit-id { font-size:20px; font-weight:900; color:#fde68a; letter-spacing:1px; }",
          ".unit-meta { font-size:9px; color:#93c5fd; margin-top:2px; }",
          ".unit-stats { text-align:right; }",
          ".unit-hrs { font-size:18px; font-weight:900; color:#34d399; }",
          ".unit-hrs-lbl { font-size:8px; color:#64748b; }",
          ".section-gap { height:6px; }",
          ".summary-strip { display:flex; gap:8px; margin-bottom:10px; }",
          ".sum-card { flex:1; border:1px solid #e2e8f0; border-top:3px solid; border-radius:4px; padding:6px 8px; text-align:center; }",
          ".sum-val { font-size:16px; font-weight:900; }",
          ".sum-lbl { font-size:7.5px; color:#374151; letter-spacing:0.8px; text-transform:uppercase; margin-top:1px; }",
          ".footer { margin-top:10px; border-top:1px solid #cbd5e1; padding-top:5px; display:flex; justify-content:space-between; font-size:7.5px; color:#64748b; }",
          "[contenteditable]:empty:before { content: attr(data-placeholder); color:#94a3b8; font-style:italic; }",
          "[contenteditable]:focus { outline:2px solid #1e3a5f; background:#fffbeb; }",
          "[contenteditable] { min-height:14px; }",
          "@media print { thead { display:table-header-group; } tr { page-break-inside:avoid; } [contenteditable]:empty:before { content: ''; } }",
          "</style></head><body>",

          // ── Page header ──
          "<div class='page-hdr'>",
            "<div class='org'>PUERTO PRINCESA CITY WATER DISTRICT</div>",
            "<div class='org-sub'>Engineering Services Department &mdash; Production Division</div>",
            "<div class='rpt-title'>Generator Unit History Report</div>",
          "</div>",

          // ── Unit banner ──
          "<div class='unit-banner'>",
            "<div>",
              "<div class='unit-id'>" + esc(unit.id) + "</div>",
              "<div class='unit-meta'>",
                esc(unit.engineMaker||"") + " &nbsp;|&nbsp; " + esc(unit.engineModel||"") + " &nbsp;|&nbsp; S/N: " + esc(unit.engineSerial||dash) +
                " &nbsp;|&nbsp; " + esc(unit.altKva||"") + " kVA &nbsp;|&nbsp; " + esc(unit.altVoltage||"") + "V &nbsp;|&nbsp; Alt: " + esc(unit.altMaker||dash),
              "</div>",
              "<div style='font-size:9px;color:#bfdbfe;margin-top:2px;'>&#128205; " + esc(unit.location||"No location set") + "</div>",
            "</div>",
            "<div class='unit-stats'>",
              "<div class='unit-hrs'>" + (unit.runningHours != null ? Number(unit.runningHours).toLocaleString("en-PH",{maximumFractionDigits:2}) : dash) + "</div>",
              "<div class='unit-hrs-lbl'>RUNNING HOURS</div>",
              "<div style='font-size:8.5px;color:#93c5fd;margin-top:3px;'>Status: <strong style='color:#fde68a;'>" + esc(unit.status||"Operational") + "</strong></div>",
              "<div style='font-size:8px;color:#64748b;margin-top:2px;'>Printed: " + printDate + " " + printTime + "</div>",
            "</div>",
          "</div>",

          // ── Summary strip ──
          "<div class='summary-strip'>",
            "<div class='sum-card' style='border-top-color:#b91c1c;'>",
              "<div class='sum-val' style='color:#b91c1c;'>" + repairs.length + "</div>",
              "<div class='sum-lbl'>Repair Records</div>",
            "</div>",
            "<div class='sum-card' style='border-top-color:#1e40af;'>",
              "<div class='sum-val' style='color:#1e40af;'>" + pmHistoryAll.length + "</div>",
              "<div class='sum-lbl'>PM Services Performed</div>",
            "</div>",
            "<div class='sum-card' style='border-top-color:#6b21a8;'>",
              "<div class='sum-val' style='color:#6b21a8;'>" + insps.length + "</div>",
              "<div class='sum-lbl'>Inspection Reports</div>",
            "</div>",
            "<div class='sum-card' style='border-top-color:#15803d;'>",
              "<div class='sum-val' style='color:#15803d;'>" + hlog.length + "</div>",
              "<div class='sum-lbl'>Hours Log Entries</div>",
            "</div>",
            "<div class='sum-card' style='border-top-color:#b45309;'>",
              "<div class='sum-val' style='color:#b45309;'>&#8369;" +
                (totalRepairCost>=1000 ? (totalRepairCost/1000).toFixed(1)+"K" : totalRepairCost.toLocaleString("en-PH",{minimumFractionDigits:0})) +
              "</div>",
              "<div class='sum-lbl'>Total Repair Cost</div>",
            "</div>",
          "</div>",

          // ── SECTION 1: Repair & Maintenance History ──
          "<table>",
            "<thead>",
              sectionHdr("&#128295;", "Repair & Maintenance History", repairs.length),
              "<tr>",
                "<th style='width:70px;'>Date</th>",
                "<th style='width:80px;'>Job Order</th>",
                "<th style='width:90px;'>Type</th>",
                "<th>Description</th>",
                "<th style='width:80px;'>Technician</th>",
                "<th class='r' style='width:70px;'>Cost</th>",
              "</tr>",
            "</thead>",
            "<tbody>" + repairRows + "</tbody>",
          "</table>",

          // ── SECTION 2: PM Schedule Status (current tier snapshot) ──
          "<table>",
            "<thead>",
              sectionHdr("&#9881;", "PM Schedule Status — Current Tier Snapshot", pmRows.length),
              "<tr>",
                "<th colspan='2'>PM Tier / Service Level</th>",
                "<th>Last Completed At</th>",
                "<th>Cycles Done</th>",
                "<th>Next Due At</th>",
                "<th>Interval</th>",
              "</tr>",
            "</thead>",
            "<tbody>" + pmServiceRows + "</tbody>",
          "</table>",

          // ── SECTION 2b: Complete PM Service History — auto-derived from Running Hours Log ──
          "<table>",
            "<thead>",
              sectionHdr("&#128220;", "Complete PM Service History — Running Hours Log + Manual PM Entries", pmHistoryAll.length + savedManualForUnit.length),
              "<tr>",
                "<th style='width:70px;'>Date Reached</th>",
                "<th style='width:80px;'>Hours at Service</th>",
                "<th>PM Tier / Service Performed</th>",
                "<th style='width:80px;'>Job Order</th>",
                "<th style='width:80px;'>Technician</th>",
                "<th class='r' style='width:70px;'>Cost</th>",
              "</tr>",
            "</thead>",
            "<tbody>" + pmHistoryRows + "</tbody>",
          "</table>",

          // ── SECTION 3: Inspection Reports ──
          "<table>",
            "<thead>",
              sectionHdr("&#128203;", "Inspection Reports", insps.length),
              "<tr>",
                "<th style='width:80px;'>Date</th>",
                "<th>Concern / Activity</th>",
                "<th>Key Findings</th>",
                "<th colspan='2'>Remarks / Recommendation</th>",
                "<th>Prepared By</th>",
              "</tr>",
            "</thead>",
            "<tbody>" + inspRows + "</tbody>",
          "</table>",

          // ── SECTION 4: Running Hours Log ──
          "<table>",
            "<thead>",
              sectionHdr("&#9201;", "Running Hours Log (latest 20 entries)", hlog.length),
              "<tr>",
                "<th style='width:80px;'>Date</th>",
                "<th style='width:80px;'>Hours Reading</th>",
                "<th colspan='4'>Note / Source</th>",
              "</tr>",
            "</thead>",
            "<tbody>" + hlogRows + "</tbody>",
          "</table>",

          // Phase 2: Fuel Log section
          "<table>",
            "<thead>",
              sectionHdr("&#9201;", "Fuel Log", (fuelLog[unit.id] || []).length),
              "<tr><th style='width:80px;'>Date</th><th style='width:90px;'>Litres Added</th><th style='width:90px;'>Meter Hrs</th><th style='width:70px;'>L/hr</th><th>Note / By</th></tr>",
            "</thead>",
            "<tbody>" + ((fuelLog[unit.id] || []).slice().sort((a, b) => new Date(a.date) - new Date(b.date)).map((e, i, arr) => { const p = arr[i - 1]; const dh = (e.hours != null && p && p.hours != null) ? e.hours - p.hours : null; const lph = (dh && dh > 0) ? (e.litres / dh).toFixed(2) : "-"; return "<tr><td>" + esc(e.date) + "</td><td>" + esc(e.litres) + "</td><td>" + (e.hours != null ? Number(e.hours).toLocaleString() : "-") + "</td><td>" + lph + "</td><td>" + esc([e.note, e.by].filter(Boolean).join(" - ")) + "</td></tr>"; }).join("") || "<tr><td colspan='5'>No fuel entries recorded.</td></tr>") + "</tbody>",
          "</table>",

          // Phase 2: Transfer history section
          "<table>",
            "<thead>",
              sectionHdr("&#9201;", "Transfer History", (unit.locationHistory || []).length),
              "<tr><th style='width:80px;'>Date</th><th>From</th><th>To</th><th>Reason / By</th></tr>",
            "</thead>",
            "<tbody>" + ((unit.locationHistory || []).map(t => "<tr><td>" + esc(t.date) + "</td><td>" + esc(t.from) + "</td><td>" + esc(t.to) + "</td><td>" + esc([t.reason, t.by].filter(Boolean).join(" - ")) + "</td></tr>").join("") || "<tr><td colspan='4'>No transfers recorded.</td></tr>") + "</tbody>",
          "</table>",

          // ── Footer ──
          "<div class='footer'>",
            "<span>PPCWD Genset Asset Management System &mdash; Generator Unit History Report &mdash; " + esc(unit.id) + "</span>",
            "<span>Printed: " + printDate + " " + printTime + " &nbsp;|&nbsp; ESD Production Division</span>",
          "</div>",
          "</body></html>",
        ].join("");

        // print toolbar
        const ptb = [
          "<div id='ptb' style='position:fixed;top:0;left:0;right:0;z-index:9999;background:#1e3a5f;color:#fff;",
          "padding:7px 16px;display:flex;align-items:center;justify-content:space-between;",
          "font-family:Arial,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.4);'>",
            "<span style='font-size:11px;'>",
              "<strong style='color:#fde68a;'>Generator History Report</strong>",
              " &nbsp;&mdash;&nbsp; <span style='color:#93c5fd;'>" + unit.id + "</span>",
              " &nbsp;&mdash;&nbsp; <span style='color:#fbbf24;font-size:10px;'>&#9998; PM history from Running Hours Log + saved manual entries from main card</span>",
            "</span>",
            "<div style='display:flex;gap:8px;'>",
              "<button onclick='window.print()' style='background:#15803d;color:#fff;border:none;border-radius:5px;padding:6px 18px;font-size:12px;font-weight:700;cursor:pointer;'>&#128438;&nbsp; PRINT</button>",
              "<button onclick=\"document.getElementById('ptb').style.display='none'\" style='background:#334155;color:#fff;border:none;border-radius:5px;padding:6px 12px;font-size:12px;cursor:pointer;'>&#10005;</button>",
            "</div>",
          "</div>",
          "<div style='height:42px;'></div>",
          "<style>@media print{#ptb{display:none!important;}}</style>",
        ].join("");

        var autoSaveScript = [
          "<script>",
          "(function(){",
          "  var KEY=\"ppcwd_manual_pm\";",
          "  var GENSET_ID=\"" + unit.id.replace(/\"/g,'') + "\";",
          "  function getAll(){ try { return JSON.parse(localStorage.getItem(KEY)||\"{}\" ); } catch(e){ return {}; } }",
          "  function collect(){",
          "    var rows=document.querySelectorAll(\"tr.manual-saved-row, tr.manual-blank-row\");",
          "    var entries=[];",
          "    rows.forEach(function(tr){",
          "      function get(col){ var el=tr.querySelector(\"[data-col='\"+col+\"']\"); return el ? el.textContent.trim() : \"\"; }",
          "      var date=get(\"date\"), hours=get(\"hours\"), service=get(\"service\"), jo=get(\"jo\"), tech=get(\"tech\"), cost=get(\"cost\");",
          "      if(!date && !hours && !service && !jo && !tech && !cost) return;",
          "      entries.push({ date: date, hours: hours, service: service, jo: jo, tech: tech, cost: cost, updatedAt: new Date().toISOString() });",
          "    });",
          "    return entries;",
          "  }",
          "  function save(){",
          "    var all=getAll(); all[GENSET_ID]=collect();",
          "    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch(e){}",
          "    var ind=document.getElementById(\"manual-autosave-indicator\");",
          "    if(ind){ ind.textContent=\"SAVED \"+new Date().toLocaleTimeString(); setTimeout(function(){ ind.textContent=\"AUTO-SAVE ENABLED\"; }, 2000); }",
          "    try { if(window.opener && window.opener.__PPCWD_MANUAL_SAVE__){ window.opener.__PPCWD_MANUAL_SAVE__(GENSET_ID, all[GENSET_ID]); } } catch(e){}",
          "  }",
          "  var timer=null;",
          "  function debouncedSave(){ clearTimeout(timer); timer=setTimeout(save, 600); }",
          "  document.addEventListener(\"input\", function(e){ if(e.target && e.target.getAttribute && e.target.getAttribute(\"data-manual\")==\"1\") debouncedSave(); }, true);",
          "  document.addEventListener(\"blur\", function(e){ if(e.target && e.target.getAttribute && e.target.getAttribute(\"data-manual\")==\"1\") save(); }, true);",
          "  window.addEventListener(\"beforeunload\", save);",
          "})();",
          "</sc\"+\"ript>"
        ].join("");

        var finalHtml = html.replace("</body>", ptb + "</body>");
        var win = window.open("","_blank","width=960,height=1100");
        if (!win) { alert("Pop-up blocked — please allow pop-ups for this page."); return; }
        win.document.open();
        win.document.write((window.__roClean||function(h){return h;})(finalHtml));
        win.document.close();
      };

      // ─── PM CHECKLIST PRINT ──────────────────────────────────────────────
      function printPmChecklist(unit) {
        const today = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
        const pm = pmSchedules[unit.id];

        const SECTIONS = [
          {
            title: "FUEL",
            items: [
              { task: "1. Main Supply Tank Level",                   freq: "250 hrs",    vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "2. Day Tank Level",                           freq: "250 hrs",    vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "3. Day Tank Float Switch",                    freq: "250 hrs",    vi: true,  ch: false, cg: false, ts: true,  cl: false },
              { task: "4. Supply or Transfer Pump Operation",        freq: "250 hrs",    vi: true,  ch: false, cg: false, ts: true,  cl: false },
              { task: "5. Solenoid Valve Operations",                freq: "250 hrs",    vi: true,  ch: false, cg: false, ts: true,  cl: false },
              { task: "6. Strainer, Filter, Dirt Leg or Combination",freq: "250 hrs",  vi: true,  ch: true,  cg: false, ts: false, cl: true  },
              { task: "7. Water in System",                          freq: "250 hrs",  vi: false, ch: true,  cg: false, ts: false, cl: false },
              { task: "8. Flexible Hose and Connectors",             freq: "250 hrs",  vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "9. Tank Vents and Overflow Piping Unobstructed",freq: "250 hrs", vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "10. Piping",                                  freq: "1,000 hrs",     vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "11. Fuel in Main Tank (when used)",           freq: "1,000 hrs",     vi: true,  ch: true,  cg: false, ts: false, cl: false },
            ],
          },
          {
            title: "LUBRICATION",
            items: [
              { task: "1. Oil Level",           freq: "250 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "2. Oil Change",          freq: "250 hrs", vi: false, ch: false, cg: true,  ts: false, cl: false },
              { task: "3. Oil Filter(s)",       freq: "250 hrs", vi: true,  ch: false, cg: true,  ts: false, cl: false },
              { task: "4. Lube Oil Heater",     freq: "250 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "5. Crankcase Breather",  freq: "250 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: true  },
            ],
          },
          {
            title: "COOLING SYSTEM",
            items: [
              { task: "1. Level",                                       freq: "250 hrs",      vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "2. Antifreeze Protection Level",                  freq: "250 hrs",      vi: false, ch: true,  cg: false, ts: false, cl: false },
              { task: "3. Antifreeze",                                   freq: "500 hrs",  vi: false, ch: false, cg: true,  ts: false, cl: false },
              { task: "4. Adequate Cooling Water to Heat Exchanger",     freq: "250 hrs",      vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "5. Rod Out Heat Exchanger",                       freq: "500 hrs",  vi: false, ch: false, cg: false, ts: false, cl: true  },
              { task: "6. Adequate Fresh Air Through Radiator",          freq: "250 hrs",      vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "7. Clean Exterior of Radiator",                   freq: "250 hrs",      vi: false, ch: false, cg: false, ts: false, cl: true  },
              { task: "8. Fan and Alternator Belt",                      freq: "250 hrs",      vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "9. Water Pump(s)",                                freq: "250 hrs",      vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "10. Condition of Flexible Hoses and Connections", freq: "250 hrs",      vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "11. Jacket Water Heater",                         freq: "250 hrs",      vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "12. Inspect Duct Work, Clean Louvers",            freq: "250 hrs",      vi: true,  ch: false, cg: false, ts: false, cl: true  },
              { task: "13. Louver Motors and Controls",                  freq: "250 hrs",      vi: true,  ch: true,  cg: false, ts: false, cl: false },
            ],
          },
          {
            title: "EXHAUST SYSTEM",
            items: [
              { task: "1. Leakage",                          freq: "250 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "2. Drain Condensate Trap",            freq: "250 hrs",   vi: false, ch: false, cg: false, ts: false, cl: true  },
              { task: "3. Insulation and Fire Hazards",      freq: "250 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "4. Excessive Back Pressure",          freq: "250 hrs", vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "5. Exhaust System Hangers and Supports",freq: "250 hrs",vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "6. Flexible Exhaust Section",         freq: "250 hrs", vi: true,  ch: true,  cg: false, ts: false, cl: false },
            ],
          },
          {
            title: "ELECTRICAL SYSTEM",
            items: [
              { task: "1. General Inspection",                              freq: "250 hrs",   vi: true,  ch: false, cg: false, ts: false, cl: false },
              { task: "2. Tighten Control and Power Wiring Connections",    freq: "250 hrs",   vi: false, ch: false, cg: false, ts: false, cl: false },
              { task: "3. Wire Chafing Where Subject to Movement",          freq: "250 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "4. Operation of Safeties and Alarms",                freq: "250 hrs",   vi: false, ch: false, cg: false, ts: true,  cl: false },
              { task: "5. Boxes, Panels and Cabinets",                      freq: "250 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "6. Circuit Breakers and Fuses",                      freq: "250 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "7. Transfer Switch Main Contacts",                   freq: "1,000 hrs",    vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "8. Calibration of Voltage-Sensing Relays/Device",    freq: "1,000 hrs",    vi: false, ch: false, cg: false, ts: true,  cl: false },
              { task: "9. Wire Insulation Breakdown",                       freq: "1,000 hrs",    vi: false, ch: true,  cg: false, ts: true,  cl: false },
            ],
          },
          {
            title: "PRIME MOVER",
            items: [
              { task: "2. Service Air Cleaner",                                          freq: "250 hrs",      vi: false, ch: false, cg: false, ts: false, cl: true  },
              { task: "3. Governor Oil Level and Linkage",                               freq: "250 hrs",      vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "4. Governor Oil",                                                  freq: "250 hrs",    vi: false, ch: false, cg: true,  ts: false, cl: false },
              { task: "5. Ignition System — Plugs, Points, Coil, Cap, Rotor, Wires",    freq: "1,000 hrs",       vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "6. Choke Setting and Carburetor Adjustment",                      freq: "1,000 hrs",       vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "7. Injector Pump and Injectors (Flow/Pressure/Spray Pattern)",    freq: "1,000 hrs",       vi: false, ch: true,  cg: false, ts: true,  cl: false },
              { task: "8. EPS at Minimum 80% Nameplate Rating",                          freq: "1,000 hrs",       vi: false, ch: false, cg: false, ts: true,  cl: false },
              { task: "9. Valve Clearance",                                               freq: "10,000 hrs",   vi: false, ch: false, cg: false, ts: false, cl: false },
              { task: "10. Torque Bolts",                                                 freq: "10,000 hrs", vi: false, ch: false, cg: false, ts: false, cl: false },
            ],
          },
          {
            title: "GENERATOR",
            items: [
              { task: "1. Brush Length, Appearance, Free to Move in Holder", freq: "250 hrs",  vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "2. Commutator and Slip Rings",                         freq: "250 hrs",  vi: true,  ch: true,  cg: false, ts: false, cl: true  },
              { task: "3. Rotor and Stator",                                  freq: "1,000 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: true  },
              { task: "4. Bearings",                                           freq: "1,000 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "5. Bearing Grease",                                     freq: "1,000 hrs",   vi: false, ch: false, cg: true,  ts: false, cl: false },
              { task: "6. Exciter",                                             freq: "1,000 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "7. Voltage Regulator",                                   freq: "1,000 hrs",   vi: true,  ch: true,  cg: false, ts: false, cl: false },
              { task: "8. Measure & Record Insulation Resistance (Megger)",     freq: "1,000 hrs",   vi: false, ch: false, cg: false, ts: true,  cl: false },
              { task: "9. General Condition — Vibration, Leakage, Noise, Temp, Deterioration", freq: "250 hrs", vi: true, ch: true, cg: false, ts: false, cl: false },
              { task: "10. Service Room / Housing Housekeeping",                freq: "250 hrs",  vi: false, ch: false, cg: false, ts: false, cl: true  },
              { task: "11. Restore System to Automatic Operation Condition",    freq: "250 hrs",  vi: false, ch: false, cg: false, ts: false, cl: false },
            ],
          },
        ];

        const freqColor = { "250 hrs": "#dbeafe", "500 hrs": "#dcfce7", "1,000 hrs": "#f3e8ff", "10,000 hrs": "#fef3c7" };
        const freqText  = { "250 hrs": "#1e40af", "500 hrs": "#166534", "1,000 hrs": "#6b21a8", "10,000 hrs": "#92400e" };

        const box = (label) => `<span style="display:inline-block;width:13px;height:13px;border:1.5px solid #555;border-radius:2px;vertical-align:middle;margin-right:2px;"></span> ${label}`;

        const PAGE_BREAK_BEFORE = new Set(["ELECTRICAL SYSTEM"]);
        const sectionHtml = SECTIONS.map(sec => `
          <tr style="${PAGE_BREAK_BEFORE.has(sec.title) ? 'page-break-before:always;' : ''}"><td colspan="8" style="background:#1e3a5f;color:#ffffff;font-weight:700;font-size:8px;letter-spacing:1px;padding:2px 5px;border-top:1px solid #2a4a6a;">${sec.title}</td></tr>
          ${sec.items.map(item => `
            <tr>
              <td style="padding:1px 5px;font-size:8px;color:#111827;border-bottom:1px solid #cbd5e1;line-height:1.15;">${item.task}</td>
              <td style="text-align:center;border-bottom:1px solid #cbd5e1;">${item.vi ? '<span style="font-size:10px;">☐</span>' : ''}</td>
              <td style="text-align:center;border-bottom:1px solid #cbd5e1;">${item.ch ? '<span style="font-size:10px;">☐</span>' : ''}</td>
              <td style="text-align:center;border-bottom:1px solid #cbd5e1;">${item.cg ? '<span style="font-size:10px;">☐</span>' : ''}</td>
              <td style="text-align:center;border-bottom:1px solid #cbd5e1;">${item.ts ? '<span style="font-size:10px;">☐</span>' : ''}</td>
              <td style="text-align:center;border-bottom:1px solid #cbd5e1;">${item.cl ? '<span style="font-size:10px;">☐</span>' : ''}</td>
              <td style="text-align:center;border-bottom:1px solid #cbd5e1;padding:1px 3px;">
                <span style="background:${freqColor[item.freq]||'#e2e8f0'};color:${freqText[item.freq]||'#374151'};padding:1px 4px;border-radius:4px;font-size:7px;font-weight:700;white-space:nowrap;">${item.freq}</span>
              </td>
              <td style="border-bottom:1px solid #cbd5e1;padding:1px 3px;"></td>
            </tr>
          `).join("")}
        `).join("");

        const html = `<!DOCTYPE html><html><head><title>PM Checklist — ${unit.id}</title>
        <style>
          @page { size: A4 landscape; margin: 5mm 7mm; }
          body { font-family: Arial, sans-serif; font-size: 8px; background: #ffffff; color: #111827; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          table { width: 100%; border-collapse: collapse; font-size: 8px; }
          th { background: #1e3a5f; color: #ffffff; padding: 2px 4px; text-align: center; font-size: 7px; letter-spacing: 0.3px; border: 1px solid #2a4a6a; line-height: 1.15; }
          td { color: #1f2937; vertical-align: middle; border-right: 1px solid #cbd5e1; padding: 1px 4px; line-height: 1.15; }
          tr:nth-child(even) td { background: #f1f5f9; }
          .header-block { background: #1e3a5f; border: 1px solid #2a4a6a; border-radius: 3px; padding: 4px 10px; margin-bottom: 3px; }
          .org { text-align: center; }
          .unit-info { display: flex; gap: 12px; flex-wrap: wrap; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 3px; padding: 3px 8px; margin-bottom: 2px; font-size: 8px; }
          .unit-info span { color: #374151; }
          .unit-info strong { color: #1e3a5f; }
          .sig-row { display: flex; gap: 14px; margin-top: 8px; }
          .sig-box { flex: 1; border-top: 2px solid #1e3a5f; padding-top: 3px; font-size: 7.5px; color: #374151; }
          .sig-name { color: #1e3a5f; font-weight: 700; font-size: 8px; }
          .key-row { display: flex; gap: 10px; margin: 2px 0 2px 0; font-size: 7px; color: #374151; }
          .key-row span { color: #1f2937; }
          @media print {
            body { background: #ffffff !important; }
            tr { page-break-inside: avoid; }
          }
        </style></head><body>

        <div class="header-block">
          <div class="org">
            <div style="font-size:6.5px;letter-spacing:2px;color:#4a6080;">Republic of the Philippines</div>
            <div style="font-size:12px;font-weight:900;color:#ffffff;letter-spacing:1px;line-height:1.15;">PUERTO PRINCESA CITY WATER DISTRICT</div>
            <div style="height:1px;background:linear-gradient(90deg,transparent,#1e3a5f,transparent);margin:1px auto;width:60%;"></div>
            <div style="font-size:7px;color:#f5c518;letter-spacing:1.5px;font-weight:700;">ENGINEERING SERVICES DEPARTMENT / PRODUCTION DIVISION</div>
            <div style="font-size:8px;color:#ffffff;font-weight:900;margin-top:1px;letter-spacing:0.8px;">GENERATOR PREVENTIVE MAINTENANCE CHECKLIST</div>
            <div style="font-size:6.5px;color:#cbd5e1;margin-top:1px;">EC.02.05.07 &nbsp;|&nbsp; REV. 1 &nbsp;|&nbsp; Intervals: 250 hrs (Monthly/Qtrly) · 500 hrs (Semi-Annual) · 1,000 hrs (Annual) · 10,000 hrs (3-Year Service)</div>
          </div>
        </div>

        <div class="unit-info">
          <div><span>Genset No.:</span> <strong>${unit.id}</strong></div>
          <div><span>Location:</span> <strong>${unit.location || '—'}</strong></div>
          <div><span>Engine:</span> <strong>${unit.engineMaker || '—'} ${unit.engineModel || ''}</strong></div>
          <div><span>Serial No.:</span> <strong>${unit.engineSerial || '—'}</strong></div>
          <div><span>Alternator:</span> <strong>${unit.altMaker || '—'} ${unit.altVoltage ? unit.altVoltage+'V' : ''} ${unit.altKva ? unit.altKva+' kVA' : ''}</strong></div>
          <div><span>Running Hrs:</span> <strong>${unit.runningHours !== null ? unit.runningHours.toLocaleString()+' hrs' : '—'}</strong></div>
          ${pm ? '<div><span>Last PM:</span> <strong>' + (pm.lastPMDate || '—') + ' @ ' + ((pm.lastPMHours||0).toLocaleString()) + ' hrs</strong></div><div><span>Next PM Due:</span> <strong>' + (((pm.lastPMHours||0)+(pm.intervalHours||1000)).toLocaleString()) + ' hrs</strong></div>' : ''}
          <div><span>Date:</span> <strong>${today}</strong></div>
        </div>

        <div class="key-row">
          <div>☐ = Applicable &nbsp; ✗ = Performed &nbsp; <strong style="color:#f59e0b;">X</strong> = Corrected &nbsp; <strong style="color:#ef4444;">R</strong> = Replace &nbsp;&nbsp;|&nbsp;&nbsp; Intervals: 250 hrs = Monthly/Quarterly &nbsp; 500 hrs = Semi-Annual &nbsp; 1,000 hrs = Annual &nbsp; 10,000 hrs = 3-Year</div>
          <div style="margin-left:auto;"><span>Status:</span> <strong style="color:${unit.status === 'Under Repair' ? '#ef4444' : unit.status === 'Standby' ? '#f59e0b' : '#22c55e'};">${unit.status || 'Operational'}</strong></div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="text-align:left;width:38%;">Activities / Item</th>
              <th style="width:6%;">Visual<br>Insp.</th>
              <th style="width:6%;">Check</th>
              <th style="width:6%;">Change</th>
              <th style="width:6%;">Test</th>
              <th style="width:6%;">Clean</th>
              <th style="width:10%;">Interval<br>(Running Hrs)</th>
              <th style="text-align:left;width:22%;">Remarks / Findings</th>
            </tr>
          </thead>
          <tbody>${sectionHtml}</tbody>
        </table>

        <div style="margin-top:4px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:3px;padding:4px 8px;">
          <div style="font-size:7px;color:#1e3a5f;font-weight:700;margin-bottom:2px;">NOTES / OBSERVATIONS:</div>
          <div style="border-bottom:1px solid #cbd5e1;height:14px;"></div>
          <div style="border-bottom:1px solid #cbd5e1;height:14px;margin-top:2px;"></div>
          <div style="border-bottom:1px solid #cbd5e1;height:14px;margin-top:2px;"></div>
        </div>

        <div class="sig-row">
          <div class="sig-box">
            <div style="height:22px;"></div>
            <div class="sig-name">&nbsp;</div>
            <div style="font-size:7px;">&nbsp;</div>
            <div style="margin-top:2px;">Technician / Prepared by &nbsp; Date: ___________</div>
          </div>
          <div class="sig-box">
            <div style="height:28px;"></div>
            <div class="sig-name">Alvin Reginio</div>
            <div style="font-size:7px;">Sr. WUDU-PD / Electromechanical</div>
            <div style="margin-top:2px;">Reviewed by &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Date: ___________</div>
          </div>
          <div class="sig-box">
            <div style="height:28px;"></div>
            <div class="sig-name">Cesar G. Gavilan</div>
            <div style="font-size:7px;">Division Manager — PD</div>
            <div style="margin-top:2px;">Approved by &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Date: ___________</div>
          </div>
        </div>

        <div style="text-align:center;font-size:7px;color:#374151;margin-top:16px;border-top:1px solid #cbd5e1;padding-top:6px;">
          PPCWD Genset Asset Management System &nbsp;|&nbsp; ${unit.id} PM Checklist &nbsp;|&nbsp; Printed: ${today} &nbsp;|&nbsp; PPCWD, ESD Production Division
        </div>

        </body></html>`;

        const w = window.open("", "_blank");
        w.document.write((window.__roClean||function(h){return h;})(html));
        w.document.close();
        setTimeout(() => w.print(), 600);
      }

      // ── PRINT REPAIR HISTORY (single unit or all filtered records) ─────────
      function printRepairHistory(unit, repairs, periodLabel) {
        const today = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
        const now   = new Date().toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit" });
        const totalCost = (repairs || []).reduce((s, r) => s + (parseFloat(r.cost) || 0), 0);
        const isGlobal  = !unit; // true when printing all/filtered records
        const period    = periodLabel || "All Records";

        // Build rows
        const rows = (repairs || []).slice().sort((a, b) => new Date(b.date) - new Date(a.date));

        const typeColorMap = {
          "Preventive Maintenance": "#16a34a",
          "Corrective Repair":      "#d97706",
          "Emergency Repair":       "#dc2626",
          "Overhaul":               "#6366f1",
          "Other":                  "#64748b",
        };

        const rowsHtml = rows.length === 0
          ? `<tr><td colspan="${isGlobal ? 8 : 7}" style="text-align:center;color:#94a3b8;padding:20px;">No repair records found.</td></tr>`
          : rows.map((r, i) => {
              const tc  = typeColorMap[r.type] || "#64748b";
              const sc  = r.status === "Completed" ? "#16a34a" : r.status === "In Progress" ? "#d97706" : r.status === "Pending" ? "#64748b" : "#dc2626";
              const cost = parseFloat(r.cost) > 0 ? "₱" + parseFloat(r.cost).toLocaleString("en-PH", { minimumFractionDigits: 2 }) : "—";
              const bg   = i % 2 === 0 ? "#f8fafc" : "#ffffff";
              const unitCol = isGlobal ? `<td style="padding:6px 8px;font-weight:700;color:#0a2540;">${r.gensetId || "—"}</td>` : "";
              return `<tr style="background:${bg};">
                ${unitCol}
                <td style="padding:6px 8px;white-space:nowrap;">${r.date || "—"}</td>
                <td style="padding:6px 8px;white-space:nowrap;">${r.jobOrderNo || "—"}</td>
                <td style="padding:6px 8px;white-space:nowrap;"><span style="background:${tc}22;color:${tc};border:1px solid ${tc}66;border-radius:4px;padding:1px 6px;font-size:9px;font-weight:700;">${r.type || "—"}</span></td>
                <td style="padding:6px 8px;max-width:260px;">${r.description || "—"}</td>
                <td style="padding:6px 8px;white-space:nowrap;">${r.technician || "—"}</td>
                <td style="padding:6px 8px;text-align:right;font-weight:600;white-space:nowrap;">${cost}</td>
                <td style="padding:6px 8px;white-space:nowrap;"><span style="color:${sc};font-weight:700;">${r.status || "—"}</span></td>
              </tr>`;
            }).join("");

        // Count by type for summary
        const typeSummary = {};
        rows.forEach(r => { typeSummary[r.type] = (typeSummary[r.type] || 0) + 1; });
        const typeSummaryHtml = Object.entries(typeSummary)
          .map(([t, c]) => {
            const tc = typeColorMap[t] || "#64748b";
            return `<span style="background:${tc}18;color:${tc};border:1px solid ${tc}55;border-radius:5px;padding:3px 10px;font-size:9px;font-weight:700;margin-right:6px;">${t}: ${c}</span>`;
          }).join("");

        const unitHeader = unit
          ? `<div style="margin-bottom:4px;font-size:10px;color:#475569;">
               <strong>${unit.engineMaker} ${unit.engineModel}</strong> &nbsp;|&nbsp;
               Engine S/N: ${unit.engineSerial || "—"} &nbsp;|&nbsp;
               ${unit.altKva ? unit.altKva + " kVA" : ""} ${unit.altVoltage ? "/ " + unit.altVoltage + "V" : ""} &nbsp;|&nbsp;
               ${unit.runningHours !== null && unit.runningHours !== undefined ? unit.runningHours.toLocaleString() + " Running Hours" : "No Hours Data"}
             </div>`
          : "";

        const html = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"/>
<title>${isGlobal ? "Global Repair History" : unit.id + " — Repair History"} | PPCWD</title>
<style>
  * { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:Arial,sans-serif; font-size:10.5px; color:#0f172a; background:#fff; margin:0; padding:16px 20px; }
  .page-header { display:flex; align-items:center; justify-content:space-between; border-bottom:3px solid #0a2540; padding-bottom:12px; margin-bottom:14px; }
  .logo-area { display:flex; align-items:center; gap:14px; }
  .org-text h1 { font-size:14px; font-weight:900; letter-spacing:1px; color:#0a2540; font-family:Georgia,serif; }
  .org-text p  { font-size:9px; color:#475569; letter-spacing:0.5px; margin-top:2px; }
  .report-meta { text-align:right; font-size:9px; color:#64748b; }
  .report-meta .report-title { font-size:13px; font-weight:700; color:#0a2540; letter-spacing:1px; margin-bottom:4px; }
  .unit-card { background:#f0f7ff; border:1px solid #bfdbfe; border-radius:8px; padding:12px 16px; margin-bottom:14px; }
  .unit-card .unit-id { font-size:22px; font-weight:900; color:#1e40af; letter-spacing:2px; margin-bottom:2px; }
  .unit-card .unit-loc { font-size:11px; color:#475569; margin-bottom:6px; }
  .summary-bar { display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:12px; }
  .summary-stat { background:#f1f5f9; border:1px solid #cbd5e1; border-radius:6px; padding:5px 12px; font-size:9px; font-weight:700; color:#334155; }
  .summary-stat span { display:block; font-size:14px; font-weight:900; color:#0a2540; }
  table { width:100%; border-collapse:collapse; font-size:10px; margin-bottom:16px; }
  thead tr { background:#0a2540; color:#fff; }
  thead th { padding:7px 8px; text-align:left; font-size:9px; letter-spacing:0.5px; font-weight:700; white-space:nowrap; }
  tbody tr:hover { background:#eff6ff !important; }
  .footer { margin-top:14px; border-top:1px solid #cbd5e1; padding-top:8px; display:flex; justify-content:space-between; align-items:flex-end; }
  .sig-block { font-size:9px; color:#64748b; }
  .sig-line { border-top:1px solid #94a3b8; width:180px; margin-top:22px; padding-top:3px; }
  .footer-note { font-size:8px; color:#94a3b8; text-align:right; }
  @media print {
    body { padding:8px 12px; }
    @page { margin:1cm; size:A4 landscape; }
    thead { display:table-header-group; }
  }
</style>
</head><body>

<!-- PAGE HEADER -->
<div class="page-header">
  <div class="logo-area">
    <div>
      <div style="width:52px;height:52px;background:#0a2540;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:22px;color:#f5c518;">⚡</div>
    </div>
    <div class="org-text">
      <h1>PUERTO PRINCESA CITY WATER DISTRICT</h1>
      <p>Engineering Services Department — Production Division</p>
      <p>Puerto Princesa City, Palawan</p>
    </div>
  </div>
  <div class="report-meta">
    <div class="report-title">🔧 ${isGlobal ? "GLOBAL REPAIR HISTORY REPORT" : "REPAIR HISTORY RECORD"}</div>
    <div>Date Printed: <strong>${today}</strong> at ${now}</div>
    <div style="margin-top:2px;">${isGlobal ? "All Genset Units" : "Unit: <strong>" + unit.id + "</strong>"}</div>
    <div style="margin-top:5px;background:#fef3c7;color:#92400e;border:1px solid #fcd34d;border-radius:5px;padding:3px 10px;font-size:9px;font-weight:700;display:inline-block;">📅 Coverage: ${period}</div>
  </div>
</div>

<!-- UNIT INFO (if single unit) -->
${unit ? `
<div class="unit-card">
  <div class="unit-id">${unit.id}</div>
  <div class="unit-loc">📍 ${unit.location || "—"}</div>
  ${unitHeader}
</div>` : ""}

<!-- SUMMARY STATS -->
<div class="summary-bar">
  <div class="summary-stat"><span>${rows.length}</span>TOTAL RECORDS</div>
  <div class="summary-stat"><span>${totalCost > 0 ? "₱" + totalCost.toLocaleString("en-PH", { minimumFractionDigits: 2 }) : "₱0.00"}</span>TOTAL COST</div>
  ${typeSummaryHtml ? `<div style="flex:1;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${typeSummaryHtml}</div>` : ""}
</div>

<!-- REPAIR TABLE -->
<table>
  <thead>
    <tr>
      ${isGlobal ? '<th style="min-width:60px;">GENSET</th>' : ""}
      <th style="min-width:80px;">DATE</th>
      <th style="min-width:90px;">JO NO.</th>
      <th style="min-width:140px;">TYPE</th>
      <th>DESCRIPTION</th>
      <th style="min-width:110px;">TECHNICIAN</th>
      <th style="min-width:90px;text-align:right;">COST (₱)</th>
      <th style="min-width:80px;">STATUS</th>
    </tr>
  </thead>
  <tbody>
    ${rowsHtml}
  </tbody>
  ${rows.length > 0 && totalCost > 0 ? `
  <tfoot>
    <tr>
      <td colspan="${isGlobal ? 6 : 5}" style="padding:7px 8px;text-align:right;font-weight:700;font-size:10px;color:#475569;border-top:2px solid #0a2540;">TOTAL MAINTENANCE COST:</td>
      <td style="padding:7px 8px;text-align:right;font-weight:900;color:#0a2540;font-size:11px;border-top:2px solid #0a2540;">₱${totalCost.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</td>
      <td style="border-top:2px solid #0a2540;"></td>
    </tr>
  </tfoot>` : ""}
</table>

<!-- FOOTER -->
<div class="footer">
  <div style="display:flex;gap:48px;">
    <div class="sig-block">
      <div class="sig-line">Prepared by &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Date: ___________</div>
    </div>
    <div class="sig-block">
      <div class="sig-line">Reviewed by &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Date: ___________</div>
    </div>
    <div class="sig-block">
      <div class="sig-line">Noted by &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Date: ___________</div>
    </div>
  </div>
  <div class="footer-note">
    PPCWD Genset Asset Management System &nbsp;|&nbsp; Repair History &nbsp;|&nbsp; Printed: ${today}<br/>
    PPCWD — Engineering Services Department, Production Division
  </div>
</div>

</body></html>`;

        const w = window.open("", "_blank");
        w.document.write((window.__roClean||function(h){return h;})(html));
        w.document.close();
        setTimeout(() => w.print(), 600);
      }

      // ──────────────────────────────────────────────────────────────────────
      const allRepairs = useMemo(() => {
        return Object.entries(activeRepairHistory).flatMap(([gensetId, repairs]) =>
          (repairs || []).map(r => ({ ...r, gensetId }))
        ).sort((a, b) => new Date(b.date) - new Date(a.date));
      }, [activeRepairHistory]);

      const filteredRepairs = useMemo(() => {
        const q = repairSearch.toLowerCase().trim();
        return allRepairs.filter(r => {
          const matchType = repairFilter.type === "ALL" || r.type === repairFilter.type;
          const matchTech = !repairFilter.tech || r.technician?.toLowerCase().includes(repairFilter.tech.toLowerCase());
          const matchDate = !repairFilter.date || r.date >= repairFilter.date;
          const matchSearch = !q || [r.gensetId, r.type, r.description, r.technician, r.status, r.date, r.cost?.toString()]
            .some(v => (v || "").toLowerCase().includes(q));
          return matchType && matchTech && matchDate && matchSearch;
        });
      }, [allRepairs, repairFilter, repairSearch]);

      if (!currentUser) {
        return (
          <div style={{ fontFamily: "Calibri, Arial, sans-serif", background: "var(--bg)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderTop: "5px solid #f5c518", borderRadius: 14, padding: "34px 38px", width: 440, maxWidth: "94vw", boxShadow: "0 24px 70px rgba(0,0,0,.45)" }}>
              <div style={{ fontSize: 11, letterSpacing: 2, color: "var(--muted)" }}>PUERTO PRINCESA CITY WATER DISTRICT</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "var(--text)", margin: "4px 0 2px" }}>Genset Fleet Monitoring</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 20 }}>Phase 1 pilot sign-in. Individual server accounts arrive with the central database.</div>
              <label style={labelStyle}>Your name</label>
              <input autoFocus list="tech-names" value={loginName} onChange={e => setLoginName(e.target.value)} placeholder="e.g. J. Santos" style={{ ...inputStyle, marginBottom: 14 }} />
              <datalist id="tech-names">{(() => { let arr = []; try { arr = JSON.parse(localStorage.getItem("ppcwd_tech_names") || "[]"); if (!Array.isArray(arr)) arr = []; const last = localStorage.getItem("ppcwd_tech_name"); if (last && !arr.some(x => String(x).toLowerCase() === String(last).toLowerCase())) arr = [last, ...arr]; } catch (e) {} return arr.map(n => <option key={n} value={n} />); })()}</datalist>
              <label style={labelStyle}>Role</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
                {["Technician", "Guest", "Admin"].map(r => (
                  <button key={r} type="button" onClick={() => { setLoginRole(r); setLoginError(""); setLoginEmail(""); setLoginPassword(""); }} style={{ padding: "8px 14px", borderRadius: 8, fontWeight: 700, cursor: "pointer", border: "1px solid " + (loginRole === r ? "#4db8e8" : "var(--border)"), background: loginRole === r ? "#1e3a4a" : "transparent", color: loginRole === r ? "#4db8e8" : "var(--muted)" }}>{r}</button>
                ))}
              </div>
              {loginRole === "Admin" && (
                <>
                  {__sbConfigured() && (
                    <>
                      <label style={labelStyle}>Admin email</label>
                      <input type="email" autoComplete="off" value={loginEmail} onChange={e => { setLoginEmail(e.target.value); setLoginError(""); }} placeholder="admin@example.com" style={{ ...inputStyle, marginBottom: 14 }} />
                    </>
                  )}
                  <label style={labelStyle}>Admin password</label>
                  <input type="password" autoComplete="new-password" autoFocus value={loginPassword} onChange={e => { setLoginPassword(e.target.value); setLoginError(""); }} onKeyDown={e => { if (e.key === "Enter") doPilotLogin(); }} placeholder="Enter Admin password" style={{ ...inputStyle, marginBottom: 14 }} />
                </>
              )}
              {loginError && <div style={{ fontSize: 12, fontWeight: 700, color: "#ef4444", background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.4)", borderRadius: 8, padding: "9px 12px", marginBottom: 14 }}>⚠ {loginError}</div>}
              <button type="button" onClick={doPilotLogin} style={{ width: "100%", padding: "12px", borderRadius: 9, border: "none", background: "#f5c518", color: "#111", fontWeight: 800, fontSize: 14, cursor: "pointer" }}>SIGN IN</button>
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 12 }}>Technicians can log readings, fuel, inspections and repairs (deletes are Admin-only). Guests are view-only and are not remembered. Admin sign-in is never retained. All sign-ins are recorded in the audit log.</div>
            </div>
          </div>
        );
      }

      return (
        <div style={{ fontFamily: "'Courier New', monospace", background: "var(--bg)", height: "100%", display: "flex", flexDirection: "column", color: "var(--text)" }}>

          {/* Toast */}
          {toast && (
            <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 9999,
              background: toast.type === "warn" ? "#2d0a0a" : "#052e16",
              color: toast.type === "warn" ? "#ef4444" : "#22c55e",
              border: `1px solid ${toast.type === "warn" ? "#ef444444" : "#22c55e44"}`,
              borderRadius: 10, padding: "12px 20px", fontSize: 13, fontWeight: 600,
              boxShadow: "0 8px 32px #00000088", animation: "toastIn .25s ease",
              display: "flex", alignItems: "center", gap: 10 }}>
              {toast.type === "warn" ? "⚠" : "✔"} {toast.msg}
            </div>
          )}

          {/* Styled Confirm Dialog */}
          {confirmState && (
            <div style={{ position: "fixed", inset: 0, zIndex: 10000, background: "#000000bb",
              display: "flex", alignItems: "center", justifyContent: "center", animation: "fadeIn .15s ease" }}
              onClick={() => { confirmState.resolve(false); setConfirmState(null); }}>
              <div onClick={e => e.stopPropagation()}
                style={{ background: "linear-gradient(160deg, #0a1a2e, #071828)", border: `1px solid ${confirmState.danger ? "#ef444455" : "#1e3a4a"}`,
                  borderRadius: 16, padding: "28px 32px", width: 420, maxWidth: "92vw",
                  boxShadow: "0 24px 80px #000000cc, 0 0 0 1px #ffffff08", animation: "fadeIn .2s ease" }}>
                {/* Icon + Title */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", flexShrink: 0,
                    background: confirmState.danger ? "#3b0a0a" : "#0a1e30",
                    border: `1px solid ${confirmState.danger ? "#ef444444" : "#4db8e844"}`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                    {confirmState.danger ? "⚠" : "ℹ"}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: confirmState.danger ? "#ef4444" : "#4db8e8", letterSpacing: 1 }}>
                    {confirmState.title}
                  </div>
                </div>
                {/* Message */}
                <div style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 600, marginBottom: 8, lineHeight: 1.5 }}>
                  {confirmState.message}
                </div>
                {/* Detail */}
                {confirmState.detail && (
                  <div style={{ fontSize: 11, color: "#64748b", lineHeight: 1.6, marginBottom: 24,
                    padding: "10px 14px", background: "#040c18", borderRadius: 8, border: "1px solid #0f2035" }}>
                    {confirmState.detail}
                  </div>
                )}
                {/* Keyboard hint */}
                <div style={{ fontSize: 9, color: "#334155", marginBottom: 18, letterSpacing: 0.5 }}>
                  Press <span style={{ background: "#0a1828", border: "1px solid #1e3a4a", borderRadius: 3, padding: "1px 5px" }}>Enter</span> to confirm &nbsp;·&nbsp;
                  <span style={{ background: "#0a1828", border: "1px solid #1e3a4a", borderRadius: 3, padding: "1px 5px" }}>Esc</span> to cancel
                </div>
                {/* Buttons */}
                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                  <button className="btn" onClick={() => { confirmState.resolve(false); setConfirmState(null); }}
                    style={{ background: "transparent", color: "#64748b", border: "1px solid #1e293b", padding: "9px 20px" }}>
                    Cancel
                  </button>
                  <button className="btn" autoFocus onClick={() => { confirmState.resolve(true); setConfirmState(null); }}
                    style={{ background: confirmState.danger ? "#ef4444" : "#4db8e8",
                      color: "#000", fontWeight: 700, padding: "9px 20px",
                      boxShadow: confirmState.danger ? "0 0 16px #ef444444" : "0 0 16px #4db8e844" }}>
                    {confirmState.confirmLabel}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Floating cards removed (de-duplication sprint) */}

          {/* QR Modal */}
          {qrTarget && (
            <div onClick={() => setQrTarget(null)} style={{ position: "fixed", inset: 0, zIndex: 9998,
              background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div onClick={e => e.stopPropagation()} style={{ background: "var(--bg2)", border: "1px solid var(--border2)",
                borderRadius: 16, padding: 32, textAlign: "center", minWidth: 280 }}>
                <div style={{ fontSize: 13, color: "var(--accent)", fontWeight: 700, letterSpacing: 2, marginBottom: 16 }}>QR CODE — {qrTarget.id}</div>
                <div id="qr-container" ref={el => {
                  if (el && !el.querySelector("canvas")) {
                    try { new QRCode(el, { text: __ppcwdQrText(qrTarget), width: 200, height: 200, colorDark: "#0a1220", colorLight: "#ffffff" }); } catch(e) {}
                  }
                }} style={{ display: "inline-block", padding: 12, background: "#fff", borderRadius: 8, marginBottom: 16 }} />
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 16 }}>{qrTarget.location}</div>
                <button className="btn" onClick={() => setQrTarget(null)} style={{ background: "var(--bg3)", color: "var(--muted)", border: "1px solid var(--border)" }}>CLOSE</button>
              </div>
            </div>
          )}

          {/* ── INSPECTION REPORT MODAL ── */}
          {inspModal && (() => {
            const unitReports = (inspectionReports[inspModal.unit.id] || []);
            const inputStyle  = { width:"100%", background:"#0a1628", border:"1px solid #1e3a5f", borderRadius:6, padding:"8px 12px", color:"#e2e8f0", fontSize:12, boxSizing:"border-box" };
            const taStyle     = { ...inputStyle, resize:"vertical", lineHeight:1.6 };
            return (
            <div style={{ position:"fixed", inset:0, background:"#000a", zIndex:9999, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
              <div style={{ background:"#0d1b2a", border:"2px solid #34d39955", borderRadius:14, width:"100%", maxWidth:720, maxHeight:"94vh", display:"flex", flexDirection:"column" }}>

                {/* ── Modal title bar ── */}
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"16px 24px 0", flexShrink:0 }}>
                  <div>
                    <div style={{ fontSize:11, color:"#34d399", letterSpacing:2, fontWeight:700 }}>🗋 INSPECTION REPORT</div>
                    <div style={{ fontSize:15, fontWeight:700, marginTop:3 }}>{inspModal.unit.id}
                      <span style={{ fontSize:10, color:"#64748b", fontWeight:400, marginLeft:8 }}>{inspModal.unit.location||""}</span>
                    </div>
                  </div>
                  <button onClick={() => { setInspModal(null); setInspTab("new"); }}
                    style={{ background:"none", border:"none", color:"#64748b", fontSize:22, cursor:"pointer" }}>✕</button>
                </div>

                {/* ── Tabs ── */}
                <div style={{ display:"flex", gap:0, padding:"12px 24px 0", borderBottom:"1px solid #1e3a5f", flexShrink:0 }}>
                  {[
                    { key:"new",     label:"✏ NEW REPORT" },
                    { key:"history", label:"📁 SAVED REPORTS", badge: unitReports.length },
                  ].map(t => (
                    <button key={t.key} onClick={() => setInspTab(t.key)}
                      style={{ background:"none", border:"none", borderBottom: inspTab===t.key ? "3px solid #34d399" : "3px solid transparent",
                        color: inspTab===t.key ? "#34d399" : "#64748b", padding:"6px 18px", cursor:"pointer", fontSize:11, fontWeight:700,
                        letterSpacing:1, display:"flex", alignItems:"center", gap:6 }}>
                      {t.label}
                      {t.badge > 0 && <span style={{ background:"#34d399", color:"#0a1628", borderRadius:10, padding:"1px 6px", fontSize:9, fontWeight:900 }}>{t.badge}</span>}
                    </button>
                  ))}
                </div>

                {/* ── Tab content ── */}
                <div style={{ overflowY:"auto", padding:"18px 24px", flex:1 }}>

                  {/* ── NEW REPORT TAB ── */}
                  {inspTab === "new" && (<>

                    {[
                      { key:"date",      label:"DATE",                              placeholder:"e.g. June 2, 2026",                       rows:1 },
                      { key:"location",  label:"LOCATION / STATION",                placeholder:"e.g. Lapu-lapu 30 MLD WTP",               rows:1 },
                      { key:"concern",   label:"CONCERN / ACTIVITY",                placeholder:"Describe the concern or activity...",      rows:3 },
                      { key:"scope",     label:"SCOPE OF WORKS (one item per line)", placeholder:"* Conduct actual inspection of generator",  rows:5 },
                      { key:"findings",  label:"FINDINGS (one item per line)",       placeholder:"* Insulation resistance test - BURNED OUT", rows:5 },
                      { key:"remarks",   label:"REMARKS / RECOMMENDATIONS",          placeholder:"REMARKS: The unit is subject for re-winding of main alternator...", rows:5 },
                    ].map(field => (
                      <div key={field.key} style={{ marginBottom:13 }}>
                        <div style={{ fontSize:9, color:"#64748b", letterSpacing:1.5, marginBottom:4, fontWeight:700 }}>{field.label}</div>
                        {field.rows === 1
                          ? <input value={inspForm[field.key]||""} onChange={e=>setInspForm(p=>({...p,[field.key]:e.target.value}))}
                              placeholder={field.placeholder} style={inputStyle} />
                          : <textarea value={inspForm[field.key]||""} onChange={e=>setInspForm(p=>({...p,[field.key]:e.target.value}))}
                              placeholder={field.placeholder} rows={field.rows} style={taStyle} />
                        }
                      </div>
                    ))}

                    {/* Signatories */}
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:16 }}>
                      {[
                        { key:"preparedBy", label:"CONDUCTED & PREPARED BY" },
                        { key:"notedBy",    label:"NOTED BY" },
                        { key:"verifiedBy", label:"VERIFIED CORRECT" },
                      ].map(s => (
                        <div key={s.key}>
                          <div style={{ fontSize:9, color:"#64748b", letterSpacing:1.5, marginBottom:4, fontWeight:700 }}>{s.label}</div>
                          <textarea value={inspForm[s.key]||""} onChange={e=>setInspForm(p=>({...p,[s.key]:e.target.value}))}
                            rows={2} style={{ ...taStyle }} />
                        </div>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div style={{ display:"flex", gap:10, justifyContent:"flex-end", paddingTop:4 }}>
                      <button onClick={() => { setInspModal(null); setInspTab("new"); }}
                        style={{ background:"#0a1628", border:"1px solid #334155", borderRadius:6, padding:"8px 18px", color:"#94a3b8", cursor:"pointer", fontSize:12 }}>
                        Cancel
                      </button>
                      <button onClick={() => { saveInspectionReport(); setInspTab("history"); }}
                        style={{ background:"#0a2040", border:"2px solid #3b82f6", borderRadius:6, padding:"8px 20px", color:"#60a5fa", cursor:"pointer", fontSize:12, fontWeight:700 }}>
                        💾 SAVE REPORT
                      </button>
                      <button onClick={printInspectionReport}
                        style={{ background:"#0f2a1a", border:"2px solid #34d399", borderRadius:6, padding:"8px 20px", color:"#34d399", cursor:"pointer", fontSize:12, fontWeight:700 }}>
                        🖨 PRINT
                      </button>
                    </div>
                  </>)}

                  {/* ── SAVED REPORTS TAB ── */}
                  {inspTab === "history" && (<>
                    {unitReports.length === 0
                      ? <div style={{ textAlign:"center", padding:"40px 0", color:"#334155" }}>
                          <div style={{ fontSize:28, marginBottom:8 }}>📂</div>
                          <div style={{ fontSize:12 }}>No saved inspection reports for {inspModal.unit.id}</div>
                          <button onClick={() => setInspTab("new")}
                            style={{ marginTop:14, background:"#0f2a1a", border:"1px solid #34d399", borderRadius:6, padding:"7px 18px", color:"#34d399", cursor:"pointer", fontSize:11 }}>
                            + Create New Report
                          </button>
                        </div>
                      : unitReports.map((r, i) => (
                          <div key={r.id} style={{ background:"#060f1c", border:"1px solid #1e3a5f", borderRadius:8, padding:"12px 14px", marginBottom:10 }}>
                            {/* Report row header */}
                            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                              <div>
                                <div style={{ fontSize:12, fontWeight:700, color:"#e2e8f0" }}>
                                  📋 Report #{unitReports.length - i}
                                  <span style={{ fontSize:10, color:"#34d399", marginLeft:10 }}>{r.date || "—"}</span>
                                </div>
                                <div style={{ fontSize:10, color:"#64748b", marginTop:2 }}>
                                  Saved: {new Date(r.savedAt).toLocaleDateString("en-PH", { year:"numeric", month:"short", day:"numeric", hour:"2-digit", minute:"2-digit" })}
                                </div>
                              </div>
                              <div style={{ display:"flex", gap:6 }}>
                                <button onClick={() => loadInspectionReport(r)}
                                  title="Load this report into the form for editing/reprinting"
                                  style={{ background:"#0a2040", border:"1px solid #3b82f6", borderRadius:5, padding:"4px 10px", color:"#60a5fa", cursor:"pointer", fontSize:10, fontWeight:700 }}>
                                  ✏ LOAD
                                </button>
                                <button onClick={() => { loadInspectionReport(r); setTimeout(printInspectionReport, 100); }}
                                  title="Print this saved report"
                                  style={{ background:"#0f2a1a", border:"1px solid #34d399", borderRadius:5, padding:"4px 10px", color:"#34d399", cursor:"pointer", fontSize:10, fontWeight:700 }}>
                                  🖨 PRINT
                                </button>
                                <button onClick={() => deleteInspectionReport(inspModal.unit.id, r.id, r.date)}
                                  title="Delete this report"
                                  style={{ background:"#1a0505", border:"1px solid #7f1d1d", borderRadius:5, padding:"4px 10px", color:"#f87171", cursor:"pointer", fontSize:10, fontWeight:700 }}>
                                  🗑
                                </button>
                              </div>
                            </div>
                            {/* Report preview snippets */}
                            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, fontSize:10 }}>
                              {r.concern && <div><span style={{ color:"#475569" }}>Concern: </span><span style={{ color:"#94a3b8" }}>{r.concern.slice(0,80)}{r.concern.length>80?"…":""}</span></div>}
                              {r.findings && <div><span style={{ color:"#475569" }}>Findings: </span><span style={{ color:"#94a3b8" }}>{r.findings.slice(0,80)}{r.findings.length>80?"…":""}</span></div>}
                              {r.preparedBy && <div><span style={{ color:"#475569" }}>Prepared by: </span><span style={{ color:"#94a3b8" }}>{r.preparedBy.split("\n")[0]}</span></div>}
                              {r.location && <div><span style={{ color:"#475569" }}>Location: </span><span style={{ color:"#94a3b8" }}>{r.location}</span></div>}
                            </div>
                          </div>
                        ))
                    }
                  </>)}

                </div>{/* end tab content */}
              </div>
            </div>
            );
          })()}

          {/* ── PRINT PERIOD PICKER MODAL ── */}
          {printModal && (
            <PrintPeriodModal
              unit={printModal.unit}
              repairs={printModal.repairs}
              onClose={() => setPrintModal(null)}
              onPrint={(unit, filtered, periodLabel) => { setPrintModal(null); printRepairHistory(unit, filtered, periodLabel); }}
            />
          )}

          {/* Technician List Manager Modal */}
          {techListModalOpen && (() => {
            // Repair count per technician name (across all gensets)
            const repairCountByTech = {};
            Object.values(repairHistory).forEach(repairs => {
              repairs.forEach(r => {
                if (r.technician) repairCountByTech[r.technician] = (repairCountByTech[r.technician] || 0) + 1;
              });
            });
            const totalRepairsInHistory = Object.values(repairCountByTech).reduce((s,v)=>s+v,0);

            const isDupeAdd = newTechName.trim() && techListDraft.map(n=>n.toLowerCase()).includes(newTechName.trim().toLowerCase());
            const isDupeEdit = editTechIdx !== null && editTechVal.trim()
              && techListDraft.some((n,i) => i !== editTechIdx && n.toLowerCase() === editTechVal.trim().toLowerCase());

            const visibleDraft = techSearch.trim()
              ? techListDraft.map((name, idx) => ({ name, idx })).filter(({ name }) => name.toLowerCase().includes(techSearch.toLowerCase()))
              : techListDraft.map((name, idx) => ({ name, idx }));

            return (
            <div onClick={() => setTechListModalOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 9999,
              background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div onClick={e => e.stopPropagation()} style={{ background: "#071828", border: "1px solid #1e3a4a",
                borderRadius: 16, padding: 28, width: 460, maxWidth: "95vw", maxHeight: "85vh", display: "flex", flexDirection: "column" }}>

                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#4db8e8", letterSpacing: 2 }}>👤 TECHNICIAN LIST</div>
                    <span style={{ background: "#0a1828", border: "1px solid #1e3a4a", borderRadius: 20, padding: "1px 9px", fontSize: 10, color: "#64748b" }}>{techListDraft.length} total</span>
                  </div>
                  <button onClick={() => setTechListModalOpen(false)}
                    style={{ background: "#0a1220", border: "1px solid #1e3a4a", borderRadius: "50%", width: 24, height: 24,
                      color: "#64748b", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
                </div>
                <div style={{ fontSize: 10, color: "#334155", letterSpacing: 1, marginBottom: 14 }}>
                  ADD, EDIT, REMOVE, OR REORDER TECHNICIANS. CHANGES APPLY TO ALL FUTURE REPAIR RECORDS.
                </div>

                {/* Summary bar */}
                {totalRepairsInHistory > 0 && (
                  <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                    {techListDraft.slice(0,5).map(name => {
                      const cnt = repairCountByTech[name] || 0;
                      if (!cnt) return null;
                      return (
                        <div key={name} style={{ display: "flex", alignItems: "center", gap: 5, background: "#0a1828", border: "1px solid #1e3a4a", borderRadius: 20, padding: "2px 9px" }}>
                          <span style={{ fontSize: 10, color: "#94a3b8" }}>{name.split(" ").slice(-1)[0]}</span>
                          <span style={{ fontSize: 10, color: "#f59e0b", fontWeight: 700 }}>{cnt}</span>
                        </div>
                      );
                    })}
                    <div style={{ fontSize: 10, color: "#334155", alignSelf: "center" }}>repairs assigned</div>
                  </div>
                )}

                {/* Add new */}
                <div style={{ marginBottom: 4 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      value={newTechName}
                      onChange={e => setNewTechName(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === "Enter" && newTechName.trim() && !isDupeAdd) {
                          setTechListDraft(prev => [...prev, newTechName.trim()]);
                          setNewTechName("");
                        }
                      }}
                      placeholder="Enter full name and press Enter or Add…"
                      style={{ flex: 1, background: "#040c18", border: `1px solid ${isDupeAdd ? "#f59e0b" : "#1e3a4a"}`, borderRadius: 6, color: "#e2e8f0",
                        padding: "7px 10px", fontSize: 12, fontFamily: "'Courier New', monospace", outline: "none", transition: "border-color .15s" }}
                    />
                    <button className="btn" disabled={!newTechName.trim() || isDupeAdd} onClick={() => {
                      const name = newTechName.trim();
                      if (!name || isDupeAdd) return;
                      setTechListDraft(prev => [...prev, name]);
                      setNewTechName("");
                    }} style={{ background: isDupeAdd ? "#1e293b" : "#4db8e8", color: isDupeAdd ? "#64748b" : "#000", fontWeight: 700, padding: "7px 14px" }}>ADD</button>
                  </div>
                  {isDupeAdd && (
                    <div style={{ fontSize: 10, color: "#f59e0b", marginTop: 4, paddingLeft: 2 }}>⚠ "{newTechName.trim()}" already exists in the list.</div>
                  )}
                </div>

                {/* Search filter */}
                <div style={{ position: "relative", margin: "10px 0 8px" }}>
                  <span style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", fontSize: 11, color: "#334155", pointerEvents: "none" }}>🔍</span>
                  <input
                    value={techSearch}
                    onChange={e => setTechSearch(e.target.value)}
                    placeholder="Filter list…"
                    style={{ width: "100%", background: "#040c18", border: "1px solid #0f2035", borderRadius: 6, color: "#94a3b8",
                      padding: "5px 10px 5px 28px", fontSize: 11, fontFamily: "'Courier New', monospace", outline: "none" }}
                  />
                  {techSearch && <button onClick={() => setTechSearch("")}
                    style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: 12, lineHeight: 1 }}>✕</button>}
                </div>

                {/* List */}
                <div style={{ flex: 1, overflowY: "auto", marginBottom: 14, border: "1px solid #0f2035", borderRadius: 8 }}>
                  {visibleDraft.length === 0 ? (
                    <div style={{ padding: 20, textAlign: "center", color: "#334155", fontSize: 12 }}>
                      {techSearch ? `No match for "${techSearch}"` : "No technicians. Add one above."}
                    </div>
                  ) : visibleDraft.map(({ name, idx }) => {
                    const repairCount = repairCountByTech[name] || 0;
                    return (
                    <div key={idx} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 12px",
                      borderBottom: "1px solid #0a1828",
                      background: editTechIdx === idx ? "#071e30" : idx % 2 === 0 ? "#040c18" : "#060e1c",
                      transition: "background .1s" }}>
                      {/* Up/Down — only show when not searching */}
                      {!techSearch && (
                        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <button onClick={() => {
                            if (idx === 0) return;
                            const d = [...techListDraft]; [d[idx-1], d[idx]] = [d[idx], d[idx-1]]; setTechListDraft(d);
                          }} style={{ background: "none", border: "none", color: idx === 0 ? "#1e3a4a" : "#4db8e8", cursor: idx === 0 ? "default" : "pointer", fontSize: 10, lineHeight: 1, padding: "1px 3px" }}>▲</button>
                          <button onClick={() => {
                            if (idx === techListDraft.length - 1) return;
                            const d = [...techListDraft]; [d[idx], d[idx+1]] = [d[idx+1], d[idx]]; setTechListDraft(d);
                          }} style={{ background: "none", border: "none", color: idx === techListDraft.length - 1 ? "#1e3a4a" : "#4db8e8", cursor: idx === techListDraft.length - 1 ? "default" : "pointer", fontSize: 10, lineHeight: 1, padding: "1px 3px" }}>▼</button>
                        </div>
                      )}

                      {/* Name or inline edit input */}
                      {editTechIdx === idx ? (
                        <div style={{ flex: 1 }}>
                          <input
                            autoFocus
                            value={editTechVal}
                            onChange={e => setEditTechVal(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === "Enter" && editTechVal.trim() && !isDupeEdit) {
                                const d = [...techListDraft]; d[idx] = editTechVal.trim(); setTechListDraft(d);
                                setEditTechIdx(null); setEditTechVal("");
                              } else if (e.key === "Escape") { setEditTechIdx(null); setEditTechVal(""); }
                            }}
                            style={{ width: "100%", background: "#0a1828", border: `1px solid ${isDupeEdit ? "#f59e0b" : "#4db8e8"}`, borderRadius: 5,
                              color: "#e2e8f0", padding: "4px 8px", fontSize: 12, fontFamily: "'Courier New', monospace", outline: "none" }}
                          />
                          {isDupeEdit && <div style={{ fontSize: 9, color: "#f59e0b", marginTop: 2 }}>⚠ Name already in list</div>}
                        </div>
                      ) : (
                        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 12, color: "#cbd5e1" }}>{name}</span>
                          {repairCount > 0 && (
                            <span title={`${repairCount} repair record${repairCount !== 1 ? "s" : ""} assigned`}
                              style={{ background: "#1a2a10", border: "1px solid #22c55e33", borderRadius: 20, padding: "1px 7px",
                                fontSize: 9, color: "#22c55e", fontWeight: 700, whiteSpace: "nowrap" }}>
                              🔧 {repairCount}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Edit / Confirm button */}
                      {editTechIdx === idx ? (
                        <button onClick={() => {
                          if (editTechVal.trim() && !isDupeEdit) {
                            const d = [...techListDraft]; d[idx] = editTechVal.trim(); setTechListDraft(d);
                          }
                          setEditTechIdx(null); setEditTechVal("");
                        }} disabled={isDupeEdit} style={{ background: isDupeEdit ? "#1e293b" : "#0d3020", border: `1px solid ${isDupeEdit ? "#334155" : "#22c55e44"}`, borderRadius: 4, color: isDupeEdit ? "#334155" : "#22c55e",
                          cursor: isDupeEdit ? "not-allowed" : "pointer", fontSize: 11, padding: "2px 8px", fontFamily: "'Courier New', monospace", whiteSpace: "nowrap" }}>✔ OK</button>
                      ) : (
                        <button onClick={() => { setEditTechIdx(idx); setEditTechVal(name); }}
                          style={{ background: "#0d1e30", border: "1px solid #4db8e844", borderRadius: 4, color: "#4db8e8",
                            cursor: "pointer", fontSize: 11, padding: "2px 8px", fontFamily: "'Courier New', monospace" }}>✎</button>
                      )}

                      {/* Delete button — warn if tech has repair records */}
                      <button onClick={async () => {
                        if (repairCount > 0) {
                          const ok = await showConfirm({ title: "Remove Technician", message: `Remove "${name}" from the list?`, detail: `This technician has ${repairCount} repair record${repairCount !== 1 ? "s" : ""} in history. Removing from the list won't delete those records.`, confirmLabel: "Remove Anyway", danger: true });
                          if (!ok) return;
                        }
                        setTechListDraft(prev => prev.filter((_, i) => i !== idx));
                        if (editTechIdx === idx) { setEditTechIdx(null); setEditTechVal(""); }
                      }}
                        style={{ background: "#2d0a0a", border: "1px solid #ef444422", borderRadius: 4, color: "#ef4444",
                          cursor: "pointer", fontSize: 11, padding: "2px 8px", fontFamily: "'Courier New', monospace",
                          opacity: repairCount > 0 ? 1 : 0.7 }}>✕</button>
                    </div>
                    );
                  })}
                </div>

                {/* Footer */}
                <div style={{ display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
                  <button className="btn" onClick={() => { setTechListDraft([...DEFAULT_TECHNICIAN_LIST]); setTechSearch(""); }}
                    style={{ background: "transparent", color: "#64748b", border: "1px solid #1e293b", fontSize: 11 }}>↺ RESET</button>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn" onClick={() => setTechListModalOpen(false)}
                      style={{ background: "transparent", color: "#64748b", border: "1px solid #1e293b" }}>CANCEL</button>
                    <button className="btn" onClick={() => {
                      setTechnicianList(techListDraft);
                      setTechListModalOpen(false);
                      setTechSearch("");
                      showToast("Technician list saved (" + techListDraft.length + " entries)");
                    }} style={{ background: "#22c55e", color: "#000", fontWeight: 700 }}>✔ SAVE LIST</button>
                  </div>
                </div>
              </div>
            </div>
            );
          })()}

          {repairTypeModal && (() => {
            const { type, records } = repairTypeModal;
            const col = REPAIR_TYPE_COLORS[type]?.color || "#64748b";
            const modalTotal = records.reduce((s, r) => s + (parseFloat(r.cost) || 0), 0);
            const cols = [
              { key: "gensetId", label: "GENSET" },
              { key: "date", label: "DATE" },
              { key: "description", label: "DESCRIPTION" },
              { key: "technician", label: "TECHNICIAN" },
              { key: "cost", label: "COST" },
              { key: "status", label: "STATUS" },
            ];
            const sorted = [...records].sort((a, b) => {
              const k = repairTypeModalSort.key;
              let av = a[k] || "";
              let bv = b[k] || "";
              if (k === "cost") { av = parseFloat(av) || 0; bv = parseFloat(bv) || 0; }
              const cmp = av < bv ? -1 : av > bv ? 1 : 0;
              return repairTypeModalSort.asc ? cmp : -cmp;
            });
            const doExport = () => {
              const header = ["Genset", "Date", "Description", "Technician", "Cost", "Status"];
              const rows = sorted.map(r => [r.gensetId, r.date, r.description || "", r.technician || "", r.cost || 0, r.status || ""]);
              const csvRows = [header, ...rows].map(r =>
                r.map(v => String(v == null ? "" : v).replace(/,/g, " ")).join(",")
              );
              const csv = csvRows.join("\n");
              const a = document.createElement("a");
              a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
              a.download = "repairs_" + type.replace(/ /g, "_") + ".csv";
              a.click();
            };
            return (
              <div onClick={() => setRepairTypeModal(null)}
                style={{ position: "fixed", inset: 0, zIndex: 9999, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
                <div onClick={e => e.stopPropagation()}
                  style={{ background: "var(--bg2)", border: "1px solid " + col + "44", borderRadius: 16, width: "100%", maxWidth: 820, maxHeight: "85vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ padding: "18px 24px", borderBottom: "1px solid " + col + "22", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: 9, letterSpacing: 3, color: "var(--muted)", marginBottom: 4 }}>REPAIR TYPE — DETAIL VIEW</div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: col }}>{type}</div>
                      <div style={{ fontSize: 11, color: "var(--dim)", marginTop: 4 }}>
                        {records.length} record{records.length !== 1 ? "s" : ""}
                        {modalTotal > 0 && <span style={{ marginLeft: 12, color: col }}>{"₱" + modalTotal.toLocaleString()}</span>}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn" onClick={doExport}
                        style={{ background: "transparent", color: "#4db8e8", border: "1px solid #4db8e833", fontSize: 10, padding: "5px 12px", fontWeight: 700 }}>EXPORT CSV</button>
                      <button className="btn" onClick={() => setRepairTypeModal(null)}
                        style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)", fontSize: 14, padding: "5px 12px" }}>✕</button>
                    </div>
                  </div>
                  <div style={{ overflowY: "auto", flex: 1 }}>
                    {records.length === 0 ? (
                      <div style={{ textAlign: "center", color: "var(--dim)", fontSize: 13, padding: 40 }}>No records found.</div>
                    ) : (
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                        <thead>
                          <tr style={{ background: "var(--bg3)", position: "sticky", top: 0 }}>
                            {cols.map(c => (
                              <th key={c.key}
                                onClick={() => setRepairTypeModalSort(s => ({ key: c.key, asc: s.key === c.key ? !s.asc : true }))}
                                style={{ padding: "10px 14px", textAlign: "left", color: repairTypeModalSort.key === c.key ? col : "var(--muted)", fontWeight: 700, fontSize: 9, borderBottom: "1px solid var(--border)", cursor: "pointer", userSelect: "none", whiteSpace: "nowrap", letterSpacing: 1 }}>
                                {c.label + " " + (repairTypeModalSort.key === c.key ? (repairTypeModalSort.asc ? "▲" : "▼") : "⇅")}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sorted.map((r, i) => (
                            <tr key={r.id || i}
                              onClick={() => { const u = data.find(d => d.id === r.gensetId); if (u) { setSelected(u); setView("detail"); setRepairTypeModal(null); } }}
                              style={{ borderBottom: "1px solid var(--border)", cursor: "pointer" }}
                              onMouseEnter={e => { e.currentTarget.style.background = "var(--bg3)"; }}
                              onMouseLeave={e => { e.currentTarget.style.background = ""; }}>
                              <td style={{ padding: "10px 14px", color: "var(--accent)", fontWeight: 700 }}>{r.gensetId}</td>
                              <td style={{ padding: "10px 14px", color: "var(--text)", whiteSpace: "nowrap" }}>{r.date}</td>
                              <td style={{ padding: "10px 14px", color: "var(--text)", maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.description || "—"}</td>
                              <td style={{ padding: "10px 14px", color: "var(--dim)" }}>{r.technician || "—"}</td>
                              <td style={{ padding: "10px 14px", color: parseFloat(r.cost) > 0 ? col : "var(--dim)", fontWeight: 600 }}>
                                {parseFloat(r.cost) > 0 ? "₱" + parseFloat(r.cost).toLocaleString() : "—"}
                              </td>
                              <td style={{ padding: "10px 14px" }}>
                                <span style={{ fontSize: 9, fontWeight: 700, padding: "3px 8px", borderRadius: 5,
                                  background: r.status === "Completed" ? "#22c55e22" : r.status === "Pending" ? "#f59e0b22" : "#3b82f622",
                                  color: r.status === "Completed" ? "#22c55e" : r.status === "Pending" ? "#f59e0b" : "#3b82f6" }}>
                                  {r.status || "—"}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                  <div style={{ padding: "10px 24px", borderTop: "1px solid var(--border)", background: "var(--bg3)", fontSize: 10, color: "var(--dim)", textAlign: "right" }}>
                    Click any row to open that unit
                  </div>
                </div>
              </div>
            );
          })()}

          {/* ── kVA CAPACITY RANGE INFO MODAL ── */}
          {kvaInfoModal && (() => {
            const { kvaGroups, data: allData } = kvaInfoModal;
            const totalKva = kvaGroups.reduce((s, g) => s + g.count, 0);
            return (
              <div onClick={() => setKvaInfoModal(null)}
                style={{ position: "fixed", inset: 0, zIndex: 9998, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
                <div onClick={e => e.stopPropagation()}
                  style={{ background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: 16, padding: 0, width: "100%", maxWidth: 740, maxHeight: "88vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg3)" }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "var(--accent)", letterSpacing: 1 }}>⚡ kVA CAPACITY RANGE — UNIT BREAKDOWN</div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 3 }}>{totalKva} units with kVA data · Click a row to open its detail</div>
                    </div>
                    <button className="btn" onClick={() => setKvaInfoModal(null)} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)" }}>✕ CLOSE</button>
                  </div>
                  <div style={{ padding: "12px 24px", borderBottom: "1px solid var(--border)", display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {kvaGroups.map(g => {
                      const pct = totalKva ? (g.count / totalKva * 100).toFixed(0) : 0;
                      return (
                        <div key={g.label} style={{ flex: 1, minWidth: 100, background: "var(--bg3)", border: `1px solid ${g.color}44`, borderRadius: 8, padding: "8px 12px" }}>
                          <div style={{ fontSize: 10, color: g.color, fontWeight: 700, marginBottom: 4 }}>{g.label}</div>
                          <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>{g.count}</div>
                          <div style={{ fontSize: 9, color: "var(--dim)" }}>units · {pct}%</div>
                          <div style={{ height: 3, background: "var(--bg)", borderRadius: 2, marginTop: 6, overflow: "hidden" }}>
                            <div style={{ height: "100%", width: pct + "%", background: g.color, borderRadius: 2 }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ overflowY: "auto", flex: 1 }}>
                    {kvaGroups.filter(g => g.count > 0).map(g => {
                      const units = allData.filter(d => {
                        const kva = parseFloat(d.altKva);
                        return !isNaN(kva) && kva >= g.min && kva < g.max;
                      }).sort((a, b) => parseFloat(b.altKva) - parseFloat(a.altKva));
                      return (
                        <div key={g.label}>
                          <div style={{ padding: "7px 24px", background: `${g.color}18`, borderBottom: `1px solid ${g.color}44`, borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 10, height: 10, borderRadius: 2, background: g.color, flexShrink: 0 }} />
                            <span style={{ fontSize: 11, fontWeight: 700, color: g.color, letterSpacing: 1 }}>{g.label}</span>
                            <span style={{ fontSize: 10, color: "var(--dim)" }}>— {units.length} units</span>
                          </div>
                          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                            <thead>
                              <tr style={{ background: "var(--bg3)" }}>
                                {[["ID","var(--accent)"],["Location","var(--muted)"],["Engine","var(--muted)"],["kVA",""+g.color],["Voltage","var(--muted)"],["Alt. Maker","var(--muted)"],["Run Hrs","var(--muted)"]].map(([h, c]) => (
                                  <th key={h} style={{ padding: "7px 12px", textAlign: "left", color: c, fontWeight: 700, fontSize: 9, letterSpacing: 1, borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {units.map((u, i) => (
                                <tr key={u.id} className="row-hover"
                                  onClick={() => { setSelected(u); setView("detail"); setKvaInfoModal(null); }}
                                  style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "var(--bg2)" : "var(--bg)" }}>
                                  <td style={{ padding: "8px 12px", color: "var(--accent)", fontWeight: 700, whiteSpace: "nowrap" }}>{u.id}</td>
                                  <td style={{ padding: "8px 12px", color: "var(--text)", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.location || "—"}</td>
                                  <td style={{ padding: "8px 12px", color: "var(--muted)", whiteSpace: "nowrap" }}>{u.engineMaker} {u.engineModel}</td>
                                  <td style={{ padding: "8px 12px", color: g.color, fontWeight: 700, whiteSpace: "nowrap" }}>{u.altKva} kVA</td>
                                  <td style={{ padding: "8px 12px", color: "var(--muted)", whiteSpace: "nowrap" }}>{u.altVoltage ? u.altVoltage + "V" : "—"}</td>
                                  <td style={{ padding: "8px 12px", color: "var(--muted)", whiteSpace: "nowrap" }}>{u.altMaker || "—"}</td>
                                  <td style={{ padding: "8px 12px", color: "var(--text)", whiteSpace: "nowrap" }}>{u.runningHours != null ? u.runningHours.toLocaleString() + " hrs" : "—"}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ padding: "8px 24px", borderTop: "1px solid var(--border)", background: "var(--bg3)", fontSize: 9, color: "var(--dim)", textAlign: "right" }}>
                    Click any row to navigate to that unit's detail view
                  </div>
                </div>
              </div>
            );
          })()}

          {/* ── MONTHLY MAINTENANCE COST TREND INFO MODAL ── */}
          {maintTrendModal && (() => {
            const { months, costByMo, countByMo, costByMoType, chartTotal } = maintTrendModal;
            const typeColors = {
              "Preventive Maintenance": "#22c55e",
              "Corrective Repair": "#f59e0b",
              "Emergency Repair": "#ef4444",
              "Overhaul": "#818cf8",
            };
            const peakMonth = months.reduce((best, m) => costByMo[m.key] > costByMo[best.key] ? m : best, months[0]);
            const avgCost = chartTotal > 0 ? (chartTotal / months.length).toFixed(0) : 0;
            const activeMos = months.filter(m => costByMo[m.key] > 0).length;
            return (
              <div onClick={() => setMaintTrendModal(null)}
                style={{ position: "fixed", inset: 0, zIndex: 9998, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
                <div onClick={e => e.stopPropagation()}
                  style={{ background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: 16, padding: 0, width: "100%", maxWidth: 760, maxHeight: "88vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg3)" }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#fb923c", letterSpacing: 1 }}>📊 MONTHLY MAINTENANCE COST TREND — BREAKDOWN</div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 3 }}>Last 12 months · Total: <span style={{ color: "#fb923c", fontWeight: 700 }}>{"₱" + chartTotal.toLocaleString()}</span></div>
                    </div>
                    <button className="btn" onClick={() => setMaintTrendModal(null)} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)" }}>✕ CLOSE</button>
                  </div>
                  <div style={{ padding: "12px 24px", borderBottom: "1px solid var(--border)", display: "flex", gap: 12, flexWrap: "wrap" }}>
                    {[
                      { label: "TOTAL COST", value: "₱" + chartTotal.toLocaleString(), color: "#fb923c" },
                      { label: "AVG / MONTH", value: chartTotal > 0 ? "₱" + parseInt(avgCost).toLocaleString() : "—", color: "#f59e0b" },
                      { label: "ACTIVE MONTHS", value: activeMos + " / 12", color: "#4db8e8" },
                      { label: "PEAK MONTH", value: costByMo[peakMonth?.key] > 0 ? (peakMonth?.label + " ₱" + costByMo[peakMonth.key].toLocaleString()) : "—", color: "#ef4444" },
                    ].map(s => (
                      <div key={s.label} style={{ flex: 1, minWidth: 120, background: "var(--bg3)", borderRadius: 8, padding: "8px 12px", border: `1px solid ${s.color}33` }}>
                        <div style={{ fontSize: 9, color: "var(--dim)", letterSpacing: 1, marginBottom: 4 }}>{s.label}</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.value}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ overflowY: "auto", flex: 1 }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                      <thead>
                        <tr style={{ background: "var(--bg3)", position: "sticky", top: 0, zIndex: 1 }}>
                          {["MONTH", "REPAIRS", "TOTAL COST", "PREVENTIVE", "CORRECTIVE", "EMERGENCY", "OVERHAUL"].map((h, i) => (
                            <th key={h} style={{ padding: "9px 14px", textAlign: i === 0 ? "left" : "right", color: "var(--muted)", fontWeight: 700, fontSize: 9, letterSpacing: 1, borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[...months].reverse().map((m, i) => {
                          const total = costByMo[m.key] || 0;
                          const count = countByMo[m.key] || 0;
                          const types = costByMoType[m.key] || {};
                          const isPeak = m.key === peakMonth?.key && total > 0;
                          return (
                            <tr key={m.key} style={{ borderBottom: "1px solid var(--border)", background: isPeak ? "#fb923c11" : (i % 2 === 0 ? "var(--bg2)" : "var(--bg)") }}>
                              <td style={{ padding: "9px 14px", color: isPeak ? "#fb923c" : "var(--text)", fontWeight: isPeak ? 700 : 400, whiteSpace: "nowrap" }}>
                                {m.label + " " + m.key.slice(0, 4)}
                                {isPeak && <span style={{ marginLeft: 6, fontSize: 9, color: "#ef4444", fontWeight: 700 }}>▲ PEAK</span>}
                              </td>
                              <td style={{ padding: "9px 14px", textAlign: "right", color: count > 0 ? "var(--text)" : "var(--dim)" }}>{count > 0 ? count : "—"}</td>
                              <td style={{ padding: "9px 14px", textAlign: "right", color: total > 0 ? "#fb923c" : "var(--dim)", fontWeight: total > 0 ? 700 : 400 }}>{total > 0 ? "₱" + total.toLocaleString() : "—"}</td>
                              {["Preventive Maintenance","Corrective Repair","Emergency Repair","Overhaul"].map(t => {
                                const v = (types[t] || 0);
                                return <td key={t} style={{ padding: "9px 14px", textAlign: "right", color: v > 0 ? typeColors[t] : "var(--dim)" }}>{v > 0 ? "₱" + v.toLocaleString() : "—"}</td>;
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                      {chartTotal > 0 && (
                        <tfoot>
                          <tr style={{ borderTop: "2px solid var(--border2)", background: "var(--bg3)" }}>
                            <td style={{ padding: "9px 14px", color: "var(--muted)", fontWeight: 700, fontSize: 10 }}>TOTALS</td>
                            <td style={{ padding: "9px 14px", textAlign: "right", color: "var(--text)", fontWeight: 700 }}>{months.reduce((s,m) => s + (countByMo[m.key]||0), 0)}</td>
                            <td style={{ padding: "9px 14px", textAlign: "right", color: "#fb923c", fontWeight: 700 }}>{"₱" + chartTotal.toLocaleString()}</td>
                            {["Preventive Maintenance","Corrective Repair","Emergency Repair","Overhaul"].map(t => {
                              const sum = months.reduce((s,m) => s + ((costByMoType[m.key]||{})[t]||0), 0);
                              return <td key={t} style={{ padding: "9px 14px", textAlign: "right", color: sum > 0 ? typeColors[t] : "var(--dim)", fontWeight: 700 }}>{sum > 0 ? "₱" + sum.toLocaleString() : "—"}</td>;
                            })}
                          </tr>
                        </tfoot>
                      )}
                    </table>
                  </div>
                  <div style={{ padding: "8px 24px", borderTop: "1px solid var(--border)", background: "var(--bg3)", fontSize: 9, color: "var(--dim)", textAlign: "right" }}>
                    Costs sourced from repair records entered in the Repairs tab
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Phase 2: fleet threshold settings */}

          {showConfig && (

            <div onClick={() => setShowConfig(false)} style={{ position: "fixed", inset: 0, zIndex: 9997, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>

              <div onClick={e => e.stopPropagation()} style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 16, padding: 28, width: "100%", maxWidth: 420 }}>

                <div style={{ fontSize: 15, fontWeight: 700, color: "var(--accent)", letterSpacing: 1, marginBottom: 6 }}>FLEET THRESHOLD SETTINGS</div>

                <p style={{ fontSize: 11, color: "var(--muted)", marginBottom: 16 }}>Running-hours bands used by Dashboard, PM and Analytics. Applies immediately and is saved in this browser.</p>

                {([["low", "Low threshold (hrs)"], ["medium", "High threshold (hrs)"], ["high", "Critical threshold (hrs)"], ["overhaulCost", "Est. overhaul cost per unit (PHP)"]]).map(([k, lab]) => (

                  <div key={k} style={{ marginBottom: 12 }}>

                    <label style={labelStyle}>{lab}</label>

                    <input type="number" value={cfgDraft[k]} onChange={e => setCfgDraft(f => ({ ...f, [k]: e.target.value }))} style={inputStyle} />

                  </div>

                ))}

                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 6 }}>

                  <button className="btn" onClick={saveConfig} style={{ background: "#052e16", color: "#22c55e" }}>SAVE SETTINGS</button>

                  <button className="btn" onClick={() => setShowConfig(false)} style={{ background: "transparent", color: "var(--muted)" }}>CANCEL</button>

                </div>

              </div>

            </div>

          )}


          {/* Bulk Hours Update Modal */}
          {bulkMode && (
            <div style={{ position: "fixed", inset: 0, zIndex: 9997, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
              <div style={{ background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: 16, padding: 28, width: "100%", maxWidth: 760, maxHeight: "85vh", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "var(--accent)", letterSpacing: 1 }}>📋 BULK METER READING UPDATE</div>
                    <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 3 }}>Enter current running hours for multiple units at once</div>
                  </div>
                  <button className="btn" onClick={() => { setBulkMode(false); setBulkReadings({}); }} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)" }}>✕ CLOSE</button>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={labelStyle}>Reading Date</label>
                  <input type="date" value={bulkReadings._date || new Date().toISOString().split("T")[0]}
                    onChange={e => setBulkReadings(p => ({...p, _date: e.target.value}))}
                    style={{ ...inputStyle, width: 180 }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 10, marginBottom: 20 }}>
                  {data.filter(d => d.runningHours !== null).sort((a,b) => a.id.localeCompare(b.id)).map(d => (
                    <div key={d.id} style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 12px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ color: "var(--accent)", fontWeight: 700, fontSize: 12 }}>{d.id}</span>
                        <span style={{ fontSize: 10, color: "var(--muted)" }}>was: {d.runningHours?.toLocaleString()}</span>
                      </div>
                      <input type="number" placeholder={d.runningHours?.toString()}
                        value={bulkReadings[d.id] || ""}
                        onChange={e => setBulkReadings(p => ({...p, [d.id]: e.target.value}))}
                        style={{ ...inputStyle, fontSize: 12, padding: "5px 8px" }} />
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="btn" onClick={saveBulkReadings}
                    style={{ background: "var(--accent)", color: "#000", fontWeight: 700, padding: "10px 20px" }}>
                    ✔ SAVE {Object.keys(bulkReadings).filter(k => k !== "_date" && bulkReadings[k]).length} READINGS
                  </button>
                  <button className="btn" onClick={() => { setBulkMode(false); setBulkReadings({}); }}
                    style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)", padding: "10px 20px" }}>CANCEL</button>
                </div>
              </div>
            </div>
          )}

          {/* Header */}
          <div className="app-topbar" style={{ background: "#0d3f5f", borderBottom: "2px solid var(--gold)", padding: "12px 24px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <div style={{ width: 32, height: 32, borderRadius: 6, background: "linear-gradient(135deg,#f5c518,#e6a800)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚡</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: 1, color: "var(--gold)" }}>GENSET DATABASE</div>
              <div style={{ fontSize: 11, color: "#475569", letterSpacing: 2 }}>GENERATOR ASSET MANAGEMENT SYSTEM</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              {currentUser && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted)" }}>
                  <span style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 20, padding: "4px 12px" }}>{currentUser.name} - {currentUser.role}</span>
                  <button className="btn" onClick={doPilotLogout} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)", padding: "4px 10px" }}>SWITCH USER</button>
                </div>
              )}
              {[["dashboard","⬡ DASHBOARD"],["units","⊞ UNITS"],["repairs","🔧 REPAIRS"],["pm","📅 PM SCHEDULE"],["audit","AUDIT LOG"],["sites","SITES"],["quality","DATA QUALITY"],["spares","SPARES"],["rup","📦 RUP"]].map(([v, label]) => (
                <button key={v} className="btn" onClick={() => setView(v === "units" ? listLayout : v)}
                  style={{ background: (v === "units" ? (view === "table" || view === "cards") : view === v) ? "#1e3a4a" : "transparent", color: (v === "units" ? (view === "table" || view === "cards") : view === v) ? "#4db8e8" : "#64748b", border: (v === "units" ? (view === "table" || view === "cards") : view === v) ? "1px solid #38bdf8" : "1px solid #1e293b", position: "relative" }}>
                  {label}
                  {v === "spares" && spares.filter(s => (parseInt(s.qty, 10) || 0) <= (parseInt(s.min, 10) || 0)).length > 0 && (
                    <span style={{ position: "absolute", top: -6, right: -6, background: "#f59e0b", color: "#000", borderRadius: "50%", width: 16, height: 16, fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{spares.filter(s => (parseInt(s.qty, 10) || 0) <= (parseInt(s.min, 10) || 0)).length}</span>
                  )}
                  {v === "pm" && overdueCount > 0 && (
                    <span style={{ position: "absolute", top: -6, right: -6, background: "#ef4444", color: "#fff", borderRadius: "50%", width: 16, height: 16, fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{overdueCount}</span>
                  )}
                </button>
              ))}
              <button className="btn" onClick={() => setDensity(d => d === "compact" ? "comfortable" : "compact")} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)" }} title="Toggle compact/comfortable density">{density === "compact" ? "COMFORTABLE" : "COMPACT"}</button>
              <button className="btn" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}
                style={{
                  background: theme === "light" ? "var(--accent)" : "var(--bg3)",
                  color: theme === "light" ? "var(--bg)" : "var(--text)",
                  border: "1px solid var(--border2)",
                  fontSize: 14,
                  fontWeight: 700,
                  padding: "8px 12px",
                  transition: "all 0.2s ease"
                }}
                title="Toggle dark/light theme">
                {theme === "dark" ? "☀ LIGHT" : "🌙 DARK"}
              </button>
              {!readOnly && <button className="btn" onClick={() => setBulkMode(true)}
                style={{ background: "transparent", color: "#64748b", border: "1px solid #1e293b" }} title="Bulk meter reading update">📋 BULK UPDATE</button>}
              {/* Reports menu — Status Report / Master List / PM Schedule Report combined */}
              <div style={{ position: "relative" }}>
                <button className="btn" onClick={() => setShowReportsMenu(v => !v)}
                  style={{ background: "#0f2a1f", color: "#34d399", border: "1px solid #34d399", fontWeight: 700 }}
                  title="Print reports">🖨 REPORTS ▾</button>
                {showReportsMenu && (
                  <>
                    <div onClick={() => setShowReportsMenu(false)} style={{ position: "fixed", inset: 0, zIndex: 998 }} />
                    <div className="side-menu" style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, zIndex: 999, minWidth: 290, background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: 8, boxShadow: "0 8px 24px rgba(0,0,0,0.45)", overflow: "hidden" }}>
                      <button className="btn" onClick={() => { setShowReportsMenu(false); printBoardPack(); }}

                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "#f5c518", border: "none", borderRadius: 0, padding: "10px 14px", fontSize: 12, fontWeight: 700 }}

                        title="One-page executive board pack from live data">

                        Board Pack (executive summary)

                        <div style={{ fontSize: 10, fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>KPIs, critical units, PM exposure, costs, decisions sought</div>

                      </button>
                      <button className="btn" onClick={() => { setShowReportsMenu(false); printStatusReport(); }}
                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "#34d399", border: "none", borderRadius: 0, padding: "10px 14px", fontSize: 12, fontWeight: 700 }}
                        title="Tabulated view of all units with status, location, inspection, job order and latest PM service">
                        📋 Generator Status Report
                        <div style={{ fontSize: 10, fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>Status, location, inspection, JO, latest PM, remarks</div>
                      </button>
                      <button className="btn" onClick={() => { setShowReportsMenu(false); printGensetList(); }}
                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "var(--text)", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "10px 14px", fontSize: 12 }}
                        title="Print / export master genset list as PDF">
                        📄 Master Genset List
                        <div style={{ fontSize: 10, fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>Engine and alternator specifications, running hours</div>
                      </button>
                      <button className="btn" onClick={() => { setShowReportsMenu(false); printPmReport(); }}
                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "var(--text)", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "10px 14px", fontSize: 12 }}
                        title="Preventive maintenance schedule report, sorted by urgency">
                        📅 PM Schedule Report
                        <div style={{ fontSize: 10, fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>Preventive maintenance status, sorted by urgency</div>
                      </button>
                      <button className="btn" onClick={() => { setShowReportsMenu(false); printDailyDigest(); }}

                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "#34d399", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "10px 14px", fontSize: 12 }}

                        title="Today's action list: overdue PM, missing readings, critical units">

                        Daily Digest (print)

                        <div style={{ fontSize: 10, fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>Overdue PM, missing readings, critical + under-repair units</div>

                      </button>

                      <button className="btn" onClick={() => { setShowReportsMenu(false); setCfgDraft({ low: HOUR_THRESHOLDS.low, medium: HOUR_THRESHOLDS.medium, high: HOUR_THRESHOLDS.high, overhaulCost: ((JSON.parse(localStorage.getItem("ppcwd_config") || "{}").overhaulCost) || 200000) }); setShowConfig(true); }}

                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "#34d399", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "10px 14px", fontSize: 12 }}

                        title="Fleet running-hours thresholds (Low / High / Critical)">

                        Threshold Settings

                        <div style={{ fontSize: 10, fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>Running-hours bands: Low / High / Critical</div>

                      </button>
                      <button className="btn" onClick={() => { setShowReportsMenu(false); printVerificationWorksheet(); }}

                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "#34d399", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "10px 14px", fontSize: 12 }}

                        title="Printable blank verification worksheet for site rounds">

                        Physical Verification Worksheet

                        <div style={{ fontSize: 10, fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>All units with blank columns to confirm location, hours, serial, status</div>

                      </button>
                      <button className="btn" onClick={() => { setShowReportsMenu(false); printOverhaulReport(); }}
                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "#34d399", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "10px 14px", fontSize: 12 }}
                        title="Costed overhaul planning report for the Board">
                        Overhaul Planning Report
                        <div style={{ fontSize: 10, fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>Critical + watchlist units with reserve estimate</div>
                      </button>
                      <button className="btn" onClick={() => { setShowReportsMenu(false); printQrLabels(); }}
                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "var(--text)", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "10px 14px", fontSize: 12 }}
                        title="Printable QR code labels for every generator">
                        🏷 QR Labels (all units)
                        <div style={{ fontSize: 10, fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>One printable QR label per generator: ID and location</div>
                      </button>
                    </div>
                  </>
                )}
              </div>
              {/* Backup menu — Export HTML / Export JSON / Import combined */}
              <span onClick={() => setShowBackupMenu(true)} title="Click to back up now"
                style={{ fontSize: 10, color: backupColor, whiteSpace: "nowrap", cursor: "pointer", fontWeight: backupColor === "var(--muted)" ? 400 : 700, letterSpacing: 0.3 }}>
                {(backupAgeDays === null || backupAgeDays > 14) ? "⚠ " : ""}{backupLabel}
              </span>
              <div style={{ position: "relative" }}>
                <button className="btn" onClick={() => setShowBackupMenu(v => !v)}
                  style={{ background: "#0d2a1a", color: "#22c55e", border: "1px solid #22c55e44", fontWeight: 700 }}
                  title="Save a backup of the app and data, or import a backup">💾 BACKUP ▾</button>
                {showBackupMenu && (
                  <>
                    <div onClick={() => setShowBackupMenu(false)} style={{ position: "fixed", inset: 0, zIndex: 998 }} />
                    <div className="side-menu" style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, zIndex: 999, minWidth: 320, background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: 8, boxShadow: "0 8px 24px rgba(0,0,0,0.45)", overflow: "hidden" }}>
                      <div style={{ padding: "10px 14px 4px", fontSize: 10, fontWeight: 800, letterSpacing: 1.5, color: "#f5c518", background: "var(--bg3)" }}>BACKUP - SAVE</div>
                      <button className="btn" onClick={() => { setShowBackupMenu(false); exportAsJSON(); }}
                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "var(--text)", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "11px 14px", fontSize: 12 }}
                        title="Export data as JSON backup file">⬇ Save data only (JSON)</button>
                      <button className="btn" onClick={() => { setShowBackupMenu(false); exportForPhone(); }}
                        style={{ display: "block", width: "100%", textAlign: "left", background: "transparent", color: "var(--text)", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "11px 14px", fontSize: 12 }}
                        title="Create the light, fast phone version of this dashboard (PM records + repair history)">📱 Export for phone</button>
                      {!readOnly && (<div style={{ padding: "10px 14px 4px", fontSize: 10, fontWeight: 700, color: "var(--muted)", background: "var(--bg3)" }}>PORTABLE HTML EXPORT RETURNS WITH THE SERVED APP</div>)}
                      <div style={{ padding: "10px 14px 4px", fontSize: 10, fontWeight: 800, letterSpacing: 1.5, color: "#f5c518", background: "var(--bg3)", borderTop: "1px solid var(--border)" }}>IMPORT / RESTORE</div>
                      {readOnly && (<div style={{ padding: "8px 14px 12px", fontSize: 11, color: "var(--muted)" }}>Sign in as Admin (SWITCH USER) to import or restore data. Backups above remain available.</div>)}
                      {!readOnly && <label className="btn" style={{ display: "block", width: "100%", boxSizing: "border-box", textAlign: "left", background: "transparent", color: "var(--text)", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "11px 14px", fontSize: 12, cursor: "pointer" }} title="Import data from JSON backup">
                        ⬆ Import data (JSON)<input type="file" accept=".json,application/json,text/plain" style={{ display: "none" }} onChange={e => { const inp = e.target; const f = inp.files && inp.files[0]; setShowBackupMenu(false); if (f) importData(f, () => { inp.value = ""; }); else inp.value = ""; }} />
                      </label>}
                      {!readOnly && <label className="btn" style={{ display: "block", width: "100%", boxSizing: "border-box", textAlign: "left", background: "transparent", color: "var(--text)", border: "none", borderTop: "1px solid var(--border)", borderRadius: 0, padding: "11px 14px", fontSize: 12, cursor: "pointer" }} title="Merge PM / repair / hours entries logged on the phone (nothing is overwritten)">
                        📥 Import phone entries<input type="file" accept=".json,application/json,text/plain" style={{ display: "none" }} onChange={e => { const inp = e.target; const f = inp.files && inp.files[0]; setShowBackupMenu(false); if (f) importPhoneEntries(f, () => { inp.value = ""; }); else inp.value = ""; }} />
                      </label>}
                    </div>
                  </>
                )}
              </div>
              {!readOnly && <button className="btn" onClick={openAdd} style={{ background: "#4db8e8", color: "#000" }}>+ ADD UNIT</button>}
            </div>
          </div>

          <div className="app-main" style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>

          {/* ⚠ Overdue PM Alert Banner */}
          {/* PM alerts: shown by the red banner below and the badge on the PM SCHEDULE tab (bell + panel removed as redundant) */}

          {overdueCount > 0 && (view === "table" || view === "cards" || view === "pm") && (
            <div onClick={() => setView("pm")} style={{ padding: "10px 24px", background: "#1a0505", borderBottom: "2px solid #ef4444", cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 16 }}>🚨</span>
              <div>
                <span style={{ color: "#ef4444", fontWeight: 700, fontSize: 13 }}>{overdueCount} unit{overdueCount > 1 ? "s" : ""} OVERDUE or DUE SOON for Preventive Maintenance</span>
                <span style={{ color: "#64748b", fontSize: 11, marginLeft: 10 }}>— Click to view PM Schedule →</span>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                {pmSummary.filter(d => d.pmStatus?.urgent).slice(0, 4).map(d => (
                  <span key={d.id} style={{ background: d.pmStatus.bg, color: d.pmStatus.color, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700 }}>{d.id}</span>
                ))}
                {overdueCount > 4 && <span style={{ color: "#ef4444", fontSize: 10 }}>+{overdueCount - 4} more</span>}
              </div>
            </div>
          )}

          {/* 🔧 Under Repair Banner — expandable with scroll */}
          {stats.underRepair > 0 && (view === "table" || view === "cards") && (
            <div style={{ background: "#130404", borderBottom: "2px solid #ef444466" }}>
              {/* Header row */}
              <div style={{ padding: "9px 24px", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 15 }}>🔧</span>
                <div>
                  <span style={{ color: "#ef4444", fontWeight: 700, fontSize: 12 }}>
                    {stats.underRepair} unit{stats.underRepair > 1 ? "s" : ""} currently UNDER REPAIR
                  </span>
                  <span style={{ color: "#64748b", fontSize: 11, marginLeft: 10 }}>
                    — sorted by ID
                  </span>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
                  <button className="btn"
                    onClick={() => { setFilterUnitStatus("Under Repair"); setSortKey("_unitStatus"); setSortAsc(true); }}
                    style={{ background: "transparent", color: "#ef4444", border: "1px solid #ef444444", fontSize: 10, padding: "3px 10px" }}>
                    FILTER TABLE →
                  </button>
                  <button className="btn"
                    onClick={() => setRepairBannerOpen(o => !o)}
                    style={{ background: "transparent", color: repairBannerOpen ? "#ef4444" : "#64748b", border: `1px solid ${repairBannerOpen ? "#ef444466" : "#1e293b"}`, fontSize: 10, padding: "3px 10px" }}>
                    {repairBannerOpen ? "▲ COLLAPSE" : "▼ SHOW ALL"}
                  </button>
                </div>
              </div>
              {/* Scrollable unit list */}
              {repairBannerOpen && (
                <div style={{ borderTop: "1px solid #ef444422" }}>
                  <div style={{
                    overflowY: "auto",
                    maxHeight: "160px",
                    padding: "8px 24px 10px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    scrollbarWidth: "thin",
                    scrollbarColor: "#3b0a0a #130404",
                  }}>
                    {[...data]
                      .filter(d => d.status === "Under Repair")
                      .sort((a, b) => a.id.localeCompare(b.id))
                      .map(d => (
                        <span
                          key={d.id}
                          onClick={() => setSelected(d)}
                          title={d.location || d.id}
                          style={{
                            background: "#2a0606",
                            color: "#ef4444",
                            border: "1px solid #ef444455",
                            padding: "4px 10px",
                            borderRadius: 4,
                            fontSize: 11,
                            fontWeight: 700,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            whiteSpace: "nowrap",
                          }}
                          onMouseEnter={e => e.currentTarget.style.background = "#3b0a0a"}
                          onMouseLeave={e => e.currentTarget.style.background = "#2a0606"}
                        >
                          🔧 {d.id}
                          {d.location && <span style={{ color: "#64748b", fontSize: 9, fontWeight: 400 }}>· {d.location.length > 18 ? d.location.slice(0, 18) + "…" : d.location}</span>}
                        </span>
                      ))
                    }
                  </div>
                  <div style={{ padding: "3px 24px 8px", fontSize: 9, color: "#ef444455", letterSpacing: 1.5 }}>
                    ↑↓ SCROLL TO SEE ALL · CLICK ANY UNIT TO OPEN DETAILS
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 📍 Location Filter Active Banner */}
          {filterLocation !== "ALL" && (view === "table" || view === "cards") && (
            <div style={{ padding:"7px 24px", background:"#060f1c", borderBottom:"2px solid #4db8e866", display:"flex", alignItems:"center", gap:10, fontSize:12 }}>
              <span style={{ fontSize:14 }}>📍</span>
              <span style={{ color:"#4db8e8", fontWeight:700 }}>Location filter active:</span>
              <strong style={{ color:"#e2e8f0" }}>{filterLocation}</strong>
              <span style={{ color:"#475569" }}>— showing {filtered.length} unit{filtered.length!==1?"s":""}</span>
              <button onClick={() => setFilterLocation("ALL")}
                style={{ marginLeft:"auto", background:"none", border:"1px solid #1e3a5f", borderRadius:4, padding:"2px 10px", color:"#64748b", cursor:"pointer", fontSize:11 }}>
                ✕ Clear filter
              </button>
            </div>
          )}

          {/* ⛽ Fuel Filter Active Banner */}
          {filterFuelSpec !== "ALL" && (view === "table" || view === "cards") && (
            <div style={{ padding: "9px 24px", background: "#0d0900", borderBottom: "2px solid #f59e0b66", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 15 }}>⛽</span>
              <div>
                <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: 12 }}>
                  {filterFuelSpec === "missing"
                    ? `Showing ${filtered.length} unit${filtered.length !== 1 ? "s" : ""} with MISSING fuel specs`
                    : `Showing ${filtered.length} unit${filtered.length !== 1 ? "s" : ""} with COMPLETE fuel specs`}
                </span>
                <span style={{ color: "#64748b", fontSize: 11, marginLeft: 10 }}>
                  {filterFuelSpec === "missing" ? "— Open each unit's ✎ EDIT tab to add specs" : "— Fuel data is populated"}
                </span>
              </div>
              <button className="btn" onClick={() => setFilterFuelSpec("ALL")}
                style={{ marginLeft: "auto", background: "transparent", color: "#f59e0b", border: "1px solid #f59e0b44", fontSize: 10, padding: "3px 10px" }}>
                ✕ CLEAR FILTER
              </button>
            </div>
          )}

          {/* Filters */}
          {(view === "table" || view === "cards") && (
            <div style={{ padding: "12px 24px", background: "var(--bg2)", borderBottom: "1px solid var(--border)", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <input id="main-search" value={search} onChange={e => { setSearch(e.target.value); }} placeholder="Search any field...  [ / ]" style={{ ...inputStyle, width: 220 }} />
              {[
                { val: filterMaker, set: v => { setFilterMaker(v); }, opts: makers, label: "Engine Maker" },
                { val: filterVoltage, set: v => { setFilterVoltage(v); }, opts: voltages, label: "Voltage" },
                { val: filterStatus, set: v => { setFilterStatus(v); }, opts: ["ALL","Low","Moderate","High","Critical","No Data"], label: "Hour Status", allLabel: "All Hour Statuses" },
              ].map(f => (
                <select key={f.label} value={f.val} onChange={e => f.set(e.target.value)} style={{ ...inputStyle, width: 150 }}>
                  {f.opts.map(o => <option key={o} value={o}>{o === "ALL" ? (f.allLabel || `All ${f.label}s`) : (f.label === "Voltage" ? o + "V" : o)}</option>)}
                </select>
              ))}
              {/* Unit operational status filter */}
              <select value={filterUnitStatus} onChange={e => { setFilterUnitStatus(e.target.value); }}
                style={{ ...inputStyle, width: 155,
                  color: filterUnitStatus === "Under Repair" ? "#ef4444" : filterUnitStatus === "Operational" ? "#22c55e" : filterUnitStatus === "Standby" ? "#f59e0b" : "var(--text)",
                  borderColor: filterUnitStatus !== "ALL" ? "currentColor" : "var(--border2)",
                  fontWeight: filterUnitStatus !== "ALL" ? 700 : 400
                }}>
                <option value="ALL">All Unit Statuses</option>
                <option value="Operational">● Operational</option>
                <option value="Under Repair">🔧 Under Repair</option>
                <option value="Standby">◌ Standby</option>
                <option value="Decommissioned">✕ Decommissioned</option>
              </select>
              {/* Fuel spec filter */}
              <select value={filterFuelSpec} onChange={e => setFilterFuelSpec(e.target.value)}
                style={{ ...inputStyle, width: 155,
                  color: filterFuelSpec === "missing" ? "#f59e0b" : filterFuelSpec === "complete" ? "#22c55e" : "var(--text)",
                  borderColor: filterFuelSpec !== "ALL" ? "currentColor" : "var(--border2)",
                  fontWeight: filterFuelSpec !== "ALL" ? 700 : 400
                }}>
                <option value="ALL">All Fuel Specs</option>
                <option value="missing">⚠ Missing Fuel Data</option>
                <option value="complete">✓ Fuel Data Complete</option>
              </select>
              {/* Location filter */}
              <select value={filterLocation} onChange={e => setFilterLocation(e.target.value)}
                style={{ ...inputStyle, width: 200,
                  color: filterLocation !== "ALL" ? "#4db8e8" : "var(--text)",
                  borderColor: filterLocation !== "ALL" ? "#4db8e8" : "var(--border2)",
                  fontWeight: filterLocation !== "ALL" ? 700 : 400
                }}>
                <option value="ALL">📍 All Locations</option>
                {locations.filter(l => l !== "ALL").map(loc => (
                  <option key={loc} value={loc}>📍 {loc.length > 28 ? loc.slice(0,26)+"…" : loc}</option>
                ))}
              </select>

              {/* Quick sort button for Under Repair */}
              <button className="btn"
                onClick={() => {
                  if (sortKey === "_unitStatus") {
                    setSortKey("id"); setSortAsc(true); setFilterUnitStatus("ALL");
                  } else {
                    setSortKey("_unitStatus"); setSortAsc(true);
                    setFilterUnitStatus("ALL");
                  }
                }}
                title="Sort by unit status — floats Under Repair to top"
                style={{
                  background: sortKey === "_unitStatus" ? "#3b0a0a" : "transparent",
                  color: sortKey === "_unitStatus" ? "#ef4444" : "#64748b",
                  border: `1px solid ${sortKey === "_unitStatus" ? "#ef4444" : "#1e293b"}`,
                  fontWeight: sortKey === "_unitStatus" ? 700 : 400
                }}>
                🔧 {sortKey === "_unitStatus" ? "▲ REPAIR FIRST" : "SORT: REPAIR"}
              </button>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14, fontSize: 12, color: "#475569" }}>
                <span>
                Showing <span style={{ color: "#4db8e8" }}>{filtered.length}</span> of {data.length} units
                {Object.keys(rupRecords).length > 0 && (
                  <span onClick={() => setView("rup")} title="Gensets returned as unserviceable are kept in the RUP registry and are not counted here"
                    style={{ marginLeft: 8, color: "var(--dim)", cursor: "pointer", textDecoration: "underline dotted" }}>· RUP units not counted ↗</span>
                )}
                {stats.underRepair > 0 && (
                  <span style={{ marginLeft: 8, color: "#ef4444", fontWeight: 700 }}>· {stats.underRepair} under repair</span>
                )}
                <span style={{ marginLeft: 8, color: "#fb923c", fontWeight: 700 }}>&middot; {stats.critical} critical hrs &middot; {stats.makers} makers</span>
                </span>
              </div>
              {(search || filterMaker !== "ALL" || filterVoltage !== "ALL" || filterStatus !== "ALL" || filterUnitStatus !== "ALL" || filterFuelSpec !== "ALL" || filterLocation !== "ALL") && (
                <button className="btn" onClick={() => { setSearch(""); setFilterMaker("ALL"); setFilterVoltage("ALL"); setFilterStatus("ALL"); setFilterUnitStatus("ALL"); setFilterFuelSpec("ALL"); setFilterLocation("ALL"); }}
                  style={{ background: "transparent", color: "#64748b", border: "1px solid #1e293b" }}>✕ CLEAR</button>
              )}
            </div>
          )}

          <div style={{ padding: "24px", animation: "fadeIn .3s ease", flex: 1, overflowY: "auto", minHeight: 0 }}>

            {/* TABLE */}
            {view === "table" && (
              <>
                <div className="scroll-wrap" ref={scrollOverflowRef} style={{ borderRadius: 8, border: "1px solid #0f2035" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                    <thead>
                      <tr style={{ background: "#040810", borderBottom: "1px solid #0f2035" }}>
                        {COLS.map(c => (
                          <th key={c.key} onClick={() => handleSort(c.key)} style={{ padding: "10px 14px", textAlign: "left", color: sortKey === c.key ? "#4db8e8" : "#475569", letterSpacing: 1, fontSize: 10, cursor: "pointer", whiteSpace: "nowrap", userSelect: "none" }}>
                            {c.label} {sortKey === c.key ? (sortAsc ? "↑" : "↓") : ""}
                          </th>
                        ))}
                        <th style={{ padding: "10px 14px", color: "#475569", fontSize: 10 }}>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row, i) => {
                        const st = getHourStatus(row.runningHours);
                        const isUnderRepair = row.status === "Under Repair";
                        const isStandby = row.status === "Standby";
                        return (
                          <tr key={row.id} className="row-hover" onClick={(e) => handleRowClick(e, row)}
                            style={{
                              borderBottom: "1px solid var(--border)",
                              background: isUnderRepair
                                ? (i % 2 === 0 ? "#110404" : "#160505")
                                : (i % 2 === 0 ? "var(--bg)" : "var(--bg2)"),
                              borderLeft: isUnderRepair ? "3px solid #ef4444" : isStandby ? "3px solid #f59e0b" : "3px solid transparent",
                            }}>
                            <td style={{ padding: "10px 14px", color: "var(--accent)", fontWeight: 700 }}>{row.id}</td>
                            <td style={{ padding: "10px 14px", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.location}</td>
                            <td style={{ padding: "10px 14px" }}>{row.engineMaker}</td>
                            <td style={{ padding: "10px 14px", color: "#94a3b8" }}>{row.engineModel}</td>
                            <td style={{ padding: "10px 14px", color: "var(--muted)" }}>{row.engineSerial}</td>
                            <td style={{ padding: "10px 14px" }}>{React.createElement(VoltageDisplay, { voltage: row.altVoltage })}</td>
                            <td style={{ padding: "10px 14px" }}>{row.altKva ? row.altKva + " kVA" : "—"}</td>
                            <td style={{ padding: "10px 14px", color: "#94a3b8" }}>{row.altMaker || "—"}</td>
                            <td style={{ padding: "10px 14px" }}>
                              <span title="Open the unit to log a dated running-hours reading" style={{ background: st.bg, color: st.color, padding: "3px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>
                                {row.runningHours !== null ? row.runningHours.toLocaleString() : "-"}
                              </span>
                            </td>
                            <td style={{ padding: "10px 14px" }}>
                              <StatusBadge status={row.status} />
                            </td>
                            <td style={{ padding: "10px 14px" }}>
                              {(() => {
                                const pm = getPmStatus(row.id, row.runningHours);
                                if (!pm) {
                                  // Flag high-hours units with no PM schedule as a risk (skip decommissioned and under-repair units)
                                  if (row.runningHours !== null && row.runningHours >= HOUR_THRESHOLDS.low && row.status !== "Decommissioned" && row.status !== "Under Repair") {
                                    return (
                                      <span title="High-hours unit with no PM schedule — click to set one"
                                        onClick={e => { e.stopPropagation(); setSelected(row); openPmForm(row.id); setView("detail"); }}
                                        style={{ background: "#1a1000", color: "#f59e0b88", border: "1px solid #f59e0b33",
                                          padding: "2px 7px", borderRadius: 4, fontSize: 10, fontWeight: 600,
                                          whiteSpace: "nowrap", cursor: "pointer" }}>
                                        ⚠ SET PM
                                      </span>
                                    );
                                  }
                                  return <span style={{ color: "var(--dim)", fontSize: 10 }}>—</span>;
                                }
                                return (
                                  <span style={{ background: pm.bg, color: pm.color, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700, whiteSpace: "nowrap" }}>
                                    {pm.label === "OVERDUE" ? "⚠ OVERDUE" : pm.label === "DUE SOON" ? `⏱ ${Math.abs(pm.hoursRemaining).toFixed(0)}h` : `✓ ${pm.hoursRemaining.toFixed(0)}h`}
                                  </span>
                                );
                              })()}
                            </td>
                            <td style={{ padding: "10px 14px" }}>
                              {(() => {
                                const cnt = (repairHistory[row.id] || []).length;
                                return cnt > 0
                                  ? <span style={{ background: "#1a2a3a", color: "#f5c518", border: "1px solid #f5c51844", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 700 }}>🔧 {cnt}</span>
                                  : <span style={{ color: "var(--dim)", fontSize: 11 }}>—</span>;
                              })()}
                            </td>
                            <td style={{ padding: "10px 14px" }} onClick={e => e.stopPropagation()}>
                              <div style={{ display: "flex", gap: 6 }}>
                                {!readOnly && <button className="btn" onClick={() => openEdit(row)} style={{ background: "#1e3a4a", color: "#4db8e8", padding: "4px 10px" }}>✎</button>}
                                {!readOnly && <button className="btn" onClick={() => deleteRecord(row.id)} style={{ background: "#2d0a0a", color: "#ef4444", padding: "4px 10px" }}>✕</button>}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

              </>
            )}

            {/* CARDS */}
            {view === "cards" && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
                {filtered.map(row => {
                  const st = getHourStatus(row.runningHours);
                  const isUnderRepair = row.status === "Under Repair";
                  const isStandby = row.status === "Standby";
                  const unitStatus = row.status || "Operational";
                  const unitColor = STATUS_COLORS[unitStatus] || "#22c55e";
                  return (
                    <div key={row.id} onClick={() => openDetail(row)} className="row-hover"
                      style={{
                        background: isUnderRepair ? "#130404" : "#040810",
                        border: `2px solid ${isUnderRepair ? "#ef444455" : isStandby ? "#f59e0b33" : st.color + "22"}`,
                        borderRadius: 10, padding: 16, cursor: "pointer",
                        position: "relative", overflow: "hidden"
                      }}>
                      {/* Under Repair banner stripe */}
                      {isUnderRepair && (
                        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg,#ef4444,#f87171)" }} />
                      )}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                        <span style={{ color: "#38bdf8", fontWeight: 700, fontSize: 14 }}>{row.id}</span>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                          {/* Unit operational status — prominent */}
                          <StatusBadge status={unitStatus} />
                          {/* Hour status */}
                          <span style={{ background: st.bg, color: st.color, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 600 }}>{st.label}</span>
                        </div>
                      </div>
                      <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 8 }}>{row.location}</div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                        {[["Engine", row.engineMaker], ["Model", row.engineModel], ["Voltage", row.altVoltage], ["kVA", row.altKva || "—"]].map(([k, v]) => (
                          <div key={k}>
                            <div style={{ fontSize: 9, color: "#475569", letterSpacing: 1 }}>{k}</div>
                            <div style={{ fontSize: 12 }}>
                              {k === "Voltage"
                                ? React.createElement(VoltageDisplay, { voltage: v })
                                : (v || "—")}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginTop: 12, borderTop: `1px solid ${isUnderRepair ? "#ef444422" : "#0f2035"}`, paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 10, color: "#475569" }}>RUNNING HOURS</span>
                        <span style={{ color: st.color, fontWeight: 700, fontSize: 16 }}>{row.runningHours !== null ? row.runningHours.toLocaleString() : "—"}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ══════════════════════════════════════════════════
                DASHBOARD VIEW
            ══════════════════════════════════════════════════ */}
            {view === "dashboard" && (() => {
              const now = new Date();

              // ── Fleet status counts ──
              const effectiveStatus = d => d.status || "Operational";
              const nOp    = data.filter(d => effectiveStatus(d) === "Operational").length;
              const nRep   = data.filter(d => effectiveStatus(d) === "Under Repair").length;
              const nSby   = data.filter(d => effectiveStatus(d) === "Standby").length;
              const nDecom = data.filter(d => effectiveStatus(d) === "Decommissioned").length;
              const opRate = data.length ? (nOp / data.length * 100) : 0;

              // ── Hour-based stats ──
              const validHrs = data.filter(d => d.runningHours !== null);
              const avgHrs   = validHrs.length ? validHrs.reduce((s,d)=>s+d.runningHours,0)/validHrs.length : 0;
              const noData   = data.length - validHrs.length;

              // ── PM summary ──
              const pmOverdue  = pmSummary.filter(d => d.pmStatus?.label === "OVERDUE").length;
              const pmDueSoon  = pmSummary.filter(d => d.pmStatus?.label === "DUE SOON").length;
              const pmUpcoming = pmSummary.filter(d => d.pmStatus?.label === "UPCOMING").length;
              const pmOk       = pmSummary.filter(d => d.pmStatus?.label === "OK").length;
              const pmTotal    = pmSummary.length;
              const pmScheduledPct = data.length ? (pmTotal / data.length * 100).toFixed(0) : 0;

              // ── Repair stats ──
              const totalCost = allRepairs.reduce((s,r)=>s+(parseFloat(r.cost)||0),0);
              const costByType = {};
              allRepairs.forEach(r => { costByType[r.type] = (costByType[r.type]||0)+(parseFloat(r.cost)||0); });

              // Repairs per month (last 12)
              const monthMap = {};
              for (let i = 11; i >= 0; i--) {
                const d = new Date(now.getFullYear(), now.getMonth()-i, 1);
                const key = d.toISOString().slice(0,7);
                monthMap[key] = 0;
              }
              allRepairs.forEach(r => { const k = (r.date||"").slice(0,7); if (k in monthMap) monthMap[k]++; });
              const monthKeys   = Object.keys(monthMap);
              const monthCounts = Object.values(monthMap);
              const maxMonth    = Math.max(...monthCounts, 1);

              // Fleet activity heatmap: per genset, per month, has hours reading?
              const loggedMonths = {};
              Object.entries(activeHoursLog).forEach(([id, entries]) => {
                entries.forEach(e => { const k = id+"__"+(e.date||"").slice(0,7); loggedMonths[k] = true; });
              });

              // Top 8 at-risk (worst health score)
              const scored = [...data].map(d => ({
                ...d,
                score: calculateHealthScore(d, repairHistory[d.id]||[], getPmStatus(d.id, d.runningHours)?.label),
                pmSt:  getPmStatus(d.id, d.runningHours),
              })).sort((a,b) => a.score - b.score).slice(0,8);

              // kVA capacity
              const totalKva   = data.reduce((s,d)=>(s+(parseFloat(d.altKva)||0)),0);
              const offlineKva = data.filter(d=>d.status==="Under Repair").reduce((s,d)=>(s+(parseFloat(d.altKva)||0)),0);
              const onlineKva  = totalKva - offlineKva;

              // ── SVG helpers ──
              const arc = (cx,cy,r,startDeg,endDeg) => {
                const s = (startDeg-90)*Math.PI/180, e = (endDeg-90)*Math.PI/180;
                const x1=cx+r*Math.cos(s), y1=cy+r*Math.sin(s);
                const x2=cx+r*Math.cos(e), y2=cy+r*Math.sin(e);
                const large = (endDeg-startDeg) > 180 ? 1 : 0;
                return `M${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2}`;
              };

              // Status donut segments
              const donutData = [
                { label:"Operational",   count:nOp,    color:"#22c55e" },
                { label:"Under Repair",  count:nRep,   color:"#ef4444" },
                { label:"Decommissioned",count:nDecom, color:"#475569" },
              ].filter(d=>d.count>0);
              const donutTotal = donutData.reduce((s,d)=>s+d.count,0)||1;
              let donutAngle = 0;
              const donutSegments = donutData.map(d => {
                const start = donutAngle;
                const span  = (d.count/donutTotal)*360;
                donutAngle += span;
                return { ...d, start, span };
              });

              // PM gauge arc (% compliant = OK / total)
              const pmGaugePct = pmTotal > 0 ? pmOk/pmTotal : 0;

              return (
                <div className="fade-in" style={{ display:"flex", flexDirection:"column", gap:18 }}>

                  {/* ── ROW 0: timestamp + title ── */}
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
                    <div>
                      <div style={{ fontSize:18, fontWeight:700, color:"var(--gold)", letterSpacing:2 }}>⬡ FLEET COMMAND DASHBOARD</div>
                      <div style={{ fontSize:10, color:"var(--muted)", marginTop:3, letterSpacing:1 }}>
                        Live overview · {data.length} registered units · As of {now.toLocaleDateString("en-PH",{weekday:"short",year:"numeric",month:"short",day:"numeric"})}
                      </div>
                    </div>
                    <button className="btn" onClick={()=>setView("analytics")}
                      style={{ background:"transparent", color:"var(--muted)", border:"1px solid var(--border)", fontSize:10 }}>
                      DEEP ANALYTICS →
                    </button>
                  </div>

                  {/* ── ROW 1: 6 headline KPI tiles ── */}
                  {(() => {
                    const nFullyDeprec = data.filter(d => d.fullyDepreciated === true).length;
                    return (
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:12 }}>
                    {[
                      { icon:"⚙", label:"FLEET SIZE",       val:data.length,                    sub:`${data.length-noData} with hours data`,    color:"#4db8e8" },
                      { icon:"●", label:"OPERATIONAL RATE", val:opRate.toFixed(1)+"%",          sub:`${nOp} op · ${nRep} repair`, color:opRate>=90?"#22c55e":opRate>=70?"#f59e0b":"#ef4444", onClick:()=>{setFilterUnitStatus("Operational");setView("table");} },
                      { icon:"⚡", label:"ONLINE kVA",       val:onlineKva.toLocaleString(),     sub:`of ${totalKva.toLocaleString()} total kVA`,  color:"#818cf8" },
                      { icon:"⏱", label:"AVG RUNNING HRS",  val:Math.round(avgHrs).toLocaleString(), sub:validHrs.length+" units with readings",  color:"#f59e0b" },
                      { icon:"🔩", label:"TOTAL MAINT. COST",val:"\u20b1"+(totalCost>=1e6?(totalCost/1e6).toFixed(1)+"M":totalCost>=1000?(totalCost/1000).toFixed(0)+"K":totalCost.toLocaleString()), sub:allRepairs.length+" repair records", color:"#fb923c", onClick:()=>setView("repairs") },
                    ].map(k => (
                      <div key={k.label} onClick={k.onClick}
                        style={{ background:"var(--bg2)", border:`1px solid ${k.color}33`, borderTop:`3px solid ${k.color}`, borderRadius:10, padding:"14px 16px", cursor:k.onClick?"pointer":"default", transition:"transform .15s, box-shadow .15s" }}
                        onMouseEnter={e=>{if(k.onClick){e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 6px 20px ${k.color}22`;}}}
                        onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
                        <div style={{ fontSize:16, marginBottom:4 }}>{k.icon}</div>
                        <div style={{ fontSize:22, fontWeight:700, color:k.color, letterSpacing:-0.5, lineHeight:1 }}>{k.val}</div>
                        <div style={{ fontSize:9, color:"var(--muted)", letterSpacing:1.5, marginTop:4, textTransform:"uppercase" }}>{k.label}{k.onClick?" \u2197":""}</div>
                        <div style={{ fontSize:10, color:"var(--dim)", marginTop:3 }}>{k.sub}</div>
                      </div>
                    ))}
                  </div>
                    );
                  })()}

                  {/* Layout v2: dashboard anchor tabs */}
                  <div style={{ position: "sticky", top: 0, zIndex: 50, background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: "8px 12px", marginBottom: 14, display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, marginRight: 4 }}>JUMP TO:</span>
                    {[["dash-activity", "Activity"], ["dash-overview", "Fleet Status"], ["dash-analytics", "Analytics"], ["analytics-health", "Health"]].map(([id, lab]) => (
                      <button key={id} type="button" className="btn" onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })} style={{ background: "#1e3a4a", color: "#4db8e8", padding: "5px 12px", fontSize: 11 }}>{lab}</button>
                    ))}
                  </div>

                  {/* Phase 2: fleet recent activity */}
                  <div id="dash-activity" style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:10, padding:18, marginBottom:14 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8, marginBottom:10 }}>
                      <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:2, fontWeight:700 }}>RECENT FLEET ACTIVITY</div>
                      <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                        {["ALL", "PM", "REPAIR", "READINGS", "INSPECTION", "TRANSFER"].map(f => (
                          <button key={f} className="btn" onClick={() => setDashFeedFilter(f)} style={{ background: dashFeedFilter === f ? "#1e3a4a" : "transparent", color: dashFeedFilter === f ? "#4db8e8" : "var(--muted)", border: "1px solid " + (dashFeedFilter === f ? "#4db8e8" : "var(--border)"), padding: "3px 10px", fontSize: 11 }}>{f}</button>
                        ))}
                      </div>
                    </div>
                    {(() => {
                      const evts = [];
                      data.forEach(u => {
                        (hoursLog[u.id] || []).forEach(e => evts.push({ date: e.date, kind: "READING", unit: u, title: "Meter reading " + Number(e.hours || 0).toLocaleString() + " hrs", detail: e.note || "" }));
                        (fuelLog[u.id] || []).forEach(e => evts.push({ date: e.date, kind: "FUEL", unit: u, title: "Fuel +" + e.litres + " L" + (e.hours != null ? " @ " + Number(e.hours).toLocaleString() + " hrs" : ""), detail: [e.note, e.by ? "by " + e.by : ""].filter(Boolean).join(" - ") }));
                        (repairHistory[u.id] || []).forEach(r => evts.push({ date: r.date, kind: "REPAIR", unit: u, title: (r.type || "Repair") + " - \u20b1" + Number(parseFloat(r.cost) || 0).toLocaleString(), detail: [r.description, r.technician ? "by " + r.technician : "", r.downtimeHours ? "Downtime " + r.downtimeHours + "h" : ""].filter(Boolean).join(" - ") }));
                        (manualPmLog[u.id] || []).forEach(e => evts.push({ date: e.date, kind: "PM", unit: u, title: "PM service (manual) " + (e.service || e.description || ""), detail: [e.hours != null && e.hours !== "" ? Number(e.hours).toLocaleString() + " hrs" : "", (e.jo || e.jobOrderNo) ? "JO " + (e.jo || e.jobOrderNo) : ""].filter(Boolean).join(" - ") }));
                        const pmS = pmSchedules[u.id];
                        if (pmS) {
                          const per = pmS.lastPMDatePerTier || {};
                          Object.keys(per).forEach(t => { if (per[t]) evts.push({ date: per[t], kind: "PM", unit: u, title: "PM tier " + Number(t).toLocaleString() + " hrs done", detail: "@ " + Number((pmS.lastPMHoursPerTier || {})[t] || 0).toLocaleString() + " hrs" }); });
                          if (pmS.lastPMDate && !Object.values(per).includes(pmS.lastPMDate)) evts.push({ date: pmS.lastPMDate, kind: "PM", unit: u, title: "PM completed", detail: "@ " + Number(pmS.lastPMHours || 0).toLocaleString() + " hrs" });
                        }
                        (inspectionReports[u.id] || []).forEach(r => evts.push({ date: r.date, kind: "INSPECTION", unit: u, title: "Inspection - " + (r.scope || "report"), detail: r.concern || "" }));
                        (u.locationHistory || []).forEach(t => evts.push({ date: t.date, kind: "TRANSFER", unit: u, title: t.from + " to " + t.to, detail: t.reason || "" }));
                      });
                      const kindMap = { READING: "#38bdf8", FUEL: "#f59e0b", REPAIR: "#ef4444", PM: "#22c55e", INSPECTION: "#a78bfa", TRANSFER: "#818cf8" };
                      const filtered = evts.filter(e => dashFeedFilter === "ALL" || (dashFeedFilter === "READINGS" ? (e.kind === "READING" || e.kind === "FUEL") : e.kind === dashFeedFilter)).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 25);
                      if (!filtered.length) return (<div style={{ fontSize: 12, color: "var(--muted)" }}>No activity recorded yet.</div>);
                      return (
                        <div style={{ maxHeight: 380, overflowY: "auto" }}>
                          {filtered.map((e, i) => (
                            <div key={i} onClick={() => { setSelected(e.unit); setView("detail"); }} style={{ display: "flex", gap: 10, padding: "7px 4px", borderBottom: "1px solid var(--border)", alignItems: "flex-start", cursor: "pointer" }}>
                              <span style={{ background: "var(--bg3)", border: "1px solid " + (kindMap[e.kind] || "#94a3b8") + "66", color: kindMap[e.kind] || "#94a3b8", borderRadius: 20, padding: "2px 9px", fontSize: 10, fontWeight: 700, whiteSpace: "nowrap", minWidth: 86, textAlign: "center" }}>{e.kind}</span>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: 12 }}><b>{e.unit.id}</b> - {e.title}</div>
                                {e.detail ? (<div style={{ fontSize: 11, color: "var(--muted)" }}>{e.detail}</div>) : null}
                                <div style={{ fontSize: 10, color: "var(--dim)" }}>{e.unit.location || "-"}</div>
                              </div>
                              <span style={{ fontSize: 11, color: "var(--muted)", whiteSpace: "nowrap" }}>{e.date}</span>
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>

                  {/* ── ROW 2: Status Donut + PM Gauge + Repair Sparkline ── */}
                  <div id="dash-overview" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>

                    {/* Status Donut */}
                    <div style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:10, padding:18 }}>
                      <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:2, fontWeight:700, marginBottom:14 }}>FLEET STATUS</div>
                      <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                        <svg width={90} height={90} style={{ flexShrink:0 }}>
                          {donutSegments.map((seg,i) => (
                            <path key={i} d={arc(45,45,36,seg.start,seg.start+seg.span-0.8)}
                              fill="none" stroke={seg.color} strokeWidth={14} strokeLinecap="butt" />
                          ))}
                          {/* Centre label */}
                          <text x={45} y={41} textAnchor="middle" fill="var(--text)" fontSize={15} fontWeight={700} fontFamily="Courier New">{opRate.toFixed(0)}%</text>
                          <text x={45} y={53} textAnchor="middle" fill="#475569" fontSize={7} fontFamily="Courier New">OPERATIONAL</text>
                        </svg>
                        <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                          {donutData.map(d => (
                            <div key={d.label} style={{ display:"flex", alignItems:"center", gap:6, cursor:"pointer" }}
                              onClick={()=>{setFilterUnitStatus(d.label);setView("table");}}>
                              <div style={{ width:8, height:8, borderRadius:2, background:d.color, flexShrink:0 }} />
                              <span style={{ fontSize:10, color:"var(--muted)" }}>{d.label}</span>
                              <span style={{ fontSize:11, fontWeight:700, color:d.color, marginLeft:"auto" }}>{d.count}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* PM Compliance Gauge */}
                    <div style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:10, padding:18 }}>
                      <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:2, fontWeight:700, marginBottom:14 }}>PM COMPLIANCE</div>
                      {pmTotal === 0 ? (
                        <div style={{ fontSize:11, color:"#334155", fontStyle:"italic", paddingTop:8 }}>No PM schedules yet.</div>
                      ) : (
                        <>
                          {/* Semi-circle gauge */}
                          <div style={{ display:"flex", justifyContent:"center", marginBottom:10 }}>
                            <svg width={130} height={72} style={{ overflow:"visible" }}>
                              {/* Track */}
                              <path d={arc(65,65,50,0,180)} fill="none" stroke="#0f2035" strokeWidth={12} strokeLinecap="round" />
                              {/* Fill */}
                              <path d={arc(65,65,50,0,Math.max(2,pmGaugePct*180))} fill="none"
                                stroke={pmGaugePct>=0.8?"#22c55e":pmGaugePct>=0.5?"#f59e0b":"#ef4444"} strokeWidth={12} strokeLinecap="round" />
                              <text x={65} y={60} textAnchor="middle" fill="var(--text)" fontSize={18} fontWeight={700} fontFamily="Courier New">
                                {(pmGaugePct*100).toFixed(0)}%
                              </text>
                              <text x={65} y={72} textAnchor="middle" fill="#475569" fontSize={7} fontFamily="Courier New">COMPLIANT</text>
                            </svg>
                          </div>
                          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
                            {[
                              { label:"OK",       val:pmOk,       color:"#22c55e" },
                              { label:"UPCOMING", val:pmUpcoming, color:"#facc15" },
                              { label:"DUE SOON", val:pmDueSoon,  color:"#f59e0b" },
                              { label:"OVERDUE",  val:pmOverdue,  color:"#ef4444" },
                            ].map(p=>(
                              <div key={p.label} style={{ background:"var(--bg3)", borderRadius:6, padding:"6px 8px", cursor:"pointer" }}
                                onClick={()=>{setView("pm");}}>
                                <div style={{ fontSize:14, fontWeight:700, color:p.color }}>{p.val}</div>
                                <div style={{ fontSize:8, color:"#334155", letterSpacing:1 }}>{p.label}</div>
                              </div>
                            ))}
                          </div>
                          <div style={{ fontSize:9, color:"#334155", marginTop:8, textAlign:"center" }}>{pmScheduledPct}% of fleet scheduled</div>
                        </>
                      )}
                    </div>

                  </div>

                  {/* ── ROW 3: At-Risk Units + Hours Heatmap ── */}
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>

                    {/* At-Risk list */}
                    <div style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:10, padding:18 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                        <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:2, fontWeight:700 }}>⚠ UNITS NEEDING ATTENTION</div>
                        <button className="btn" style={{ background:"transparent", color:"var(--muted)", border:"1px solid var(--border)", fontSize:9, padding:"2px 8px" }}
                          onClick={()=>{ setView("analytics"); setTimeout(() => { const el = document.getElementById("analytics-health"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 150); }}>UNIT HEALTH →</button>
                      </div>
                      <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                        {scored.map(d => {
                          const scoreColor = d.score>=80?"#22c55e":d.score>=60?"#4db8e8":d.score>=40?"#f59e0b":"#ef4444";
                          const barW = d.score+"%";
                          return (
                            <div key={d.id} style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", padding:"6px 8px", borderRadius:6, transition:"background .12s" }}
                              onClick={()=>{setSelected(d);setView("detail");}}
                              onMouseEnter={e=>e.currentTarget.style.background="var(--bg3)"}
                              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                              <div style={{ width:52, fontSize:11, fontWeight:700, color:"var(--accent)", flexShrink:0 }}>{d.id}</div>
                              <div style={{ flex:1 }}>
                                <div style={{ height:5, background:"var(--bg3)", borderRadius:3, overflow:"hidden" }}>
                                  <div style={{ width:barW, height:"100%", background:scoreColor, borderRadius:3 }} />
                                </div>
                              </div>
                              <div style={{ width:34, textAlign:"right", fontSize:11, fontWeight:700, color:scoreColor, flexShrink:0 }}>{d.score}</div>
                              {d.pmSt?.urgent && <span style={{ background:d.pmSt.bg, color:d.pmSt.color, fontSize:8, fontWeight:700, padding:"1px 5px", borderRadius:3, flexShrink:0 }}>{d.pmSt.label}</span>}
                              {(!d.status||d.status==="Under Repair") && d.status==="Under Repair" && <span style={{ background:"#3b0a0a", color:"#ef4444", fontSize:8, fontWeight:700, padding:"1px 5px", borderRadius:3, flexShrink:0 }}>REPAIR</span>}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Hours reading activity heatmap — last 6 months × all units with logs */}
                    <div style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:10, padding:18 }}>
                      <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:2, fontWeight:700, marginBottom:14 }}>READING ACTIVITY — LAST 6 MONTHS</div>
                      {(() => {
                        const months6 = [];
                        for (let i=5;i>=0;i--) {
                          const d = new Date(now.getFullYear(), now.getMonth()-i, 1);
                          months6.push(d.toISOString().slice(0,7));
                        }
                        const activeIds = Object.keys(activeHoursLog).filter(id=>activeHoursLog[id]?.length>0).slice(0,20);
                        if (!activeIds.length) return (
                          <div style={{ fontSize:11, color:"#334155", fontStyle:"italic" }}>No hours readings logged yet.</div>
                        );
                        const cellSize = 22, gap = 3;
                        return (
                          <div style={{ overflowX:"auto" }}>
                            {/* Month headers */}
                            <div style={{ display:"flex", marginLeft:52, gap:gap, marginBottom:4 }}>
                              {months6.map(m=>(
                                <div key={m} style={{ width:cellSize, fontSize:8, color:"#334155", textAlign:"center", flexShrink:0 }}>
                                  {new Date(m+"-15").toLocaleDateString("en-PH",{month:"short"})}
                                </div>
                              ))}
                            </div>
                            {activeIds.map(id=>{
                              const logEntries = hoursLog[id]||[];
                              return (
                                <div key={id} style={{ display:"flex", alignItems:"center", gap:gap, marginBottom:gap }}>
                                  <div style={{ width:48, fontSize:9, color:"var(--accent)", fontWeight:700, textAlign:"right", paddingRight:4, flexShrink:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{id}</div>
                                  {months6.map(m=>{
                                    const hasEntry = logEntries.some(e=>(e.date||"").slice(0,7)===m);
                                    const entry    = logEntries.filter(e=>(e.date||"").slice(0,7)===m).slice(-1)[0];
                                    return (
                                      <div key={m} title={entry?`${id} · ${entry.date} · ${entry.hours?.toLocaleString()} hrs`:`${id} · ${m} · no reading`}
                                        style={{ width:cellSize, height:cellSize, borderRadius:4, flexShrink:0, background:hasEntry?"#4db8e8":"#0a1525", border:`1px solid ${hasEntry?"#4db8e844":"#0f2035"}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:hasEntry?"pointer":"default" }}
                                        onClick={()=>{ if(hasEntry){ const unit=data.find(d=>d.id===id); if(unit){setSelected(unit);setView("detail");} } }}>
                                        {hasEntry && <div style={{ width:6, height:6, borderRadius:2, background:"#06101a" }} />}
                                      </div>
                                    );
                                  })}
                                </div>
                              );
                            })}
                            <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:10, marginLeft:52 }}>
                              <div style={{ width:12, height:12, borderRadius:3, background:"#0a1525", border:"1px solid #0f2035" }} />
                              <span style={{ fontSize:9, color:"#334155" }}>No reading</span>
                              <div style={{ width:12, height:12, borderRadius:3, background:"#4db8e8", marginLeft:8 }} />
                              <span style={{ fontSize:9, color:"#334155" }}>Reading logged</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* ── ROW 3b: Fully Depreciated Units ── */}
                  {(() => {
                    const fullyDeprec = data.filter(d => d.fullyDepreciated === true);
                    if (fullyDeprec.length === 0) return null;
                    const totalAcqCost = fullyDeprec.reduce((s,d) => s + (parseFloat(d.acquisitionCost)||0), 0);
                    const stillOp     = fullyDeprec.filter(d => (d.status||"Operational") === "Operational").length;
                    const underRep    = fullyDeprec.filter(d => d.status === "Under Repair").length;
                    const decom       = fullyDeprec.filter(d => d.status === "Decommissioned").length;
                    const standby     = fullyDeprec.filter(d => d.status === "Standby").length;
                    return (
                      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

                        {/* Section header */}
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                          <div style={{ fontSize:11, color:"#f5c518", letterSpacing:2, fontWeight:700 }}>💰 FULLY DEPRECIATED GENERATORS</div>
                          <div style={{ fontSize:10, color:"var(--dim)" }}>
                            {fullyDeprec.length} unit{fullyDeprec.length!==1?"s":""} fully depreciated
                            {totalAcqCost>0 && <span style={{ color:"#f59e0b", marginLeft:8 }}>· Original cost: ₱{totalAcqCost>=1e6?(totalAcqCost/1e6).toFixed(2)+"M":totalAcqCost.toLocaleString("en-PH",{minimumFractionDigits:2})}</span>}
                          </div>
                        </div>

                        {/* KPI strip */}
                        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
                          {[
                            { icon:"💰", label:"FULLY DEPRECIATED",    val:fullyDeprec.length,                    sub:"total units",                color:"#f5c518" },
                            { icon:"●",  label:"STILL OPERATIONAL",    val:stillOp,                               sub:"running past useful life",   color:"#22c55e" },
                            { icon:"🔧", label:"UNDER REPAIR",         val:underRep,                              sub:"repair cost risk",           color:"#ef4444" },
                            { icon:"✕",  label:"DECOMMISSIONED / STBY",val:decom + standby,                       sub:`${decom} decom · ${standby} standby`, color:"#64748b" },
                          ].map(k => (
                            <div key={k.label}
                              style={{ background:"var(--bg2)", border:`1px solid ${k.color}33`, borderTop:`3px solid ${k.color}`, borderRadius:10, padding:"12px 14px" }}>
                              <div style={{ fontSize:16, marginBottom:4 }}>{k.icon}</div>
                              <div style={{ fontSize:20, fontWeight:700, color:k.color, lineHeight:1 }}>{k.val}</div>
                              <div style={{ fontSize:9, color:"var(--muted)", letterSpacing:1.5, marginTop:3, textTransform:"uppercase" }}>{k.label}</div>
                              <div style={{ fontSize:10, color:"var(--dim)", marginTop:2 }}>{k.sub}</div>
                            </div>
                          ))}
                        </div>

                        {/* Unit table */}
                        <div style={{ background:"var(--bg2)", border:"2px solid #f5c51844", borderRadius:10, overflow:"hidden" }}>
                          {/* Table header */}
                          <div style={{ background:"#06101e", borderBottom:"1px solid #f5c51822", padding:"8px 0", display:"grid", gridTemplateColumns:"100px 1fr 120px 90px 90px 110px 80px", gap:0 }}>
                            {["GENSET NO.","LOCATION / STATION","ENGINE","MODEL","VOLTAGE","RUNNING HRS","STATUS"].map(h=>(
                              <div key={h} style={{ padding:"0 12px", fontSize:9, color:"#475569", letterSpacing:1.2, fontWeight:700 }}>{h}</div>
                            ))}
                          </div>
                          {/* Rows */}
                          {[...fullyDeprec].sort((a,b)=>a.id.localeCompare(b.id)).map((d,i) => {
                            const st = getHourStatus(d.runningHours);
                            const statusColor = STATUS_COLORS[d.status||"Operational"] || "#22c55e";
                            const isUnderRep  = d.status === "Under Repair";
                            return (
                              <div key={d.id}
                                onClick={()=>{setSelected(d);setView("detail");}}
                                onMouseEnter={e=>e.currentTarget.style.background="var(--bg3)"}
                                onMouseLeave={e=>e.currentTarget.style.background=isUnderRep?"#130404":i%2===0?"var(--bg)":"var(--bg2)"}
                                style={{ display:"grid", gridTemplateColumns:"100px 1fr 120px 90px 90px 110px 80px", gap:0,
                                  borderBottom:"1px solid var(--border)", cursor:"pointer", transition:"background .1s",
                                  background: isUnderRep ? "#130404" : i%2===0 ? "var(--bg)" : "var(--bg2)",
                                  borderLeft:`3px solid ${isUnderRep?"#ef4444":"#f5c51866"}` }}>
                                {/* Genset No. */}
                                <div style={{ padding:"10px 12px", color:"#f5c518", fontWeight:700, fontSize:12 }}>
                                  💰 {d.id}
                                </div>
                                {/* Location */}
                                <div style={{ padding:"10px 12px", fontSize:12, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", color:"var(--text)" }}>
                                  {d.location || "—"}
                                </div>
                                {/* Engine maker */}
                                <div style={{ padding:"10px 12px", fontSize:12, color:"var(--muted)" }}>
                                  {d.engineMaker || "—"}
                                </div>
                                {/* Model */}
                                <div style={{ padding:"10px 12px", fontSize:11, color:"#64748b", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                                  {d.engineModel || "—"}
                                </div>
                                {/* Voltage */}
                                <div style={{ padding:"10px 12px", fontSize:12 }}>
                                  {d.altVoltage ? d.altVoltage+"V" : "—"}
                                </div>
                                {/* Running hours */}
                                <div style={{ padding:"10px 12px" }}>
                                  {d.runningHours !== null && d.runningHours !== undefined
                                    ? <span style={{ background:st.bg, color:st.color, padding:"2px 8px", borderRadius:4, fontSize:11, fontWeight:700 }}>{d.runningHours.toLocaleString()} hrs</span>
                                    : <span style={{ color:"var(--dim)", fontSize:11 }}>—</span>}
                                </div>
                                {/* Status */}
                                <div style={{ padding:"10px 12px" }}>
                                  <span style={{ background:statusColor+"18", color:statusColor, border:`1px solid ${statusColor}44`, borderRadius:20, padding:"2px 8px", fontSize:10, fontWeight:700, whiteSpace:"nowrap" }}>
                                    {d.status === "Under Repair" ? "🔧" : d.status === "Decommissioned" ? "✕" : d.status === "Standby" ? "◌" : "●"} {d.status || "Operational"}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                          {/* Footer hint */}
                          <div style={{ padding:"8px 16px", fontSize:9, color:"#334155", letterSpacing:1, textAlign:"center" }}>
                            💰 FULLY DEPRECIATED · CLICK ANY ROW TO OPEN UNIT DETAILS · THESE UNITS HAVE EXCEEDED THEIR USEFUL LIFE
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* ── ROW 4: Fuel & Oil Monitoring ── */}
                  {(() => {
                    // Units with fuel data
                    const withFuel = data.filter(d => d.fuelConsumption && parseFloat(d.fuelConsumption) > 0 && d.fuelTankCapacity && parseFloat(d.fuelTankCapacity) > 0);
                    const withOil  = data.filter(d => d.oilConsumption  && parseFloat(d.oilConsumption)  > 0);
                    const noFuel   = data.filter(d => !d.fuelConsumption || !d.fuelTankCapacity);
                    const totalTankLitres  = withFuel.reduce((s,d) => s + parseFloat(d.fuelTankCapacity), 0);
                    const avgConsumption   = withFuel.length ? withFuel.reduce((s,d) => s + parseFloat(d.fuelConsumption), 0) / withFuel.length : 0;

                    // Runtime per unit — sorted longest first
                    const runtimeList = withFuel.map(d => {
                      const hrs = parseFloat(d.fuelTankCapacity) / parseFloat(d.fuelConsumption);
                      return { id: d.id, location: d.location, hrs, tank: parseFloat(d.fuelTankCapacity), rate: parseFloat(d.fuelConsumption), status: d.status };
                    }).sort((a,b) => a.hrs - b.hrs); // shortest runtime first (most at-risk)

                    const maxRuntime = runtimeList.length ? Math.max(...runtimeList.map(d => d.hrs)) : 1;

                    // Oil consumption list
                    const oilList = withOil.map(d => ({
                      id: d.id, location: d.location,
                      oil: parseFloat(d.oilConsumption),
                      status: d.status,
                    })).sort((a,b) => b.oil - a.oil);
                    const maxOil = oilList.length ? oilList[0].oil : 1;

                    return (
                      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

                        {/* Section header */}
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                          <div style={{ fontSize:11, color:"var(--gold)", letterSpacing:2, fontWeight:700 }}>⛽ FUEL & OIL MONITORING</div>
                          <div style={{ fontSize:10, color:"var(--dim)" }}>
                            {withFuel.length} of {data.length} units have fuel specs · {withOil.length} have oil specs
                          </div>
                        </div>

                        {/* ── Summary KPI row ── */}
                        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
                          {[
                            { icon:"⛽", label:"UNITS WITH FUEL DATA",    val:withFuel.length,  sub:`of ${data.length} total`,                             color:"#22c55e" },
                            { icon:"🛢", label:"TOTAL FLEET TANK CAP.",  val:totalTankLitres.toLocaleString()+"L", sub:`across ${withFuel.length} units`,  color:"#4db8e8" },
                            { icon:"📊", label:"AVG CONSUMPTION RATE",   val:avgConsumption>0 ? avgConsumption.toFixed(1)+" L/hr" : "—", sub:"fleet average",       color:"#f59e0b" },
                            { icon:"⚠", label:"MISSING FUEL SPECS",      val:noFuel.length,    sub:"click to view in table",                                      color:noFuel.length>0?"#ef4444":"#22c55e", onClick:()=>{ setFilterFuelSpec("missing"); setView("table"); } },
                          ].map(k => (
                            <div key={k.label} onClick={k.onClick}
                              style={{ background:"var(--bg2)", border:`1px solid ${k.color}33`, borderTop:`3px solid ${k.color}`, borderRadius:10, padding:"12px 14px", cursor:k.onClick?"pointer":"default", transition:"transform .15s, box-shadow .15s" }}
                              onMouseEnter={e=>{if(k.onClick){e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 6px 20px ${k.color}22`;}}}
                              onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
                              <div style={{ fontSize:16, marginBottom:4 }}>{k.icon}</div>
                              <div style={{ fontSize:20, fontWeight:700, color:k.color, lineHeight:1 }}>{k.val}</div>
                              <div style={{ fontSize:9, color:"var(--muted)", letterSpacing:1.5, marginTop:3, textTransform:"uppercase" }}>{k.label}{k.onClick?" ↗":""}</div>
                              <div style={{ fontSize:10, color:"var(--dim)", marginTop:2 }}>{k.sub}</div>
                            </div>
                          ))}
                        </div>

                        {/* ── Fuel runtime bars + Oil bars side by side ── */}
                        <div style={{ display:"grid", gridTemplateColumns: withOil.length ? "1fr 1fr" : "1fr", gap:14 }}>

                          {/* Fuel Runtime per unit */}
                          <div style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:10, padding:18 }}>
                            <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:2, fontWeight:700, marginBottom:4 }}>⛽ FUEL RUNTIME / FULL TANK</div>
                            <div style={{ fontSize:10, color:"var(--dim)", marginBottom:14 }}>Shortest runtimes shown first — click to open unit</div>
                            {runtimeList.length === 0 ? (
                              <div style={{ fontSize:11, color:"#334155", fontStyle:"italic" }}>No fuel consumption data yet. Edit units to add specs.</div>
                            ) : (
                              <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                                {runtimeList.slice(0,12).map(d => {
                                  const pct    = (d.hrs / maxRuntime) * 100;
                                  const days   = d.hrs / 24;
                                  const col    = d.hrs < 12 ? "#ef4444" : d.hrs < 24 ? "#f59e0b" : d.hrs < 72 ? "#facc15" : "#22c55e";
                                  const label  = d.hrs >= 24 ? `${days.toFixed(1)}d` : `${d.hrs.toFixed(0)}h`;
                                  const isRep  = d.status === "Under Repair";
                                  return (
                                    <div key={d.id} style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}
                                      onClick={() => { const u = data.find(x=>x.id===d.id); if(u){setSelected(u);setView("detail");} }}
                                      onMouseEnter={e=>e.currentTarget.style.opacity="0.8"}
                                      onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                                      <div style={{ width:54, fontSize:10, fontWeight:700, color:isRep?"#ef4444":"var(--accent)", flexShrink:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{d.id}</div>
                                      <div style={{ flex:1, height:14, background:"var(--bg3)", borderRadius:3, overflow:"hidden", position:"relative" }}>
                                        <div style={{ width:pct+"%", height:"100%", background:col, borderRadius:3, transition:"width .3s" }} />
                                      </div>
                                      <div style={{ width:38, textAlign:"right", fontSize:10, fontWeight:700, color:col, flexShrink:0 }}>{label}</div>
                                      <div style={{ width:42, textAlign:"right", fontSize:9, color:"var(--dim)", flexShrink:0 }}>{d.rate}L/hr</div>
                                    </div>
                                  );
                                })}
                                {runtimeList.length > 12 && (
                                  <div style={{ fontSize:9, color:"var(--dim)", textAlign:"center", paddingTop:4 }}>+{runtimeList.length-12} more units with data</div>
                                )}
                              </div>
                            )}
                            {/* Legend */}
                            {runtimeList.length > 0 && (
                              <div style={{ display:"flex", gap:12, marginTop:12, flexWrap:"wrap" }}>
                                {[["< 12 hrs","#ef4444"],["12–24 hrs","#f59e0b"],["1–3 days","#facc15"],["> 3 days","#22c55e"]].map(([lbl,col])=>(
                                  <div key={lbl} style={{ display:"flex", alignItems:"center", gap:4 }}>
                                    <div style={{ width:8, height:8, borderRadius:2, background:col }} />
                                    <span style={{ fontSize:9, color:"var(--dim)" }}>{lbl}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Oil Consumption per unit */}
                          {withOil.length > 0 && (
                            <div style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:10, padding:18 }}>
                              <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:2, fontWeight:700, marginBottom:4 }}>🛢 OIL CONSUMPTION PER UNIT</div>
                              <div style={{ fontSize:10, color:"var(--dim)", marginBottom:14 }}>Litres per service interval — highest first</div>
                              <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                                {oilList.slice(0,12).map(d => {
                                  const pct = (d.oil / maxOil) * 100;
                                  const col = d.oil > 5 ? "#ef4444" : d.oil > 3 ? "#f59e0b" : "#4db8e8";
                                  return (
                                    <div key={d.id} style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}
                                      onClick={() => { const u = data.find(x=>x.id===d.id); if(u){setSelected(u);setView("detail");} }}
                                      onMouseEnter={e=>e.currentTarget.style.opacity="0.8"}
                                      onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                                      <div style={{ width:54, fontSize:10, fontWeight:700, color:"var(--accent)", flexShrink:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{d.id}</div>
                                      <div style={{ flex:1, height:14, background:"var(--bg3)", borderRadius:3, overflow:"hidden" }}>
                                        <div style={{ width:pct+"%", height:"100%", background:col, borderRadius:3, transition:"width .3s" }} />
                                      </div>
                                      <div style={{ width:38, textAlign:"right", fontSize:10, fontWeight:700, color:col, flexShrink:0 }}>{d.oil}L</div>
                                    </div>
                                  );
                                })}
                                {oilList.length > 12 && (
                                  <div style={{ fontSize:9, color:"var(--dim)", textAlign:"center", paddingTop:4 }}>+{oilList.length-12} more</div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* ── Units missing fuel data ── */}
                        {noFuel.length > 0 && (
                          <div style={{ background:"#0d0900", border:"1px solid #f59e0b33", borderRadius:10, padding:"12px 18px", display:"flex", alignItems:"center", gap:14, flexWrap:"wrap" }}>
                            <span style={{ fontSize:16 }}>⚠️</span>
                            <div style={{ flex:1 }}>
                              <div style={{ fontSize:11, fontWeight:700, color:"#f59e0b", letterSpacing:1 }}>
                                {noFuel.length} UNIT{noFuel.length!==1?"S":""} MISSING FUEL SPECS
                              </div>
                              <div style={{ fontSize:10, color:"var(--dim)", marginTop:2 }}>
                                Open unit → ✎ EDIT tab → enter Fuel Consumption, Oil Consumption, Fuel Tank Capacity
                              </div>
                            </div>
                            <div style={{ display:"flex", gap:6, flexWrap:"wrap", alignItems:"center" }}>
                              <button className="btn"
                                onClick={()=>{ setFilterFuelSpec("missing"); setView("table"); }}
                                style={{ background:"#f59e0b22", color:"#f59e0b", border:"1px solid #f59e0b44", fontWeight:700, fontSize:10, padding:"4px 12px" }}>
                                ⊞ VIEW ALL IN TABLE →
                              </button>
                              {noFuel.slice(0,6).map(d => (
                                <span key={d.id} onClick={()=>{setSelected(d);setView("detail");}}
                                  style={{ background:"#f59e0b22", color:"#f59e0b", border:"1px solid #f59e0b33", borderRadius:5, padding:"2px 8px", fontSize:10, fontWeight:700, cursor:"pointer" }}>
                                  {d.id}
                                </span>
                              ))}
                              {noFuel.length > 6 && <span style={{ color:"var(--muted)", fontSize:10, alignSelf:"center" }}>+{noFuel.length-6} more</span>}
                            </div>
                          </div>
                        )}

                      </div>
                    );
                  })()}

                </div>
              );
            })()}
            {(view === "dashboard" || view === "analytics") && (() => {
              const analyticsRepairs = allRepairs.filter(r => {
                if (analyticsDateRange.from && r.date < analyticsDateRange.from) return false;
                if (analyticsDateRange.to && r.date > analyticsDateRange.to) return false;
                return true;
              });
              const hasDateFilter = !!(analyticsDateRange.from || analyticsDateRange.to);

              // ── Pre-compute analytics data ──
              const validHours = data.filter(d => d.runningHours !== null);
              const totalHours = validHours.reduce((s, d) => s + d.runningHours, 0);
              const avgHours = validHours.length ? totalHours / validHours.length : 0;
              const maxHours = validHours.length ? Math.max(...validHours.map(d => d.runningHours)) : 0;
              const minHours = validHours.length ? Math.min(...validHours.map(d => d.runningHours)) : 0;
              const medianHours = (() => {
                if (!validHours.length) return 0;
                const sorted = [...validHours].sort((a,b) => a.runningHours - b.runningHours);
                const mid = Math.floor(sorted.length / 2);
                return sorted.length % 2 ? sorted[mid].runningHours : (sorted[mid-1].runningHours + sorted[mid].runningHours) / 2;
              })();
              // Normalize status: units without status field count as Operational
              const effectiveStatus = d => d.status || "Operational";

              // kVA distribution
              const kvaGroups = [
                { label: "< 20 kVA",    min: 0,   max: 20,       count: 0, color: "#38bdf8" },
                { label: "20–60 kVA",   min: 20,  max: 60,       count: 0, color: "#34d399" },
                { label: "60–150 kVA",  min: 60,  max: 150,      count: 0, color: "#f59e0b" },
                { label: "150–500 kVA", min: 150, max: 500,      count: 0, color: "#fb923c" },
                { label: "> 500 kVA",   min: 500, max: Infinity,  count: 0, color: "#ef4444" },
              ];
              data.forEach(d => {
                const kva = parseFloat(d.altKva);
                if (!isNaN(kva)) { const g = kvaGroups.find(g => kva >= g.min && kva < g.max); if (g) g.count++; }
              });
              const totalKvaUnits = kvaGroups.reduce((s, g) => s + g.count, 0);
              const totalKvaCapacity = data.reduce((s, d) => s + (parseFloat(d.altKva) || 0), 0);
              // Offline kVA (Under Repair + Standby)
              const offlineKva = data.filter(d => d.status === "Under Repair").reduce((s, d) => s + (parseFloat(d.altKva) || 0), 0);

              // Voltage distribution
              const voltDist = {};
              data.forEach(d => { if (d.altVoltage) { voltDist[d.altVoltage] = (voltDist[d.altVoltage] || 0) + 1; } });
              const voltEntries = Object.entries(voltDist).sort((a,b) => b[1]-a[1]);

              // Repair type breakdown (uses parent-scope allRepairs memo)
              const repairTypeCounts = {};
              analyticsRepairs.forEach(r => { repairTypeCounts[r.type] = (repairTypeCounts[r.type] || 0) + 1; });
              const repairTypeEntries = Object.entries(repairTypeCounts).sort((a, b) => b[1] - a[1]);
              const totalRepairs = analyticsRepairs.length;

              // Total maintenance cost
              const totalCost = analyticsRepairs.reduce((s, r) => s + (parseFloat(r.cost) || 0), 0);
              const costByType = {};
              analyticsRepairs.forEach(r => { costByType[r.type] = (costByType[r.type] || 0) + (parseFloat(r.cost) || 0); });

              // Units needing attention
              const noDataCount = data.filter(d => d.runningHours === null).length;
              const criticalCount = data.filter(d => (d.runningHours ?? 0) >= HOUR_THRESHOLDS.high).length;
              const highCount = data.filter(d => (d.runningHours ?? 0) >= HOUR_THRESHOLDS.medium && (d.runningHours ?? 0) < HOUR_THRESHOLDS.high).length;

              // Location count (all, not capped)
              const locDist = {};
              data.forEach(d => { const loc = d.location && d.location !== "—" ? d.location : "UNASSIGNED"; locDist[loc] = (locDist[loc] || 0) + 1; });
              const locEntries = Object.entries(locDist).sort((a,b) => b[1]-a[1]);
              const locationCount = locEntries.filter(([l]) => l !== "UNASSIGNED").length;
              const maxLoc = locEntries[0]?.[1] || 1;

              // Operational rate using normalized status
              const operationalNorm = data.filter(d => effectiveStatus(d) === "Operational").length;
              const opRate = ((operationalNorm / data.length) * 100).toFixed(1);

              // PM compliance rate
              const pmUnits = pmSummary.length;
              const pmOk = pmSummary.filter(d => d.pmStatus?.label === "OK").length;
              const pmOverdue = pmSummary.filter(d => d.pmStatus?.label === "OVERDUE").length;
              const pmDueSoon = pmSummary.filter(d => d.pmStatus?.label === "DUE SOON").length;
              const pmUpcoming = pmSummary.filter(d => d.pmStatus?.label === "UPCOMING").length;
              const pmComplianceRate = pmUnits > 0 ? ((pmOk / pmUnits) * 100).toFixed(0) : 0;
              // High-hours units with NO PM scheduled
              const highHoursNoPm = data.filter(d => d.runningHours !== null && d.runningHours >= HOUR_THRESHOLDS.medium && !pmSchedules[d.id] && d.status !== "Decommissioned" && d.status !== "Under Repair");

              // Normalized status breakdown (no "No Status Set" bucket)
              const statusCounts = {
                "Operational": data.filter(d => effectiveStatus(d) === "Operational").length,
                "Standby": data.filter(d => effectiveStatus(d) === "Standby").length,
                "Under Repair": data.filter(d => effectiveStatus(d) === "Under Repair").length,
                "Decommissioned": data.filter(d => effectiveStatus(d) === "Decommissioned").length,
              };

              const exportCSV = (rows, filename) => {
                const csvRows = rows.map(r =>
                  r.map(v => String(v == null ? "" : v).replace(/,/g, " ")).join(",")
                );
                const csv = csvRows.join("\n");
                const a = document.createElement("a");
                a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
                a.download = filename;
                a.click();
              };

              return (
                <div id="dash-analytics" style={{ display: "flex", flexDirection: "column", gap: 20 }}>

                  {/* ── ANALYTICS TOOLBAR ── */}
                  <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 10, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>DATE RANGE</span>
                    <input type="date" value={analyticsDateRange.from}
                      onChange={e => setAnalyticsDateRange(p => ({ ...p, from: e.target.value }))}
                      style={{ background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: 6, color: "var(--text)", padding: "5px 10px", fontSize: 11, fontFamily: "inherit" }} />
                    <span style={{ color: "var(--muted)", fontSize: 11 }}>to</span>
                    <input type="date" value={analyticsDateRange.to}
                      onChange={e => setAnalyticsDateRange(p => ({ ...p, to: e.target.value }))}
                      style={{ background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: 6, color: "var(--text)", padding: "5px 10px", fontSize: 11, fontFamily: "inherit" }} />
                    {hasDateFilter && (
                      <button className="btn" onClick={() => setAnalyticsDateRange({ from: "", to: "" })}
                        style={{ background: "transparent", color: "#ef4444", border: "1px solid #ef444433", fontSize: 10, padding: "4px 10px" }}>CLEAR</button>
                    )}
                    {[
                      { label: "This Year", from: new Date().getFullYear() + "-01-01", to: new Date().toISOString().slice(0,10) },
                      { label: "Last Year", from: (new Date().getFullYear()-1) + "-01-01", to: (new Date().getFullYear()-1) + "-12-31" },
                      { label: "Last 6 Mo", from: (() => { const d = new Date(); d.setMonth(d.getMonth()-6); return d.toISOString().slice(0,10); })(), to: new Date().toISOString().slice(0,10) },
                    ].map(p => (
                      <button key={p.label} className="btn"
                        onClick={() => setAnalyticsDateRange({ from: p.from, to: p.to })}
                        style={{ background: analyticsDateRange.from === p.from ? "#4db8e822" : "var(--bg3)", color: analyticsDateRange.from === p.from ? "#4db8e8" : "var(--muted)", border: "1px solid var(--border)", fontSize: 10, padding: "4px 12px" }}>
                        {p.label}
                      </button>
                    ))}
                    <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
                      {hasDateFilter && <span style={{ fontSize: 10, color: "#4db8e8" }}>{totalRepairs} records in range</span>}
                      <button className="btn"
                        onClick={() => exportCSV([["Genset","Date","Type","Description","Technician","Cost","Status"], ...analyticsRepairs.map(r => [r.gensetId, r.date, r.type, r.description||"", r.technician||"", r.cost||0, r.status||""])], "analytics_repairs.csv")}
                        style={{ background: "#0d2035", color: "#4db8e8", border: "1px solid #4db8e833", fontSize: 10, padding: "5px 14px", fontWeight: 700 }}>
                        EXPORT CSV
                      </button>
                    </div>
                  </div>

                  {/* ── ROW 1: Fleet KPI Cards (clickable) ── */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr) repeat(3,1fr)", gap: 14 }}>
                    {[
                      { label: "FLEET SIZE", value: data.length, sub: `${locationCount} active sites`, color: "#4db8e8", icon: "⚙", onClick: null },
                      { label: "OPERATIONAL RATE", value: opRate + "%", sub: `${operationalNorm} of ${data.length} units`, color: "#22c55e", icon: "●",
                        onClick: () => { setFilterUnitStatus("Operational"); setView("table"); } },
                      { label: "TOTAL kVA CAPACITY", value: totalKvaCapacity.toLocaleString(), sub: `${offlineKva > 0 ? offlineKva.toLocaleString() + " kVA offline" : "All capacity online"}`, color: "#818cf8", icon: "⚡", onClick: null },
                      { label: "AVG RUNNING HRS", value: Math.round(avgHours).toLocaleString(), sub: `Median: ${Math.round(medianHours).toLocaleString()} hrs`, color: "#f59e0b", icon: "⏱", onClick: null },
                      { label: "TOTAL MAINT. COST", value: "₱" + (totalCost >= 1000 ? (totalCost/1000).toFixed(0) + "K" : totalCost.toLocaleString()), sub: `${totalRepairs} repair records`, color: "#fb923c", icon: "💰",
                        onClick: () => setView("repairs") },
                      { label: "CRITICAL UNITS", value: criticalCount, sub: `${highCount} high · ${noDataCount} no data`, color: "#ef4444", icon: "⚠",
                        onClick: () => { setFilterStatus("Critical"); setView("table"); } },
                    ].map(k => (
                      <div key={k.label}
                        onClick={k.onClick || undefined}
                        title={k.onClick ? `Click to filter: ${k.label}` : undefined}
                        style={{ background: "var(--bg2)", border: `1px solid ${k.color}33`, borderRadius: 10, padding: "16px 14px",
                          borderTop: `3px solid ${k.color}`, cursor: k.onClick ? "pointer" : "default",
                          transition: "transform .15s, box-shadow .15s" }}
                        onMouseEnter={e => { if(k.onClick) { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow=`0 6px 20px ${k.color}22`; }}}
                        onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
                        <div style={{ fontSize: 18, marginBottom: 4 }}>{k.icon}</div>
                        <div style={{ fontSize: 22, fontWeight: 700, color: k.color, letterSpacing: -0.5 }}>{k.value}</div>
                        <div style={{ fontSize: 9, color: "var(--muted)", letterSpacing: 1.5, marginTop: 2, textTransform: "uppercase" }}>{k.label}{k.onClick ? " ↗" : ""}</div>
                        <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 4 }}>{k.sub}</div>
                      </div>
                    ))}
                  </div>

                  {noDataCount > 0 && (() => {
                    const noDataUnits = data.filter(d => d.runningHours === null);
                    return (
                      <div style={{ background: "#1a1000", border: "1px solid #f59e0b44", borderRadius: 10, padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 18 }}>⚠️</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b", letterSpacing: 1 }}>
                            {noDataCount} UNIT{noDataCount !== 1 ? "S" : ""} MISSING RUNNING HOURS DATA
                          </div>
                          <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 3 }}>
                            Excluded from hour-based analytics. Add meter readings from each unit detail view.
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {noDataUnits.slice(0, 8).map(d => (
                            <span key={d.id}
                              onClick={() => { setSelected(d); setView("detail"); }}
                              style={{ background: "#f59e0b22", color: "#f59e0b", border: "1px solid #f59e0b33", borderRadius: 5, padding: "3px 9px", fontSize: 10, fontWeight: 700, cursor: "pointer" }}>
                              {d.id}
                            </span>
                          ))}
                          {noDataUnits.length > 8 && <span style={{ color: "var(--muted)", fontSize: 10 }}>+{noDataUnits.length - 8} more</span>}
                        </div>
                      </div>
                    );
                  })()}

                  {/* ── ENHANCEMENT 1: PREDICTIVE RISK ASSESSMENT ── */}
                  <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                      <div>
                        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>🔮 RISK FORECAST</div>
                        <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 3 }}>Months until critical maintenance needed</div>
                      </div>
                      <div style={{ fontSize: 10, color: "var(--dim)" }}>Top 6 at-risk units</div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 10 }}>
                      {data.filter(d => d.runningHours !== null)
                        .map(d => {
                          const hoursLeft = Math.max(0, HOUR_THRESHOLDS.high - (d.runningHours || 0));
                          const monthsLeft = hoursLeft > 0 ? Math.ceil((hoursLeft / 500)) : 0;
                          const riskLevel = monthsLeft < 1 ? "CRITICAL" : monthsLeft < 3 ? "HIGH" : monthsLeft < 6 ? "MEDIUM" : "LOW";
                          const riskColor = monthsLeft < 1 ? "#ef4444" : monthsLeft < 3 ? "#f59e0b" : monthsLeft < 6 ? "#facc15" : "#22c55e";
                          return { id: d.id, monthsLeft, riskLevel, riskColor, hours: d.runningHours, location: d.location };
                        })
                        .sort((a, b) => a.monthsLeft - b.monthsLeft)
                        .slice(0, 6)
                        .map(d => (
                          <div key={d.id} style={{ background: "var(--bg3)", border: `1px solid ${d.riskColor}44`, borderRadius: 8, padding: 12, cursor: "pointer", transition: "transform .15s, box-shadow .15s" }}
                            onClick={() => { setSelected(data.find(x => x.id === d.id)); setView("detail"); }}
                            onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow=`0 4px 12px ${d.riskColor}33`; }}
                            onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
                            <div style={{ color: "var(--accent)", fontWeight: 700, fontSize: 12, marginBottom: 4 }}>{d.id}</div>
                            <div style={{ fontSize: 9, color: "var(--dim)", marginBottom: 8, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.location}</div>
                            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 6 }}>
                              <span style={{ fontSize: 18, fontWeight: 700, color: d.riskColor }}>{d.monthsLeft}</span>
                              <span style={{ fontSize: 9, color: "var(--dim)" }}>months</span>
                            </div>
                            <div style={{ fontSize: 8, color: "var(--dim)", marginBottom: 6 }}>{d.hours.toLocaleString()} hrs</div>
                            <div style={{ background: d.riskColor + "33", color: d.riskColor, padding: "2px 6px", borderRadius: 4, fontSize: 8, fontWeight: 700, textAlign: "center" }}>
                              {d.riskLevel}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* ── ROW 2: Hour Distribution + Engine Maker ── */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                    {/* Hour distribution — bars are clickable to filter table */}
                    <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>RUNNING HOUR DISTRIBUTION</div>
                        <div style={{ fontSize: 10, color: "var(--dim)" }}>{validHours.length} units w/ data · click bar to filter</div>
                      </div>
                      {hourDistribution.map((b, i) => {
                        const maxC = Math.max(...hourDistribution.map(x => x.count));
                        const pct = maxC ? (b.count / maxC) * 100 : 0;
                        const totalPct = validHours.length ? ((b.count / validHours.length) * 100).toFixed(0) : 0;
                        const hColors = ["#38bdf8","#22c55e","#f59e0b","#fb923c","#ef4444"];
                        // Map bin labels to filterStatus values
                        const statusMap = { "0–5K":"Low","5K–10K":"Moderate","10K–20K":"Moderate","20K–35K":"High","35K+":"Critical" };
                        return (
                          <div key={b.label} style={{ marginBottom: 12 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 12 }}>
                              <span style={{ color: "var(--text)" }}>{b.label}</span>
                              <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
                                <span style={{ color: "var(--dim)", fontSize: 10 }}>{totalPct}%</span>
                                <span style={{ color: hColors[i], fontWeight: 700 }}>{b.count} units</span>
                              </span>
                            </div>
                            <div style={{ height: 12, background: "var(--bg3)", borderRadius: 6, overflow: "hidden", cursor: b.count > 0 ? "pointer" : "default" }}
                              title={b.count > 0 ? `Filter table: ${b.label}` : ""}
                              onClick={() => { if(b.count > 0 && statusMap[b.label]) { setFilterStatus(statusMap[b.label]); setView("table"); }}}>
                              <div style={{ height: "100%", width: pct + "%", background: `linear-gradient(90deg, ${hColors[i]}bb, ${hColors[i]})`, borderRadius: 6, transition: "width .5s ease" }} />
                            </div>
                          </div>
                        );
                      })}
                      <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, borderTop: "1px solid var(--border)", paddingTop: 14 }}>
                        {[
                          { label: "MIN", value: minHours.toLocaleString(), color: "#38bdf8" },
                          { label: "MEDIAN", value: Math.round(medianHours).toLocaleString(), color: "#34d399" },
                          { label: "AVG", value: Math.round(avgHours).toLocaleString(), color: "#f59e0b" },
                          { label: "MAX", value: maxHours.toLocaleString(), color: "#ef4444" },
                        ].map(s => (
                          <div key={s.label} style={{ textAlign: "center", background: "var(--bg3)", borderRadius: 6, padding: "8px 4px" }}>
                            <div style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.value}</div>
                            <div style={{ fontSize: 9, color: "var(--dim)", letterSpacing: 1.2, marginTop: 2 }}>{s.label} HRS</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Engine Maker — bars clickable to filter */}
                    <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>ENGINE MAKER DISTRIBUTION</div>
                        <div style={{ fontSize: 10, color: "var(--dim)" }}>{makerDist.length} brands · click to filter</div>
                      </div>
                      {makerDist.map(([maker, count], i) => {
                        const pct = (count / data.length) * 100;
                        const barPct = (count / makerDist[0][1]) * 100;
                        return (
                          <div key={maker} style={{ marginBottom: 10 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                              <span style={{ color: "var(--text)", cursor: "pointer" }}
                                onClick={() => { setFilterMaker(maker); setView("table"); }}
                                title={`Filter: ${maker}`}>{maker} ↗</span>
                              <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
                                <span style={{ color: "var(--dim)", fontSize: 10 }}>{pct.toFixed(0)}%</span>
                                <span style={{ color: COLORS[i % COLORS.length], fontWeight: 700 }}>{count}</span>
                              </span>
                            </div>
                            <div style={{ height: 10, background: "var(--bg3)", borderRadius: 5, overflow: "hidden", cursor: "pointer" }}
                              onClick={() => { setFilterMaker(maker); setView("table"); }}
                              title={`Filter table: ${maker}`}>
                              <div style={{ height: "100%", width: barPct + "%", background: `linear-gradient(90deg, ${COLORS[i % COLORS.length]}88, ${COLORS[i % COLORS.length]})`, borderRadius: 5, transition: "width .5s" }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* ── ROW 3: kVA + Voltage + Repair Types ── */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
                    {/* kVA Capacity */}
                    <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>kVA CAPACITY RANGE</div>
                        <button
                          title="Show detailed unit breakdown by kVA range"
                          onClick={() => setKvaInfoModal({ kvaGroups, data })}
                          style={{ background: "none", border: "1px solid var(--border2)", borderRadius: 5, color: "var(--accent)", cursor: "pointer", fontSize: 11, padding: "2px 7px", fontFamily: "'Courier New', monospace", fontWeight: 700, lineHeight: 1.4, transition: "background .15s" }}
                          onMouseEnter={e => e.currentTarget.style.background = "var(--bg3)"}
                          onMouseLeave={e => e.currentTarget.style.background = "none"}
                        >ℹ INFO</button>
                      </div>
                      <div style={{ fontSize: 10, color: "var(--dim)", marginBottom: 14 }}>
                        Total: {totalKvaCapacity.toLocaleString()} kVA
                        {offlineKva > 0 && <span style={{ color: "#ef4444", marginLeft: 8 }}>({offlineKva.toLocaleString()} kVA offline)</span>}
                      </div>
                      {kvaGroups.map(g => {
                        const pct = totalKvaUnits ? (g.count / totalKvaUnits) * 100 : 0;
                        return (
                          <div key={g.label} style={{ marginBottom: 10 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 11 }}>
                              <span style={{ color: "var(--text)" }}>{g.label}</span>
                              <span style={{ color: g.color, fontWeight: 700 }}>{g.count} units</span>
                            </div>
                            <div style={{ height: 8, background: "var(--bg3)", borderRadius: 4, overflow: "hidden" }}>
                              <div style={{ height: "100%", width: pct + "%", background: g.color, borderRadius: 4, opacity: 0.9 }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Voltage Distribution — clickable */}
                    <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                      <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 16 }}>OUTPUT VOLTAGE · click to filter</div>
                      {voltEntries.map(([volt, count], i) => {
                        const pct = (count / data.length) * 100;
                        const barPct = (count / voltEntries[0][1]) * 100;
                        return (
                          <div key={volt} style={{ marginBottom: 12, cursor: "pointer" }}
                            onClick={() => { setFilterVoltage(volt); setView("table"); }}
                            title={`Filter: ${volt}V`}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                              <span style={{ color: "var(--text)", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                                {React.createElement(VoltageDisplay, { voltage: volt })}
                                <span style={{ color: "var(--dim)", fontSize: 10 }}>↗</span>
                              </span>
                              <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
                                <span style={{ color: "var(--dim)", fontSize: 10 }}>{pct.toFixed(0)}%</span>
                                <span style={{ color: COLORS[(i+3) % COLORS.length], fontWeight: 700 }}>{count}</span>
                              </span>
                            </div>
                            <div style={{ height: 9, background: "var(--bg3)", borderRadius: 4, overflow: "hidden" }}>
                              <div style={{ height: "100%", width: barPct + "%", background: COLORS[(i+3) % COLORS.length], borderRadius: 4 }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                  </div>

                  {(() => {
                    const now = new Date();
                    const months = Array.from({ length: 12 }, (_, i) => {
                      const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
                      const key = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
                      const label = d.toLocaleString("en-PH", { month: "short" });
                      return { key, label };
                    });
                    const costByMo = {}, countByMo = {};
                    months.forEach(m => { costByMo[m.key] = 0; countByMo[m.key] = 0; });
                    analyticsRepairs.forEach(r => {
                      const mk = r.date ? r.date.slice(0, 7) : null;
                      if (mk && costByMo[mk] !== undefined) {
                        costByMo[mk] += parseFloat(r.cost) || 0;
                        countByMo[mk]++;
                      }
                    });
                    const maxCost = Math.max(...months.map(m => costByMo[m.key]), 1);
                    const chartTotal = months.reduce((s, m) => s + costByMo[m.key], 0);
                    const typeColors = {
                      "Preventive Maintenance": "#22c55e",
                      "Corrective Repair": "#f59e0b",
                      "Emergency Repair": "#ef4444",
                      "Overhaul": "#818cf8",
                    };
                    const costByMoType = {};
                    months.forEach(m => { costByMoType[m.key] = {}; });
                    analyticsRepairs.forEach(r => {
                      const mk = r.date ? r.date.slice(0, 7) : null;
                      if (mk && costByMoType[mk]) {
                        costByMoType[mk][r.type] = (costByMoType[mk][r.type] || 0) + (parseFloat(r.cost) || 0);
                      }
                    });
                    const nowKey = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
                    return (
                      <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                          <div>
                            <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 2 }}>MONTHLY MAINTENANCE COST TREND</div>
                            <div style={{ fontSize: 10, color: "var(--dim)" }}>
                              Last 12 months{hasDateFilter ? " (filtered)" : ""} · Total: <span style={{ color: "#fb923c", fontWeight: 700 }}>{"₱" + chartTotal.toLocaleString()}</span>
                            </div>
                          </div>
                          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                            <button
                              title="Show monthly breakdown table"
                              onClick={() => setMaintTrendModal({ months, costByMo, countByMo, costByMoType, chartTotal })}
                              style={{ background: "none", border: "1px solid var(--border2)", borderRadius: 5, color: "#fb923c", cursor: "pointer", fontSize: 11, padding: "2px 7px", fontFamily: "'Courier New', monospace", fontWeight: 700, lineHeight: 1.4, transition: "background .15s", whiteSpace: "nowrap" }}
                              onMouseEnter={e => e.currentTarget.style.background = "var(--bg3)"}
                              onMouseLeave={e => e.currentTarget.style.background = "none"}
                            >ℹ INFO</button>
                            {Object.entries(typeColors).map(([t, c]) => (
                              <div key={t} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                                <span style={{ fontSize: 9, color: "var(--muted)" }}>{t.split(" ")[0]}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        {chartTotal === 0 ? (
                          <div style={{ color: "var(--dim)", fontSize: 12, textAlign: "center", padding: "20px 0" }}>No cost data in this period.</div>
                        ) : (
                          <>
                            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 110, marginBottom: 6 }}>
                              {months.map(m => {
                                const total = costByMo[m.key];
                                const barH = total > 0 ? Math.max(4, (total / maxCost) * 100) : 0;
                                const types = costByMoType[m.key] || {};
                                const isNow = m.key === nowKey;
                                return (
                                  <div key={m.key}
                                    title={m.label + ": ₱" + total.toLocaleString() + " (" + countByMo[m.key] + " repairs)"}
                                    style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                                    {total > 0 && (
                                      <div style={{ fontSize: 8, color: "#fb923c", fontWeight: 700, whiteSpace: "nowrap" }}>
                                        {total >= 1000 ? Math.round(total / 1000) + "K" : String(total)}
                                      </div>
                                    )}
                                    <div style={{ width: "100%", height: barH, display: "flex", flexDirection: "column-reverse", borderRadius: "3px 3px 0 0", overflow: "hidden", outline: isNow ? "1px solid #818cf844" : "none" }}>
                                      {Object.entries(typeColors).map(([t, c]) => {
                                        const tc = types[t] || 0;
                                        const seg = maxCost > 0 ? (tc / maxCost) * 100 : 0;
                                        return seg > 0 ? <div key={t} style={{ width: "100%", height: seg, background: c, opacity: 0.85 }} /> : null;
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                            <div style={{ display: "flex", gap: 6 }}>
                              {months.map(m => (
                                <div key={m.key} style={{ flex: 1, textAlign: "center", fontSize: 9, color: "var(--muted)" }}>{m.label}</div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })()}

                  {/* ── ENHANCEMENT 2: UNIT PERFORMANCE INDEX ── */}
                  <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                      <div>
                        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>⭐ PERFORMANCE RANKING</div>
                        <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 3 }}>Based on reliability & cost-efficiency</div>
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
                      {(() => {
                        const costByUnit = {};
                        const repairCountByUnit = {};
                        Object.entries(activeRepairHistory).forEach(([unitId, repairs]) => {
                          repairCountByUnit[unitId] = repairs.length;
                          costByUnit[unitId] = repairs.reduce((s, r) => s + (parseFloat(r.cost) || 0), 0);
                        });

                        return data
                          .map(d => {
                            const uptime = Math.max(0, 100 - (repairCountByUnit[d.id] || 0) * 3);
                            const costPenalty = Math.max(0, 1 - ((costByUnit[d.id] || 0) / 50000));
                            const performanceScore = Math.round(uptime * costPenalty);
                            return { ...d, performanceScore, uptime, costPenalty };
                          })
                          .sort((a, b) => b.performanceScore - a.performanceScore)
                          .slice(0, 4)
                          .map((d, i) => (
                            <div key={d.id} onClick={() => { setSelected(d); setView("detail"); }}
                              style={{ background: "var(--bg3)", border: `1px solid ${["#22c55e", "#f59e0b", "#fb923c", "#ef4444"][i]}44`,
                                      borderRadius: 8, padding: 12, cursor: "pointer", transition: "transform .15s" }}
                              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; }}
                              onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; }}>
                              <div style={{ fontSize: 11, fontWeight: 700, color: ["#22c55e", "#f59e0b", "#fb923c", "#ef4444"][i], marginBottom: 4 }}>
                                #{i + 1} PERFORMER
                              </div>
                              <div style={{ color: "var(--accent)", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{d.id}</div>
                              <div style={{ fontSize: 9, color: "var(--dim)", marginBottom: 8 }}>{d.location}</div>
                              <div style={{ fontSize: 18, fontWeight: 700, color: ["#22c55e", "#f59e0b", "#fb923c", "#ef4444"][i], marginBottom: 4 }}>
                                {d.performanceScore}
                              </div>
                              <div style={{ height: 4, background: "var(--bg)", borderRadius: 2, overflow: "hidden", marginBottom: 8 }}>
                                <div style={{ height: "100%", width: d.performanceScore + "%", background: ["#22c55e", "#f59e0b", "#fb923c", "#ef4444"][i] }} />
                              </div>
                              <div style={{ fontSize: 8, color: "var(--dim)" }}>
                                Uptime: {d.uptime.toFixed(0)}%
                              </div>
                            </div>
                          ));
                      })()}
                    </div>
                  </div>

                  {/* ── ENHANCEMENT 3: COST EFFICIENCY METRICS ── */}
                  <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                    <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 16 }}>
                      💵 COST EFFICIENCY METRICS
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12 }}>
                      {(() => {
                        const costPerKva = totalKvaCapacity > 0 ? (totalCost / totalKvaCapacity).toFixed(0) : "—";
                        const costPerRepair = totalRepairs > 0 ? (totalCost / totalRepairs).toFixed(0) : "—";
                        const costPerUnit = data.length > 0 ? (totalCost / data.length).toFixed(0) : "—";
                        const repairFreq = data.length > 0 ? (totalRepairs / data.length).toFixed(1) : "—";
                        return [
                          { label: "Cost/kVA", value: costPerKva, unit: "₱", color: "#818cf8" },
                          { label: "Cost/Repair", value: costPerRepair, unit: "₱", color: "#f59e0b" },
                          { label: "Cost/Unit", value: costPerUnit, unit: "₱", color: "#fb923c" },
                          { label: "Repairs/Unit", value: repairFreq, unit: "avg", color: "#22c55e" },
                        ];
                      })().map(m => (
                        <div key={m.label} style={{ background: "var(--bg3)", borderRadius: 6, padding: 12 }}>
                          <div style={{ fontSize: 9, color: "var(--dim)", marginBottom: 6, letterSpacing: 0.5 }}>{m.label}</div>
                          <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
                            <div style={{ fontSize: 16, fontWeight: 700, color: m.color }}>{m.value}</div>
                            <div style={{ fontSize: 9, color: "var(--dim)" }}>{m.unit}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ── ROW 4: PM Compliance + High-Hours No PM ── */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }}>

                    {/* High-hours units with NO PM scheduled — Risk Blind Spots */}
                    <div style={{ background: "var(--bg2)", border: `1px solid ${highHoursNoPm.length > 0 ? "#f59e0b44" : "var(--border)"}`, borderRadius: 10, padding: 20 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                        <div>
                          <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>PM RISK BLIND SPOTS</div>
                          <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 3 }}>High-hours units with no PM schedule set</div>
                        </div>
                        {highHoursNoPm.length > 0 && (
                          <span style={{ background: "#f59e0b22", color: "#f59e0b", border: "1px solid #f59e0b44", padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>
                            {highHoursNoPm.length} AT RISK
                          </span>
                        )}
                      </div>
                      {highHoursNoPm.length === 0 ? (
                        <div style={{ color: "#22c55e", fontSize: 12, padding: "12px 0" }}>
                          ✔ All high-hours units have PM schedules configured.
                        </div>
                      ) : (
                        <div style={{ maxHeight: 220, overflowY: "auto" }}>
                          {highHoursNoPm.sort((a,b) => b.runningHours - a.runningHours).map(d => {
                            const st = getHourStatus(d.runningHours);
                            return (
                              <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border)", cursor: "pointer" }}
                                onClick={() => { setSelected(d); setView("detail"); }}>
                                <span style={{ color: "var(--accent)", fontWeight: 700, fontSize: 12, minWidth: 60 }}>{d.id}</span>
                                <span style={{ flex: 1, fontSize: 10, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.location}</span>
                                <span style={{ background: st.bg, color: st.color, padding: "2px 7px", borderRadius: 4, fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
                                  {d.runningHours.toLocaleString()} hrs
                                </span>
                                <span style={{ color: "#f59e0b", fontSize: 10 }}>SET PM →</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* ── ENHANCEMENT 4: USAGE TREND ANALYSIS ── */}
                  <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                    <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 16 }}>
                      📈 HIGHEST USAGE RATE (estimated)
                    </div>
                    {data.filter(d => d.runningHours !== null)
                      .map(d => ({
                        ...d,
                        estimatedMonthly: (d.runningHours / 12),
                      }))
                      .sort((a, b) => b.estimatedMonthly - a.estimatedMonthly)
                      .slice(0, 5)
                      .map((d, i) => (
                        <div key={d.id} style={{ marginBottom: i < 4 ? 10 : 0, paddingBottom: i < 4 ? 10 : 0, borderBottom: i < 4 ? "1px solid var(--border)" : "none" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                            <span style={{ color: "var(--accent)", fontWeight: 600, fontSize: 12, cursor: "pointer" }}
                              onClick={() => { setSelected(d); setView("detail"); }}>
                              {d.id} ↗
                            </span>
                            <span style={{ fontSize: 11, fontWeight: 700, color: d.estimatedMonthly > 700 ? "#ef4444" : d.estimatedMonthly > 500 ? "#f59e0b" : "#22c55e" }}>
                              {d.estimatedMonthly.toFixed(0)} hrs/mo
                            </span>
                          </div>
                          <div style={{ height: 6, background: "var(--bg3)", borderRadius: 3, overflow: "hidden" }}>
                            <div style={{ height: "100%", width: Math.min(100, (d.estimatedMonthly / 1000) * 100) + "%",
                                        background: d.estimatedMonthly > 700 ? "#ef4444" : d.estimatedMonthly > 500 ? "#f59e0b" : "#22c55e" }} />
                          </div>
                        </div>
                      ))}
                  </div>

                  {/* ── ROW 5: Top 10 by Running Hours ── */}
                  <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>

                    {/* Maintenance Cost Analysis */}
                    <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>MAINTENANCE COST ANALYSIS</div>
                        <button className="btn" onClick={() => setView("repairs")}
                          style={{ background: "transparent", color: "#f59e0b", border: "1px solid #f59e0b44", fontSize: 10, padding: "4px 10px" }}>
                          VIEW REPAIRS →
                        </button>
                      </div>
                      {(() => {
                        const avgCostPerUnit = data.length > 0 ? totalCost / data.length : 0;
                        const avgCostPerRepair = totalRepairs > 0 ? totalCost / totalRepairs : 0;
                        const costPerHourFleet = totalHours > 0 ? (totalCost / totalHours).toFixed(2) : "N/A";
                        const sortedByRepairCost = Object.entries(activeRepairHistory)
                          .map(([id, repairs]) => ({ id, total: repairs.reduce((s,r) => s + (parseFloat(r.cost)||0), 0) }))
                          .filter(x => x.total > 0)
                          .sort((a,b) => b.total - a.total).slice(0, 5);
                        return (
                          <>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                              {[
                                { label: "Total Fleet Cost", value: "₱" + totalCost.toLocaleString(), color: "#f59e0b" },
                                { label: "Avg per Unit", value: "₱" + Math.round(avgCostPerUnit).toLocaleString(), color: "#38bdf8" },
                                { label: "Avg per Repair", value: "₱" + Math.round(avgCostPerRepair).toLocaleString(), color: "#818cf8" },
                                { label: "Cost/Hr (fleet)", value: costPerHourFleet === "N/A" ? "N/A" : "₱" + costPerHourFleet, color: "#34d399" },
                              ].map(m => (
                                <div key={m.label} style={{ background: "var(--bg3)", borderRadius: 8, padding: "10px 12px" }}>
                                  <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>{m.label}</div>
                                  <div style={{ fontSize: 14, fontWeight: 700, color: m.color }}>{m.value}</div>
                                </div>
                              ))}
                            </div>
                            <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: 1.5, marginBottom: 8, fontWeight: 700 }}>TOP 5 HIGHEST COST UNITS</div>
                            {sortedByRepairCost.length === 0 ? (
                              <div style={{ color: "var(--dim)", fontSize: 11 }}>No repair cost data recorded yet.</div>
                            ) : sortedByRepairCost.map((item, i) => (
                              <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, cursor: "pointer" }}
                                onClick={() => { const d = data.find(x => x.id === item.id); if(d) { setSelected(d); setView("detail"); } }}>
                                <span style={{ fontSize: 9, color: "var(--dim)", minWidth: 14 }}>#{i+1}</span>
                                <span style={{ color: "var(--accent)", fontWeight: 700, fontSize: 12, minWidth: 60 }}>{item.id}</span>
                                <div style={{ flex: 1, height: 6, background: "var(--bg3)", borderRadius: 3, overflow: "hidden" }}>
                                  <div style={{ height: "100%", width: (item.total / sortedByRepairCost[0].total * 100) + "%", background: "#f59e0b", borderRadius: 3 }} />
                                </div>
                                <span style={{ fontSize: 11, color: "#f59e0b", fontWeight: 600, minWidth: 90, textAlign: "right" }}>₱{item.total.toLocaleString()}</span>
                              </div>
                            ))}
                          </>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Phase 2: repeat faults, bad actors, fuel efficiency */}
                  {(() => {
                    const byUnit = {};
                    Object.entries(repairHistory || {}).forEach(([gid, rs]) => (rs || []).forEach(r => {
                      const u = byUnit[gid] = byUnit[gid] || { id: gid, repairs: 0, corr: 0, emerg: 0, cost: 0, corrCost: 0, downtime: 0 };
                      u.repairs++; u.cost += parseFloat(r.cost) || 0;
                      if (r.type === "Corrective Repair") { u.corr++; u.corrCost += parseFloat(r.cost) || 0; }
                      if (r.type === "Emergency Repair") { u.emerg++; u.corrCost += parseFloat(r.cost) || 0; }
                      u.downtime += parseFloat(r.downtimeHours) || 0;
                    }));
                    const badActors = Object.values(byUnit).filter(u => u.corr > 0 || u.emerg > 0).sort((a, b) => b.corrCost - a.corrCost).slice(0, 5);
                    const repeats = [];
                    Object.entries(repairHistory || {}).forEach(([gid, rs]) => {
                      const groups = {};
                      (rs || []).filter(r => r.type === "Corrective Repair" || r.type === "Emergency Repair").forEach(r => {
                        const g = groups[r.type] = groups[r.type] || { count: 0, cost: 0 };
                        g.count++; g.cost += parseFloat(r.cost) || 0;
                      });
                      Object.entries(groups).forEach(([type, g]) => { if (g.count >= 2) repeats.push({ gid, type, count: g.count, cost: g.cost }); });
                    });
                    repeats.sort((a, b) => b.count - a.count || b.cost - a.cost);
                    const downRows = [];
                    Object.values(repairHistory || {}).forEach(rs => (rs || []).forEach(r => { if (parseFloat(r.downtimeHours) > 0) downRows.push(parseFloat(r.downtimeHours)); }));
                    const mttr = downRows.length ? (downRows.reduce((s, v) => s + v, 0) / downRows.length).toFixed(1) : "-";
                    const fuelRows = data.map(u => {
                      const entries = [...(fuelLog[u.id] || [])].sort((a, b) => new Date(a.date) - new Date(b.date));
                      const vals = [];
                      for (let i = 1; i < entries.length; i++) { const dh = (entries[i].hours != null && entries[i - 1] && entries[i - 1].hours != null) ? entries[i].hours - entries[i - 1].hours : null; if (dh && dh > 0) vals.push(entries[i].litres / dh); }
                      return vals.length ? { u, avg: vals.reduce((s, v) => s + v, 0) / vals.length, n: vals.length } : null;
                    }).filter(Boolean).sort((a, b) => b.avg - a.avg);
                    const fuelAvgs = fuelRows.map(f => f.avg).slice().sort((a, b) => a - b);
                    const fuelMedian = fuelAvgs.length ? fuelAvgs[Math.floor(fuelAvgs.length / 2)] : null;
                    const locOf = id => (data.find(d => d.id === id) || {}).location || "-";
                    const card = { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 };
                    const title = (t) => (<div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 4 }}>{t}</div>);
                    return (
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                        <div style={card}>
                          {title("REPEAT FAULTS & BAD ACTORS")}
                          <div style={{ fontSize: 10, color: "var(--dim)", marginBottom: 10 }}>Same unit with 2+ corrective/emergency repairs of one type; and highest corrective spenders. Fleet MTTR (avg downtime per job with downtime recorded): <b>{mttr} hrs</b></div>
                          {repeats.length === 0 && badActors.length === 0 ? (<div style={{ fontSize: 12, color: "var(--muted)" }}>No corrective/emergency history recorded yet.</div>) : (
                            <div>
                              {repeats.slice(0, 5).map((r, i) => (
                                <div key={"rep" + i} style={{ fontSize: 12, padding: "6px 0", borderBottom: "1px solid var(--border)" }}>
                                  <b>{r.gid}</b> ({locOf(r.gid)}) - {r.count}x {r.type} - {"\u20b1"}{Math.round(r.cost).toLocaleString()}
                                </div>
                              ))}
                              <div style={{ fontSize: 10, color: "var(--dim)", letterSpacing: 1, margin: "10px 0 4px" }}>TOP CORRECTIVE SPENDERS</div>
                              {badActors.map((u, i) => (
                                <div key={"bad" + i} style={{ fontSize: 12, padding: "6px 0", borderBottom: "1px solid var(--border)" }}>
                                  <b>{u.id}</b> ({locOf(u.id)}) - {"\u20b1"}{Math.round(u.corrCost).toLocaleString()} corrective/emergency{u.downtime > 0 ? " - downtime " + u.downtime + " hrs" : ""} ({u.corr} corr / {u.emerg} emerg)
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <div style={card}>
                          {title("FUEL EFFICIENCY (FROM FUEL LOG)")}
                          <div style={{ fontSize: 10, color: "var(--dim)", marginBottom: 10 }}>Average L/hr per unit from recorded fills. Units well above the fleet median ({fuelMedian !== null ? fuelMedian.toFixed(2) + " L/hr" : "-"}) warrant a leak/theft/load check. {fuelRows.length} units with computable data.</div>
                          {fuelRows.length === 0 ? (<div style={{ fontSize: 12, color: "var(--muted)" }}>No fuel entries with meter hours yet - log fuel at each fill (Unit Detail -> Fuel Log) to populate this.</div>) : (
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                              <thead><tr>{["Unit", "Location", "Avg L/hr", "Intervals"].map(h => <th key={h} style={{ textAlign: "left", padding: "6px 8px", borderBottom: "2px solid var(--border)", color: "var(--muted)" }}>{h}</th>)}</tr></thead>
                              <tbody>
                                {fuelRows.slice(0, 8).map((f, i) => (
                                  <tr key={i}><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)", fontWeight: 700 }}>{f.u.id}</td><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{f.u.location || "-"}</td><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)", color: fuelMedian !== null && f.avg > fuelMedian * 1.5 ? "#ef4444" : "inherit", fontWeight: 700 }}>{f.avg.toFixed(2)}</td><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{f.n}</td></tr>
                                ))}
                              </tbody>
                            </table>
                          )}
                        </div>
                      </div>
                    );
                  })()}


                  {/* ── ROW 8: Running Hours Trend Chart ── */}
                  {(() => {
                    // Build a unified timeline across all logged units
                    // Collect all unique months from hoursLog
                    const allEntries = [];
                    Object.entries(activeHoursLog).forEach(([id, entries]) => {
                      (entries || []).forEach(e => allEntries.push({ id, date: e.date, hours: e.hours }));
                    });
                    // Get units that have at least 2 readings (can compute delta)
                    const trendUnits = Object.entries(activeHoursLog)
                      .map(([id, entries]) => {
                        const sorted = [...(entries||[])].sort((a,b) => new Date(a.date)-new Date(b.date));
                        if (sorted.length < 2) return null;
                        const days = (new Date(sorted[sorted.length-1].date) - new Date(sorted[0].date)) / 86400000;
                        if (days <= 0) return null;
                        const dailyRate = (sorted[sorted.length-1].hours - sorted[0].hours) / days;
                        const unit = data.find(d => d.id === id);
                        return { id, entries: sorted, dailyRate, currentHours: sorted[sorted.length-1].hours, unit };
                      })
                      .filter(Boolean)
                      .sort((a,b) => b.dailyRate - a.dailyRate);

                    // Build sparkline points for each unit: normalize to 0-100 height
                    const chartColors = ["#4db8e8","#22c55e","#f59e0b","#818cf8","#fb923c","#34d399","#f472b6","#facc15"];

                    // Build a 12-month usage rate chart (hours added per month across fleet)
                    const now = new Date();
                    const months12 = Array.from({length:12}, (_,i) => {
                      const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
                      return { key: `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`, label: d.toLocaleString('en-PH',{month:'short'}), year: d.getFullYear(), month: d.getMonth() };
                    });
                    // For each unit with log entries, compute hours-added per month
                    const monthlyFleetHours = {};
                    months12.forEach(m => { monthlyFleetHours[m.key] = 0; });
                    Object.entries(activeHoursLog).forEach(([id, entries]) => {
                      const sorted = [...(entries||[])].sort((a,b) => new Date(a.date)-new Date(b.date));
                      for (let i = 1; i < sorted.length; i++) {
                        const prev = sorted[i-1], curr = sorted[i];
                        const mKey = curr.date.slice(0,7);
                        if (monthlyFleetHours[mKey] !== undefined) {
                          monthlyFleetHours[mKey] += Math.max(0, curr.hours - prev.hours);
                        }
                      }
                    });
                    const monthValues = months12.map(m => monthlyFleetHours[m.key] || 0);
                    const maxMonthVal = Math.max(...monthValues, 1);

                    return (
                      <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                          <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>RUNNING HOURS TREND — FLEET ACTIVITY (LAST 12 MONTHS)</div>
                          <div style={{ fontSize: 10, color: "var(--dim)" }}>{trendUnits.length} units with logged data</div>
                        </div>
                        <div style={{ fontSize: 10, color: "var(--dim)", marginBottom: 18 }}>Hours added per month across all tracked units. Higher bars = heavier fleet utilization.</div>

                        {/* Monthly bar chart */}
                        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 80, marginBottom: 6 }}>
                          {months12.map((m, i) => {
                            const val = monthlyFleetHours[m.key] || 0;
                            const barH = maxMonthVal > 0 ? Math.max(2, (val / maxMonthVal) * 76) : 2;
                            const isCurrentMonth = m.key === `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
                            return (
                              <div key={m.key} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}
                                title={`${m.label} ${m.year}: ${val.toFixed(0)} hrs added`}>
                                <div style={{ fontSize: 9, color: val > 0 ? "#4db8e8" : "var(--dim)", fontWeight: val > 0 ? 700 : 400 }}>
                                  {val > 0 ? val.toFixed(0) : ""}
                                </div>
                                <div style={{ width: "100%", height: barH,
                                  background: isCurrentMonth ? "#818cf8" : val > 0 ? `linear-gradient(0deg, #4db8e888, #4db8e8dd)` : "var(--bg3)",
                                  borderRadius: "3px 3px 0 0", transition: "height .4s ease" }} />
                              </div>
                            );
                          })}
                        </div>
                        <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
                          {months12.map(m => (
                            <div key={m.key} style={{ flex: 1, textAlign: "center", fontSize: 9, color: "var(--muted)" }}>{m.label}</div>
                          ))}
                        </div>

                        {/* Per-unit sparklines for units with logs */}
                        {trendUnits.length === 0 ? (
                          <div style={{ color: "var(--dim)", fontSize: 12, padding: "12px 0" }}>
                            No hours log data yet. Add meter readings from any unit's detail view to see trends here.
                          </div>
                        ) : (
                          <>
                            <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: 1.5, fontWeight: 700, marginBottom: 12 }}>UNIT UTILIZATION RATES (BY AVG DAILY HOURS)</div>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                              {trendUnits.map((tu, i) => {
                                const col = chartColors[i % chartColors.length];
                                const st = getHourStatus(tu.currentHours);
                                // Sparkline: normalize entries to a 60px wide SVG
                                const pts = tu.entries;
                                const minH = Math.min(...pts.map(p=>p.hours));
                                const maxH = Math.max(...pts.map(p=>p.hours));
                                const range = maxH - minH || 1;
                                const W = 80, H = 28;
                                const svgPts = pts.map((p, idx) => {
                                  const x = pts.length > 1 ? (idx / (pts.length-1)) * W : W/2;
                                  const y = H - ((p.hours - minH) / range) * (H-4) - 2;
                                  return `${x},${y}`;
                                }).join(" ");
                                return (
                                  <div key={tu.id} style={{ background: "var(--bg3)", borderRadius: 8, padding: "10px 12px", display: "flex", alignItems: "center", gap: 12,
                                    cursor: "pointer", border: `1px solid ${col}22` }}
                                    onClick={() => { if(tu.unit) { setSelected(tu.unit); setView("detail"); }}}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = col+"88"}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = col+"22"}>
                                    <div style={{ minWidth: 56 }}>
                                      <div style={{ color: col, fontWeight: 700, fontSize: 12 }}>{tu.id}</div>
                                      <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>{tu.entries.length} readings</div>
                                    </div>
                                    {/* Sparkline SVG */}
                                    <svg width={W} height={H} style={{ flexShrink: 0 }}>
                                      <polyline points={svgPts} fill="none" stroke={col} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
                                      {pts.length > 0 && (() => {
                                        const lastPt = svgPts.split(" ").pop().split(",");
                                        return <circle cx={lastPt[0]} cy={lastPt[1]} r="2.5" fill={col} />;
                                      })()}
                                    </svg>
                                    <div style={{ flex: 1, textAlign: "right" }}>
                                      <div style={{ fontSize: 13, fontWeight: 700, color: st.color }}>{tu.currentHours.toLocaleString()}</div>
                                      <div style={{ fontSize: 9, color: "var(--dim)" }}>hrs total</div>
                                      <div style={{ fontSize: 10, color: col, fontWeight: 600, marginTop: 2 }}>{tu.dailyRate.toFixed(1)} hrs/day</div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })()}

                  {/* ── ROW 9: Repair Frequency Heatmap ── */}
                  {(() => {
                    // Build month × repair-type matrix for last 12 months
                    const now = new Date();
                    const months12 = Array.from({length:12}, (_,i) => {
                      const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
                      return { key: `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`, label: d.toLocaleString('en-PH',{month:'short'}), abbr: d.toLocaleString('en-PH',{month:'short'}) };
                    });
                    // allRepairs from parent scope useMemo
                    // Count repairs per month
                    const repairsByMonth = {};
                    months12.forEach(m => { repairsByMonth[m.key] = { total: 0, PM: 0, Corrective: 0, Emergency: 0, Overhaul: 0 }; });
                    allRepairs.forEach(r => {
                      const mk = r.date?.slice(0,7);
                      if (mk && repairsByMonth[mk]) {
                        repairsByMonth[mk].total++;
                        if (r.type === "Preventive Maintenance") repairsByMonth[mk].PM++;
                        else if (r.type === "Corrective Repair") repairsByMonth[mk].Corrective++;
                        else if (r.type === "Emergency Repair") repairsByMonth[mk].Emergency++;
                        else if (r.type === "Overhaul") repairsByMonth[mk].Overhaul++;
                      }
                    });
                    const maxMonthRepairs = Math.max(...months12.map(m => repairsByMonth[m.key]?.total || 0), 1);
                    // Monthly cost
                    const costByMonth = {};
                    months12.forEach(m => { costByMonth[m.key] = 0; });
                    allRepairs.forEach(r => {
                      const mk = r.date?.slice(0,7);
                      if (mk && costByMonth[mk] !== undefined) costByMonth[mk] += parseFloat(r.cost) || 0;
                    });
                    const maxCost = Math.max(...months12.map(m => costByMonth[m.key]), 1);

                    // All-time: count by month-of-year (seasonality)
                    const seasonality = Array(12).fill(0);
                    const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
                    allRepairs.forEach(r => {
                      if (r.date) { const m = parseInt(r.date.slice(5,7)) - 1; if (m >= 0 && m < 12) seasonality[m]++; }
                    });
                    const maxSeason = Math.max(...seasonality, 1);

                    return (
                      <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 20 }}>
                        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 4 }}>REPAIR FREQUENCY HEATMAP — LAST 12 MONTHS</div>
                        <div style={{ fontSize: 10, color: "var(--dim)", marginBottom: 18 }}>Repair activity by month. Darker = more repairs. Useful for budget planning and identifying seasonal patterns.</div>

                        {allRepairs.length === 0 ? (
                          <div style={{ color: "var(--dim)", fontSize: 12, padding: "12px 0" }}>No repair records yet. Add repairs from any unit's detail view.</div>
                        ) : (
                          <>
                            {/* Heatmap grid */}
                            <div style={{ display: "grid", gridTemplateColumns: `repeat(12, 1fr)`, gap: 6, marginBottom: 8 }}>
                              {months12.map(m => {
                                const cnt = repairsByMonth[m.key]?.total || 0;
                                const intensity = cnt / maxMonthRepairs;
                                const cost = costByMonth[m.key] || 0;
                                // Color: blue tint → orange for high frequency
                                const r = Math.round(13 + intensity * 230);
                                const g = Math.round(148 * (1 - intensity * 0.7));
                                const b = Math.round(232 * (1 - intensity) + 68 * intensity);
                                const bg = cnt === 0 ? "var(--bg3)" : `rgb(${r},${g},${b})`;
                                return (
                                  <div key={m.key} title={`${m.label}: ${cnt} repair${cnt!==1?"s":""} · ₱${cost.toLocaleString()}`}
                                    style={{ aspectRatio: "1", borderRadius: 6, background: bg, display: "flex", flexDirection: "column",
                                      alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "transform .15s" }}
                                    onMouseEnter={e => e.currentTarget.style.transform="scale(1.08)"}
                                    onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
                                    onClick={() => setView("repairs")}>
                                    <div style={{ fontSize: cnt > 0 ? 16 : 13, fontWeight: 700, color: intensity > 0.4 ? "#fff" : intensity > 0 ? "var(--text)" : "var(--dim)" }}>{cnt || "·"}</div>
                                    <div style={{ fontSize: 8, color: intensity > 0.4 ? "#ffffffcc" : "var(--muted)" }}>{m.abbr}</div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Repair type breakdown per month stacked mini bars */}
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                              {[
                                { key: "PM", label: "Preventive Maint.", color: "#22c55e" },
                                { key: "Corrective", label: "Corrective Repair", color: "#f59e0b" },
                                { key: "Emergency", label: "Emergency Repair", color: "#ef4444" },
                              ].map(rt => {
                                const total = months12.reduce((s,m) => s + (repairsByMonth[m.key]?.[rt.key]||0), 0);
                                const peak = months12.reduce((s,m) => Math.max(s, repairsByMonth[m.key]?.[rt.key]||0), 0);
                                const peakMonth = peak > 0 ? months12.find(m => (repairsByMonth[m.key]?.[rt.key]||0) === peak)?.label : "—";
                                return (
                                  <div key={rt.key} style={{ background: "var(--bg3)", borderRadius: 8, padding: "10px 12px" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                                      <span style={{ color: rt.color, fontSize: 10, fontWeight: 700 }}>{rt.label}</span>
                                      <span style={{ color: rt.color, fontWeight: 700 }}>{total}</span>
                                    </div>
                                    <div style={{ fontSize: 9, color: "var(--dim)" }}>Peak: {peakMonth}{peak > 0 ? ` (${peak})` : ""}</div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Seasonality — all-time pattern */}
                            {allRepairs.length > 12 && (
                              <>
                                <div style={{ fontSize: 9, color: "var(--muted)", letterSpacing: 1.5, marginTop: 16, marginBottom: 8, fontWeight: 700 }}>ALL-TIME SEASONALITY (WHICH MONTHS HISTORICALLY SEE THE MOST REPAIRS)</div>
                                <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 36 }}>
                                  {seasonality.map((cnt, i) => {
                                    const h = maxSeason > 0 ? Math.max(cnt > 0 ? 2 : 0, (cnt/maxSeason)*34) : 0;
                                    const isPeak = cnt === maxSeason && maxSeason > 0;
                                    return (
                                      <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                                        {isPeak && <div style={{ fontSize: 7, color: "#ef4444", fontWeight: 700 }}>▲</div>}
                                        <div style={{ width: "100%", height: h, background: isPeak ? "#ef4444" : "#4db8e866", borderRadius: "2px 2px 0 0" }} />
                                      </div>
                                    );
                                  })}
                                </div>
                                <div style={{ display: "flex", gap: 4 }}>
                                  {monthNames.map(m => (
                                    <div key={m} style={{ flex: 1, textAlign: "center", fontSize: 8, color: "var(--muted)" }}>{m}</div>
                                  ))}
                                </div>
                              </>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })()}

                  {/* ── ROW 10: Overhaul Watch List ── */}
                  {(() => {
                    const OVERHAUL_THRESHOLD = 40000;
                    const OVERHAUL_WARNING   = 35000;
                    const OVERHAUL_WATCH     = 25000;

                    // Compute overhaul risk for all units with hours
                    const overhaulList = data
                      .filter(d => d.runningHours !== null)
                      .map(d => {
                        const hrs = d.runningHours;
                        const toOverhaul = OVERHAUL_THRESHOLD - hrs;
                        const pct = Math.min(100, (hrs / OVERHAUL_THRESHOLD) * 100);
                        // Estimated days to overhaul threshold based on avg daily rate
                        const avgDaily = getAvgDailyHours(d.id);
                        const estDays = avgDaily > 0 && toOverhaul > 0 ? Math.ceil(toOverhaul / avgDaily) : null;
                        let risk, riskColor, riskBg;
                        if (hrs >= OVERHAUL_THRESHOLD) { risk = "OVERDUE"; riskColor = "#ef4444"; riskBg = "#3b0a0a"; }
                        else if (hrs >= OVERHAUL_WARNING) { risk = "CRITICAL"; riskColor = "#ef4444"; riskBg = "#2d0606"; }
                        else if (hrs >= OVERHAUL_WATCH)   { risk = "WARNING"; riskColor = "#f59e0b"; riskBg = "#2d1a00"; }
                        else return null; // below watch threshold — not shown
                        return { ...d, toOverhaul, pct, estDays, avgDaily, risk, riskColor, riskBg };
                      })
                      .filter(Boolean)
                      .sort((a,b) => b.runningHours - a.runningHours);

                    // Summary counts
                    const overdueCount  = overhaulList.filter(d => d.risk === "OVERDUE").length;
                    const criticalCount = overhaulList.filter(d => d.risk === "CRITICAL").length;
                    const warningCount  = overhaulList.filter(d => d.risk === "WARNING").length;

                    // Fleet overhaul budget estimate (rough: overhaul cost ≈ ₱200,000 per unit avg for this fleet)
                    const EST_OVERHAUL_COST = 200000;

                    return (
                      <div style={{ background: "var(--bg2)", border: `1px solid ${overdueCount > 0 ? "#ef444455" : criticalCount > 0 ? "#ef444433" : "var(--border)"}`, borderRadius: 10, padding: 20 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                          <div>
                            <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700 }}>🔩 ENGINE OVERHAUL WATCH LIST</div>
                            <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 3 }}>Units approaching or exceeding 40,000 hr engine overhaul threshold</div>
                          </div>
                          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
                            {overdueCount > 0  && <span style={{ background: "#3b0a0a", color: "#ef4444", border: "1px solid #ef444444", padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>⛔ {overdueCount} OVERDUE</span>}
                            {criticalCount > 0 && <span style={{ background: "#2d0606", color: "#fb923c", border: "1px solid #fb923c44", padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>🔴 {criticalCount} CRITICAL</span>}
                            {warningCount > 0  && <span style={{ background: "#2d1a00", color: "#f59e0b", border: "1px solid #f59e0b44", padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>🟡 {warningCount} WARNING</span>}
                          </div>
                        </div>

                        {overhaulList.length === 0 ? (
                          <div style={{ color: "#22c55e", fontSize: 12, padding: "12px 0" }}>
                            ✔ No units have reached the overhaul watch threshold (25,000 hrs). Fleet is within safe operating range.
                          </div>
                        ) : (
                          <>
                            {/* Budget estimate banner */}
                            {(overdueCount + criticalCount) > 0 && (
                              <div style={{ background: "#1a0a00", border: "1px solid #f59e0b44", borderRadius: 8, padding: "10px 16px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div>
                                  <div style={{ fontSize: 11, color: "#f59e0b", fontWeight: 700 }}>⚠ ESTIMATED OVERHAUL BUDGET REQUIRED</div>
                                  <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 2 }}>Based on {overdueCount + criticalCount} units needing overhaul at est. ₱{EST_OVERHAUL_COST.toLocaleString()}/unit</div>
                                </div>
                                <div style={{ fontSize: 22, fontWeight: 700, color: "#f59e0b" }}>₱{((overdueCount + criticalCount) * EST_OVERHAUL_COST).toLocaleString()}</div>
                              </div>
                            )}

                            {/* Table */}
                            <div style={{ overflowX: "auto" }}>
                              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                                <thead>
                                  <tr style={{ borderBottom: "2px solid var(--border)" }}>
                                    {["Unit ID","Location","Engine","Current Hrs","To Overhaul","Progress to 40K","Avg Daily","Est. Reach","Risk"].map(h => (
                                      <th key={h} style={{ textAlign: h === "Progress to 40K" ? "center" : h === "To Overhaul" || h === "Current Hrs" || h === "Est. Reach" || h === "Avg Daily" ? "right" : "left",
                                        padding: "8px 10px", color: "var(--muted)", fontWeight: 600, fontSize: 10, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{h}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {overhaulList.map(d => (
                                    <tr key={d.id} style={{ borderBottom: "1px solid var(--border)", cursor: "pointer",
                                      background: d.risk === "OVERDUE" ? "#1a0505" : "transparent" }}
                                      className="row-hover"
                                      onClick={() => { setSelected(data.find(x => x.id === d.id)); setView("detail"); }}>
                                      <td style={{ padding: "10px 10px", color: "var(--accent)", fontWeight: 700 }}>{d.id}</td>
                                      <td style={{ padding: "10px 10px", color: "var(--muted)", maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.location}</td>
                                      <td style={{ padding: "10px 10px", color: "var(--dim)", fontSize: 11 }}>{d.engineMaker} {d.engineModel}</td>
                                      <td style={{ padding: "10px 10px", textAlign: "right", color: d.riskColor, fontWeight: 700 }}>{d.runningHours.toLocaleString()}</td>
                                      <td style={{ padding: "10px 10px", textAlign: "right", color: d.toOverhaul <= 0 ? "#ef4444" : "var(--text)", fontWeight: d.toOverhaul <= 0 ? 700 : 400 }}>
                                        {d.toOverhaul <= 0 ? <span>+{Math.abs(d.toOverhaul).toFixed(0)} <span style={{fontSize:9}}>OVER</span></span> : d.toOverhaul.toFixed(0)}
                                      </td>
                                      <td style={{ padding: "10px 10px", textAlign: "center", minWidth: 120 }}>
                                        <div style={{ position: "relative", height: 8, background: "var(--bg3)", borderRadius: 4, overflow: "hidden" }}>
                                          <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: Math.min(100, d.pct) + "%",
                                            background: d.pct >= 100 ? "#ef4444" : d.pct >= 87.5 ? `linear-gradient(90deg, #f59e0b, #ef4444)` : d.pct >= 62.5 ? "#f59e0b" : "#4db8e8",
                                            borderRadius: 4 }} />
                                          {/* Threshold markers at 87.5% (35K) */}
                                          <div style={{ position: "absolute", left: "87.5%", top: 0, width: 1, height: "100%", background: "#ef444466" }} />
                                        </div>
                                        <div style={{ fontSize: 9, color: "var(--dim)", marginTop: 3 }}>{d.pct.toFixed(0)}% of 40K</div>
                                      </td>
                                      <td style={{ padding: "10px 10px", textAlign: "right", color: "var(--dim)", fontSize: 11 }}>
                                        {d.avgDaily ? d.avgDaily.toFixed(1) + " hrs/day" : "—"}
                                      </td>
                                      <td style={{ padding: "10px 10px", textAlign: "right", fontSize: 11, color: d.estDays !== null ? (d.estDays < 180 ? "#ef4444" : d.estDays < 365 ? "#f59e0b" : "var(--text)") : "var(--dim)" }}>
                                        {d.toOverhaul <= 0 ? <span style={{color:"#ef4444",fontWeight:700}}>NOW</span>
                                          : d.estDays !== null
                                          ? d.estDays < 365 ? `~${d.estDays}d` : `~${(d.estDays/365).toFixed(1)}yr`
                                          : "No log data"}
                                      </td>
                                      <td style={{ padding: "10px 10px" }}>
                                        <span style={{ background: d.riskBg, color: d.riskColor, padding: "3px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700, whiteSpace: "nowrap" }}>
                                          {d.risk === "OVERDUE" ? "⛔" : d.risk === "CRITICAL" ? "🔴" : "🟡"} {d.risk}
                                        </span>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>

                            {/* Legend */}
                            <div style={{ display: "flex", gap: 20, marginTop: 14, fontSize: 10, color: "var(--dim)" }}>
                              <span><span style={{ color: "#ef4444" }}>⛔ OVERDUE</span> — exceeded 40,000 hrs</span>
                              <span><span style={{ color: "#fb923c" }}>🔴 CRITICAL</span> — 35,000–40,000 hrs</span>
                              <span><span style={{ color: "#f59e0b" }}>🟡 WARNING</span> — 25,000–35,000 hrs</span>
                              <span style={{ marginLeft: "auto" }}>Click any row to view unit detail</span>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })()}

                </div>
              );
            })()}

            {/* UNIT HEALTH — section at the bottom of Analytics (was the separate HEALTH tab) */}
            {(view === "dashboard" || view === "analytics") && (
              <div id="analytics-health" style={{ marginTop: 28, scrollMarginTop: 12 }}>
                <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 14 }}>❤ UNIT HEALTH &amp; COST SUMMARY <span style={{ fontWeight: 400, letterSpacing: 0.5 }}>— all-time, not affected by the date range</span></div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24, marginBottom: 24 }}>
                  {/* Health Overview */}
                  <div style={{ background: "#040810", border: "1px solid #0f2035", borderRadius: 12, padding: 20 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, color: "#4db8e8", marginBottom: 16 }}>FLEET HEALTH OVERVIEW</div>
                    {(() => {
                      const healthStats = {
                        excellent: data.filter(d => calculateHealthScore(d, repairHistory[d.id] || [], getPmStatus(d.id, d.runningHours)) >= 80).length,
                        good: data.filter(d => { const s = calculateHealthScore(d, repairHistory[d.id] || [], getPmStatus(d.id, d.runningHours)); return s >= 60 && s < 80; }).length,
                        fair: data.filter(d => { const s = calculateHealthScore(d, repairHistory[d.id] || [], getPmStatus(d.id, d.runningHours)); return s >= 40 && s < 60; }).length,
                        poor: data.filter(d => calculateHealthScore(d, repairHistory[d.id] || [], getPmStatus(d.id, d.runningHours)) < 40).length,
                      };
                      const categories = [
                        { label: "Excellent", count: healthStats.excellent, color: "#22c55e" },
                        { label: "Good", count: healthStats.good, color: "#4db8e8" },
                        { label: "Fair", count: healthStats.fair, color: "#f59e0b" },
                        { label: "Poor", count: healthStats.poor, color: "#ef4444" },
                      ];
                      return (
                        <>
                          {categories.map(cat => (
                            <div key={cat.label} style={{ marginBottom: 12 }}>
                              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                                <span style={{ color: "#94a3b8" }}>● {cat.label}</span>
                                <span style={{ color: cat.color, fontWeight: 700 }}>{cat.count} units</span>
                              </div>
                              <div style={{ height: 6, background: "#0f1923", borderRadius: 3 }}>
                                <div style={{ height: "100%", width: (cat.count / data.length * 100) + "%", background: cat.color, borderRadius: 3 }} />
                              </div>
                            </div>
                          ))}
                        </>
                      );
                    })()}
                  </div>

                </div>

                {/* Health Score Table */}
                <div style={{ background: "#040810", border: "1px solid #0f2035", borderRadius: 12, padding: 20 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, color: "#818cf8", marginBottom: 16 }}>UNIT HEALTH SCORES & COSTS</div>
                    <p style={{ fontSize: 11, color: "var(--muted)", marginBottom: 12, lineHeight: 1.6 }}>Health Score (0-100, higher is better) = 100 minus deductions: running hours (no reading -10; at/above Critical threshold -40; at/above High -25; at/above Moderate -10), repair history (5+ repairs -30; 3-4 repairs -20; 1-2 repairs -10), corrective/emergency repairs (3+ -20; 1-2 -10), Under Repair status (-10; Decommissioned scores 0), PM state when scheduled (OVERDUE -20; DUE SOON -12; UPCOMING -5). Hour thresholds follow Reports &gt; Threshold Settings.</p>
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                      <thead>
                        <tr style={{ borderBottom: "2px solid #0f2035" }}>
                          <th style={{ textAlign: "left", padding: "10px 8px", color: "#475569", fontWeight: 600 }}>Unit ID</th>
                          <th style={{ textAlign: "left", padding: "10px 8px", color: "#475569", fontWeight: 600 }}>Location</th>
                          <th style={{ textAlign: "center", padding: "10px 8px", color: "#475569", fontWeight: 600 }}>Health Score</th>
                          <th style={{ textAlign: "center", padding: "10px 8px", color: "#475569", fontWeight: 600 }}>Status</th>
                          <th style={{ textAlign: "right", padding: "10px 8px", color: "#475569", fontWeight: 600 }}>Total Cost</th>
                          <th style={{ textAlign: "right", padding: "10px 8px", color: "#475569", fontWeight: 600 }}>Cost/Hour</th>
                          <th style={{ textAlign: "center", padding: "10px 8px", color: "#475569", fontWeight: 600 }}>Repairs</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[...data].sort((a, b) => calculateHealthScore(b, repairHistory[b.id] || [], getPmStatus(b.id, b.runningHours)) - calculateHealthScore(a, repairHistory[a.id] || [], getPmStatus(a.id, a.runningHours))).map(unit => {
                          const repairs = repairHistory[unit.id] || [];
                          const score = calculateHealthScore(unit, repairs, getPmStatus(unit.id, unit.runningHours));
                          const scoreColor = getHealthColor(score);
                          const totalCost = calculateTotalCost(repairs);
                          const costPerHour = calculateCostPerHour(unit, repairs);
                          return (
                            <tr key={unit.id} style={{ borderBottom: "1px solid #0f1923", cursor: "pointer" }} className="row-hover" onClick={() => { setSelected(unit); setView("detail"); }}>
                              <td style={{ padding: "10px 8px", color: "#38bdf8", fontWeight: 600 }}>{unit.id}</td>
                              <td style={{ padding: "10px 8px", color: "#94a3b8" }}>{unit.location}</td>
                              <td style={{ padding: "10px 8px", textAlign: "center" }}>
                                <div style={{ display: "inline-block", padding: "4px 10px", borderRadius: 6, background: scoreColor.bg, color: scoreColor.color, fontWeight: 700 }}>
                                  {score}
                                </div>
                              </td>
                              <td style={{ padding: "10px 8px", textAlign: "center", color: scoreColor.color, fontWeight: 600 }}>{scoreColor.label}</td>
                              <td style={{ padding: "10px 8px", textAlign: "right", color: totalCost > 50000 ? "#ef4444" : totalCost > 20000 ? "#f59e0b" : "#22c55e", fontWeight: 600 }}>₱{totalCost.toLocaleString()}</td>
                              <td style={{ padding: "10px 8px", textAlign: "right", color: costPerHour > 10 ? "#ef4444" : costPerHour > 5 ? "#f59e0b" : "#22c55e" }}>₱{costPerHour}</td>
                              <td style={{ padding: "10px 8px", textAlign: "center", color: repairs.length > 3 ? "#ef4444" : "#94a3b8" }}>{repairs.length}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}


            {/* DETAIL */}
            {/* ═══ RUP REGISTRY — Return Unserviceable Property (excluded from all fleet counts) ═══ */}
            {view === "rup" && (() => {
              const q = rupSearch.toLowerCase().trim();
              const rows = Object.keys(rupRecords)
                .map(id => ({ id, rec: rupRecords[id] || {}, unit: allData.find(u => u.id === id) }))
                .filter(r => !q || [r.id, ...Object.values(r.rec), ...Object.values(r.unit || {}).filter(v => typeof v !== "object")].join(" ").toLowerCase().includes(q))
                .sort((a, b) => String(b.rec.date || "").localeCompare(String(a.rec.date || "")) || a.id.localeCompare(b.id));
              const totalRecords = Object.keys(rupRecords).length;
              const totalCost = rows.reduce((s, r) => s + (parseFloat(r.rec.acquisitionCost) || 0), 0);
              const th = { padding: "9px 12px", textAlign: "left", color: "var(--muted)", letterSpacing: 1, fontSize: 10, whiteSpace: "nowrap" };
              const td = { padding: "9px 12px", verticalAlign: "top", fontSize: 12 };
              const card = { background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: 14, minWidth: 0 };
              const secTitle = { fontSize: 10, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 10 };
              const stColor = s => /approved/i.test(s || "") ? "#22c55e" : /disapprov|reject/i.test(s || "") ? "#ef4444" : "#f59e0b";
              const unitFields = u => {
                if (!u) return [];
                const keys = Object.keys(RUP_UNIT_LABELS).filter(k => k in u)
                  .concat(Object.keys(u).filter(k => k !== "id" && !(k in RUP_UNIT_LABELS) && typeof u[k] !== "object"));
                return keys.map(k => [k, RUP_UNIT_LABELS[k] || k, u[k]]).filter(([, , v]) => v !== null && v !== undefined && v !== "");
              };
              const fmtUnitVal = (k, v) => typeof v === "boolean" ? (v ? "Yes" : "No")
                : k === "runningHours" && typeof v === "number" ? v.toLocaleString()
                : k === "acquisitionCost" ? __rupPeso(v) : String(v);
              const kv = (label, value) => (
                <div key={label} style={{ marginBottom: 9 }}>
                  <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: 1 }}>{label}</div>
                  <div style={{ fontSize: 13, marginTop: 2, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{value === "" || value == null ? "\u2014" : value}</div>
                </div>
              );
              const fld = (label, key, props = {}) => (
                <div key={key}>
                  <label style={labelStyle}>{label}</label>
                  <input value={rupForm[key] == null ? "" : rupForm[key]} onChange={e => { const v = e.target.value; setRupForm(f => ({ ...f, [key]: v })); }} style={inputStyle} {...props} />
                </div>
              );
              const miniTh = { padding: "6px 10px", textAlign: "left", color: "var(--muted)", fontSize: 10, letterSpacing: 1, whiteSpace: "nowrap" };
              const miniTd = { padding: "6px 10px", fontSize: 12, verticalAlign: "top", borderTop: "1px solid var(--border)" };

              return (
                <div className="fade-in">
                  {/* Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14, flexWrap: "wrap", gap: 12 }}>
                    <div style={{ maxWidth: 760 }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "var(--gold)", letterSpacing: 1 }}>{"📦"} RUP REGISTRY &mdash; RETURN UNSERVICEABLE PROPERTY</div>
                      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4, lineHeight: 1.6 }}>
                        Gensets classified as RUP keep all of their data here (specifications, running hours, repairs, PM and inspections).
                        They are <strong>not counted</strong> in fleet totals, status counts, analytics, PM alerts or reports.
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <button className="btn" onClick={printRupList} disabled={!totalRecords}
                        style={{ background: "#2d1a00", color: "#f59e0b", border: "1px solid #f59e0b44", fontSize: 11, fontWeight: 700 }}
                        title="Print the RUP register">{"🖨"} PRINT RUP LIST</button>
                      {!readOnly && <button className="btn" onClick={openRupAdd}
                        style={{ background: "#4db8e8", color: "#000", fontSize: 11, fontWeight: 700 }}
                        title="Classify a genset as RUP">+ ADD RUP</button>}
                    </div>
                  </div>

                  {/* Search + summary */}
                  <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginBottom: 10 }}>
                    <input value={rupSearch} onChange={e => setRupSearch(e.target.value)}
                      placeholder={"Search RUP No., genset, description, remarks, location\u2026"}
                      style={{ ...inputStyle, width: 340, maxWidth: "100%" }} />
                    {rupSearch && <button className="btn" onClick={() => setRupSearch("")}
                      style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)", fontSize: 11 }}>{"\u2715"} CLEAR</button>}
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>
                      Showing <span style={{ color: "var(--accent)", fontWeight: 700 }}>{rows.length}</span> of {totalRecords} RUP records
                      {rows.length > 0 && <span style={{ color: "var(--dim)" }}> &nbsp;&middot;&nbsp; Total acquisition cost <span style={{ color: "#f59e0b" }}>{__rupPeso(totalCost)}</span></span>}
                    </span>
                  </div>

                  {rows.length === 0 ? (
                    <div style={{ ...card, textAlign: "center", color: "var(--dim)", padding: 30, fontSize: 13 }}>
                      {totalRecords === 0 ? "No gensets have been classified as RUP yet." : "No RUP records match your search."}
                    </div>
                  ) : (
                    <div className="scroll-wrap" ref={scrollOverflowRef} style={{ borderRadius: 8, border: "1px solid var(--border)" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                        <thead>
                          <tr style={{ background: "var(--bg2)", borderBottom: "1px solid var(--border)" }}>
                            {["", "RUP DATE", "RUP NO.", "GENSET", "PROPERTY NO.", "ASSET CODE", "QTY", "DESCRIPTION", "DATE ACQUIRED", "ACQ. COST (\u20b1)", "REMARKS", "RETURNED BY", "STATUS"].map((h, i) => (
                              <th key={i} style={th}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map((r, i) => {
                            const open = rupOpenId === r.id;
                            const rec = r.rec;
                            const reps = (repairHistory[r.id] || []).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
                            const repTotal = reps.reduce((s, x) => s + (parseFloat(x.cost) || 0), 0);
                            const pm = pmSchedules[r.id];
                            const manual = (manualPmLog[r.id] || []).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
                            const hrs = (hoursLog[r.id] || []).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
                            const insp = inspectionReports[r.id] || [];
                            const fields = unitFields(r.unit);
                            return (
                              <React.Fragment key={r.id}>
                                <tr className="row-hover" onClick={() => setRupOpenId(open ? null : r.id)}
                                  style={{ borderBottom: open ? "none" : "1px solid var(--border)", background: open ? "var(--bg3)" : (i % 2 === 0 ? "var(--bg)" : "var(--bg2)"), cursor: "pointer" }}>
                                  <td style={{ ...td, color: "var(--accent)", width: 22 }}>{open ? "\u25be" : "\u25b8"}</td>
                                  <td style={{ ...td, whiteSpace: "nowrap", color: "#94a3b8" }}>{rec.date || "\u2014"}</td>
                                  <td style={{ ...td, whiteSpace: "nowrap", color: "#818cf8", fontWeight: 600 }}>{rec.rupNo || "\u2014"}</td>
                                  <td style={{ ...td, whiteSpace: "nowrap", color: "var(--accent)", fontWeight: 700 }}>{r.id}</td>
                                  <td style={{ ...td, whiteSpace: "nowrap" }}>{rec.propertyNo || "\u2014"}</td>
                                  <td style={{ ...td, whiteSpace: "nowrap" }}>{rec.assetCode || "\u2014"}</td>
                                  <td style={td}>{rec.qty != null && rec.qty !== "" ? rec.qty : "\u2014"}</td>
                                  <td style={{ ...td, minWidth: 260, maxWidth: 360 }}>
                                    <div title={rec.description} style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{rec.description || "\u2014"}</div>
                                  </td>
                                  <td style={{ ...td, whiteSpace: "nowrap" }}>{rec.dateAcquired || "\u2014"}</td>
                                  <td style={{ ...td, whiteSpace: "nowrap", textAlign: "right", color: "#f59e0b", fontWeight: 600 }}>{__rupPeso(rec.acquisitionCost)}</td>
                                  <td style={{ ...td, minWidth: 220, maxWidth: 320 }}>
                                    <div title={rec.remarks} style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", color: "var(--muted)" }}>{rec.remarks || "\u2014"}</div>
                                  </td>
                                  <td style={{ ...td, whiteSpace: "nowrap" }}>{rec.returnedBy || "\u2014"}</td>
                                  <td style={{ ...td, whiteSpace: "nowrap" }}>
                                    <span style={{ background: stColor(rec.status) + "22", color: stColor(rec.status), border: "1px solid " + stColor(rec.status) + "55", padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700 }}>{rec.status || "\u2014"}</span>
                                  </td>
                                </tr>
                                {open && (
                                  <tr>
                                    <td colSpan={13} style={{ padding: 0, background: "var(--bg)", borderBottom: "2px solid var(--accent)" }}>
                                      <div style={{ padding: 16, display: "grid", gap: 14 }}>
                                        {/* Actions */}
                                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                                          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--gold)", letterSpacing: 1, marginRight: 6 }}>{r.id} &mdash; ALL DATA</span>
                                          {r.unit && <button className="btn" onClick={() => { setSelected(r.unit); setView("detail"); }}
                                            style={{ background: "#1e3a4a", color: "#38bdf8", border: "1px solid #38bdf8", fontSize: 11, fontWeight: 700 }}>OPEN FULL UNIT RECORD</button>}
                                          {r.unit && <button className="btn" onClick={() => printGenHistory(r.unit)}
                                            style={{ background: "#1a0f2e", color: "#c084fc", border: "1px solid #c084fc", fontSize: 11, fontWeight: 700 }}>{"📜"} UNIT HISTORY</button>}
                                          {!readOnly && <button className="btn" onClick={() => openRupEdit(r.id)}
                                            style={{ background: "transparent", color: "var(--text)", border: "1px solid var(--border2)", fontSize: 11 }}>{"\u270e"} EDIT RUP</button>}
                                          {!readOnly && <button className="btn" onClick={() => restoreFromRup(r.id)}
                                            style={{ background: "#0f2a1f", color: "#34d399", border: "1px solid #34d39966", fontSize: 11 }}
                                            title="Remove the RUP classification and count this genset in the fleet again">{"\u21a9"} RESTORE TO FLEET</button>}
                                        </div>

                                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14 }}>
                                          {/* RUP details */}
                                          <div style={card}>
                                            <div style={secTitle}>{"📦"} RUP DETAILS</div>
                                            {kv("RUP No.", rec.rupNo)}
                                            {kv("RUP Date", rec.date)}
                                            {kv("Property No. / Asset Code", [rec.propertyNo, rec.assetCode].filter(Boolean).join("  \u00b7  "))}
                                            {kv("Quantity", rec.qty)}
                                            {kv("Date Acquired", rec.dateAcquired)}
                                            {kv("Acquisition Cost", __rupPeso(rec.acquisitionCost))}
                                            {kv("Returned By", rec.returnedBy)}
                                            {kv("Status", rec.status)}
                                            {kv("Description", rec.description)}
                                            {kv("Remarks / Reason for return", rec.remarks)}
                                          </div>
                                          {/* Genset data */}
                                          <div style={card}>
                                            <div style={secTitle}>{"\u26a1"} GENSET DATA</div>
                                            {!r.unit && <div style={{ fontSize: 12, color: "var(--dim)" }}>No genset record with ID {r.id} was found in the database.</div>}
                                            {r.unit && kv("Genset No.", r.unit.id)}
                                            {fields.map(([k, label, v]) => kv(label, k === "altVoltage" ? String(v) + " V" : fmtUnitVal(k, v)))}
                                            {r.unit && (
                                              <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 6 }}>
                                                {insp.length} inspection report{insp.length === 1 ? "" : "s"} saved &middot; open the full unit record to view or print them.
                                              </div>
                                            )}
                                          </div>
                                        </div>

                                        {/* Repair history */}
                                        <div style={card}>
                                          <div style={secTitle}>{"🔧"} REPAIR HISTORY ({reps.length}){reps.length > 0 && <span style={{ color: "#f59e0b", marginLeft: 8 }}>{__rupPeso(repTotal)} total</span>}</div>
                                          {reps.length === 0 ? <div style={{ fontSize: 12, color: "var(--dim)" }}>No repair records.</div> : (
                                            <div style={{ overflowX: "auto" }}>
                                              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                                <thead><tr>{["DATE", "JO NO.", "TYPE", "DESCRIPTION", "TECHNICIAN", "COST (\u20b1)", "STATUS"].map(h => <th key={h} style={miniTh}>{h}</th>)}</tr></thead>
                                                <tbody>{reps.map(x => (
                                                  <tr key={x.id}>
                                                    <td style={{ ...miniTd, whiteSpace: "nowrap" }}>{x.date || "\u2014"}</td>
                                                    <td style={{ ...miniTd, whiteSpace: "nowrap" }}>{x.jobOrderNo || "\u2014"}</td>
                                                    <td style={{ ...miniTd, whiteSpace: "nowrap" }}>{x.type || "\u2014"}</td>
                                                    <td style={miniTd}>{x.description || "\u2014"}</td>
                                                    <td style={{ ...miniTd, whiteSpace: "nowrap" }}>{x.technician || "\u2014"}</td>
                                                    <td style={{ ...miniTd, textAlign: "right" }}>{x.cost ? (parseFloat(x.cost) || 0).toLocaleString() : "\u2014"}</td>
                                                    <td style={{ ...miniTd, whiteSpace: "nowrap" }}>{x.status || "\u2014"}</td>
                                                  </tr>
                                                ))}</tbody>
                                              </table>
                                            </div>
                                          )}
                                        </div>

                                        {/* PM + hours */}
                                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14 }}>
                                          <div style={card}>
                                            <div style={secTitle}>{"📅"} PM RECORD</div>
                                            {!pm && manual.length === 0 && <div style={{ fontSize: 12, color: "var(--dim)" }}>No PM schedule or service entries.</div>}
                                            {pm && (
                                              <div style={{ marginBottom: 10 }}>
                                                {kv("PM interval", pm.intervalHours ? pm.intervalHours.toLocaleString() + " hrs" : "")}
                      {kv("Calendar PM interval", Boolean(pm.calendarDays) ? pm.calendarDays + " days" : "")}
                                                {kv("Last PM", [pm.lastPMDate, pm.lastPMHours != null ? "@ " + Number(pm.lastPMHours).toLocaleString() + " hrs" : ""].filter(Boolean).join("  "))}
                                                {pm.lastPMHoursPerTier && Object.keys(pm.lastPMHoursPerTier).length > 0 && kv("Last PM per service tier",
                                                  Object.keys(pm.lastPMHoursPerTier).map(t => t + "-hr: " + Number(pm.lastPMHoursPerTier[t]).toLocaleString() + " hrs" + ((pm.lastPMDatePerTier || {})[t] ? " (" + pm.lastPMDatePerTier[t] + ")" : "")).join("\n"))}
                                                {pm.notes && kv("PM notes", pm.notes)}
                                              </div>
                                            )}
                                            {manual.length > 0 && (
                                              <div style={{ overflowX: "auto" }}>
                                                <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: 1, marginBottom: 4 }}>SERVICE ENTRIES ({manual.length})</div>
                                                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                                  <thead><tr>{["DATE", "HOURS", "SERVICE", "JO NO.", "TECH"].map(h => <th key={h} style={miniTh}>{h}</th>)}</tr></thead>
                                                  <tbody>{manual.map((x, xi) => (
                                                    <tr key={x.id || xi}>
                                                      <td style={{ ...miniTd, whiteSpace: "nowrap" }}>{x.date || "\u2014"}</td>
                                                      <td style={miniTd}>{x.hours != null && x.hours !== "" ? Number(x.hours).toLocaleString() : "\u2014"}</td>
                                                      <td style={miniTd}>{x.service || x.description || "\u2014"}</td>
                                                      <td style={{ ...miniTd, whiteSpace: "nowrap" }}>{x.jo || x.jobOrderNo || "\u2014"}</td>
                                                      <td style={{ ...miniTd, whiteSpace: "nowrap" }}>{x.tech || "\u2014"}</td>
                                                    </tr>
                                                  ))}</tbody>
                                                </table>
                                              </div>
                                            )}
                                          </div>
                                          <div style={card}>
                                            <div style={secTitle}>{"\u23f1"} HOURS LOG ({hrs.length})</div>
                                            {hrs.length === 0 ? <div style={{ fontSize: 12, color: "var(--dim)" }}>No meter readings logged.</div> : (
                                              <div style={{ maxHeight: 220, overflowY: "auto" }}>
                                                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                                  <thead><tr>{["DATE", "HOURS", "NOTE"].map(h => <th key={h} style={miniTh}>{h}</th>)}</tr></thead>
                                                  <tbody>{hrs.map((x, xi) => (
                                                    <tr key={xi}>
                                                      <td style={{ ...miniTd, whiteSpace: "nowrap" }}>{x.date || "\u2014"}</td>
                                                      <td style={miniTd}>{x.hours != null ? Number(x.hours).toLocaleString() : "\u2014"}</td>
                                                      <td style={miniTd}>{x.note || "\u2014"}</td>
                                                    </tr>
                                                  ))}</tbody>
                                                </table>
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Add / edit RUP record */}
                  {rupForm && (
                    <div onClick={() => setRupForm(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.65)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
                      <div onClick={e => e.stopPropagation()} style={{ background: "var(--bg2)", border: "1px solid var(--border2)", borderRadius: 12, padding: 22, width: "min(760px, 100%)", maxHeight: "92vh", overflowY: "auto" }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "var(--gold)", letterSpacing: 1, marginBottom: 4 }}>
                          {rupForm.mode === "add" ? "+ CLASSIFY GENSET AS RUP" : "\u270e EDIT RUP RECORD \u2014 " + rupForm.id}
                        </div>
                        {rupForm.mode === "add" && <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 14 }}>The genset keeps all of its data but is no longer counted in the fleet.</div>}
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12 }}>
                          <div>
                            <label style={labelStyle}>Genset *</label>
                            {rupForm.mode === "edit"
                              ? <input value={rupForm.id} disabled style={{ ...inputStyle, opacity: 0.7 }} />
                              : (
                                <select value={rupForm.id} onChange={e => pickRupUnit(e.target.value)} style={inputStyle}>
                                  <option value="">{"\u2014 select genset \u2014"}</option>
                                  {data.slice().sort((a, b) => a.id.localeCompare(b.id)).map(u => <option key={u.id} value={u.id}>{u.id} &mdash; {u.location}</option>)}
                                </select>
                              )}
                          </div>
                          {fld("RUP Date", "date", { type: "date" })}
                          {fld("RUP No. *", "rupNo", { placeholder: "e.g. 2026-06-0039" })}
                          {fld("Property No.", "propertyNo", { placeholder: "e.g. GS 016" })}
                          {fld("Asset Code", "assetCode")}
                          {fld("Quantity", "qty", { type: "number", min: 1 })}
                          {fld("Date Acquired", "dateAcquired", { type: "date" })}
                          {fld("Acquisition Cost (\u20b1)", "acquisitionCost")}
                          {fld("Returned By", "returnedBy")}
                          <div>
                            <label style={labelStyle}>Status</label>
                            <select value={rupForm.status || "Approved"} onChange={e => { const v = e.target.value; setRupForm(f => ({ ...f, status: v })); }} style={inputStyle}>
                              {["Approved", "Pending", "Disapproved"].map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </div>
                        </div>
                        <div style={{ marginTop: 12 }}>
                          <label style={labelStyle}>Description</label>
                          <textarea value={rupForm.description || ""} onChange={e => { const v = e.target.value; setRupForm(f => ({ ...f, description: v })); }} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
                        </div>
                        <div style={{ marginTop: 12 }}>
                          <label style={labelStyle}>Remarks / Reason for return</label>
                          <textarea value={rupForm.remarks || ""} onChange={e => { const v = e.target.value; setRupForm(f => ({ ...f, remarks: v })); }} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
                        </div>
                        <div style={{ display: "flex", gap: 10, marginTop: 18, justifyContent: "flex-end" }}>
                          <button className="btn" onClick={() => setRupForm(null)} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)" }}>CANCEL</button>
                          <button className="btn" onClick={saveRup} style={{ background: "var(--accent)", color: "#000", fontWeight: 700 }}>{"\u2714"} SAVE RUP</button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

          {view === "audit" && (
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: "var(--accent)", marginBottom: 6 }}>AUDIT LOG (Phase 1 pilot - this browser)</div>
                <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14 }}>Newest first. Stored locally in the pilot build; the served Phase-1 app keeps the immutable server-side log. {auditLog.length} entries.</p>
                {auditLog.length === 0 ? <div style={{ color: "var(--muted)", fontSize: 13 }}>No actions logged yet.</div> : (
                <div style={{ overflowX: "auto", maxHeight: "65vh", overflowY: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead><tr>{["When", "User", "Action", "Detail"].map(h => <th key={h} style={{ textAlign: "left", padding: "8px 10px", borderBottom: "2px solid var(--border)", color: "var(--muted)" }}>{h}</th>)}</tr></thead>
                  <tbody>{auditLog.map((e, i) => (<tr key={i}><td style={{ padding: "6px 10px", borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>{e.at}</td><td style={{ padding: "6px 10px", borderBottom: "1px solid var(--border)" }}>{e.user}</td><td style={{ padding: "6px 10px", borderBottom: "1px solid var(--border)", fontWeight: 700 }}>{e.action}</td><td style={{ padding: "6px 10px", borderBottom: "1px solid var(--border)" }}>{e.detail}</td></tr>))}</tbody>
                </table>
                </div>)}
              </div>
            </div>
          )}

          {view === "spares" && (
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: "var(--accent)", marginBottom: 6 }}>SPARE PARTS INVENTORY</div>
                <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14 }}>{spares.length} items tracked  -  {spares.filter(s => (parseInt(s.qty, 10) || 0) <= (parseInt(s.min, 10) || 0)).length} at or below minimum  -  {spares.filter(s => (parseInt(s.qty, 10) || 0) === 0).length} out of stock</p>
                {spares.length === 0 ? (<div style={{ color: "var(--muted)", fontSize: 13, marginBottom: 14 }}>No spare items recorded yet — do a physical count first, then add items below.</div>) : (
                <div style={{ overflowX: "auto", marginBottom: 14 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead><tr>{["Item", "On hand", "Min level", "Status", "Adjust"].map(h => <th key={h} style={{ textAlign: "left", padding: "8px 10px", borderBottom: "2px solid var(--border)", color: "var(--muted)" }}>{h}</th>)}</tr></thead>
                  <tbody>{spares.map(s => { const q = parseInt(s.qty, 10) || 0, m = parseInt(s.min, 10) || 0; const chip = q === 0 ? <span style={{ background: "#3b0a0a", color: "#ef4444", padding: "2px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>OUT OF STOCK</span> : q <= m ? <span style={{ background: "#2d1a00", color: "#f59e0b", padding: "2px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>LOW</span> : <span style={{ background: "#052e16", color: "#22c55e", padding: "2px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>OK</span>; return (
                    <tr key={s.id}><td style={{ padding: "7px 10px", borderBottom: "1px solid var(--border)", fontWeight: 600 }}>{s.name}</td><td style={{ padding: "7px 10px", borderBottom: "1px solid var(--border)" }}>{q}</td><td style={{ padding: "7px 10px", borderBottom: "1px solid var(--border)" }}>{m}</td><td style={{ padding: "7px 10px", borderBottom: "1px solid var(--border)" }}>{chip}</td>
                    <td style={{ padding: "7px 10px", borderBottom: "1px solid var(--border)" }}>{!readOnly && (<span style={{ display: "inline-flex", gap: 6 }}><button className="btn" onClick={() => adjustSpare(s.id, 1)} style={{ background: "#052e16", color: "#22c55e", padding: "3px 10px" }}>+1</button><button className="btn" onClick={() => adjustSpare(s.id, -1)} style={{ background: "#2d0a0a", color: "#ef4444", padding: "3px 10px" }}>-1</button><button className="btn" onClick={() => deleteSpare(s.id)} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)", padding: "3px 10px" }}>DELETE</button></span>)}</td></tr>); })}</tbody>
                </table>
                </div>)}
                {!readOnly && (
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "end" }}>
                    <div style={{ flex: 1, minWidth: 200 }}><label style={labelStyle}>Item name</label><input value={spareForm.name} onChange={e => setSpareForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Oil filter (Cummins 6BT)" style={inputStyle} /></div>
                    <div><label style={labelStyle}>Qty on hand</label><input type="number" min="0" value={spareForm.qty} onChange={e => setSpareForm(f => ({ ...f, qty: e.target.value }))} style={{ ...inputStyle, width: 120 }} /></div>
                    <div><label style={labelStyle}>Min level</label><input type="number" min="0" value={spareForm.min} onChange={e => setSpareForm(f => ({ ...f, min: e.target.value }))} style={{ ...inputStyle, width: 120 }} /></div>
                    <button className="btn" onClick={addSpare} style={{ background: "#052e16", color: "#22c55e" }}>ADD ITEM</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {view === "quality" && (() => {
            const noHrs = data.filter(d => d.runningHours == null);
            const noSerial = data.filter(d => !d.engineSerial);
            const noKva = data.filter(d => !d.altKva);
            const noMaker = data.filter(d => !d.engineMaker || !d.engineModel);
            const noPm = data.filter(d => !pmSchedules[d.id]);
            const stale = data.map(d => {
              const log = hoursLog[d.id] || [];
              const logLast = log.length ? log.map(e => e.date).sort().slice(-1)[0] : null;
              const pmS = pmSchedules[d.id] || {};
              const pmDates = [pmS.lastPMDate, ...Object.values(pmS.lastPMDatePerTier || {})].filter(Boolean);
              const pmLast = pmDates.length ? pmDates.sort().slice(-1)[0] : null;
              const __mpl = (typeof manualPmLog !== "undefined" && manualPmLog && Array.isArray(manualPmLog[d.id])) ? manualPmLog[d.id].map(e => String(/^\d{4}-\d{2}-\d{2}/.test(e.date || "") ? e.date : "").slice(0, 10)).filter(Boolean) : [];
              const __inspRaw = (typeof inspectionReports !== "undefined" && inspectionReports) ? (Array.isArray(inspectionReports[d.id]) ? inspectionReports[d.id] : (inspectionReports[d.id] ? [inspectionReports[d.id]] : (Array.isArray(inspectionReports) ? inspectionReports.filter(r => r.gensetId === d.id || r.unitId === d.id) : []))) : [];
              const __insp = __inspRaw.map(e => String(e.savedAt || e.createdAt || (/^\d{4}-\d{2}-\d{2}/.test(e.date || "") ? e.date : "")).slice(0, 10)).filter(Boolean);
              const __rep = (typeof repairHistory !== "undefined" && repairHistory && Array.isArray(repairHistory[d.id])) ? repairHistory[d.id].map(e => String(e.dateCompleted || (/^\d{4}-\d{2}-\d{2}/.test(e.date || "") ? e.date : "")).slice(0, 10)).filter(Boolean) : [];
              const __fuel = (typeof fuelLog !== "undefined" && fuelLog && Array.isArray(fuelLog[d.id])) ? fuelLog[d.id].map(e => String(/^\d{4}-\d{2}-\d{2}/.test(e.date || "") ? e.date : "").slice(0, 10)).filter(Boolean) : [];
              const __auditActs = ["EDIT UNIT", "ADD UNIT", "HOURS READING", "TRANSFER", "FUEL LOG", "QUICK INSPECTION", "ADD REPAIR", "EDIT REPAIR", "DELETE REPAIR"];
              const __audit = (typeof auditLog !== "undefined" && Array.isArray(auditLog)) ? auditLog.filter(e => __auditActs.includes(e.action) && e.detail && (String(e.detail) === d.id || String(e.detail).startsWith(d.id + " ") || String(e.detail).startsWith(d.id + ":"))).map(e => String(e.at || "").slice(0, 10)).filter(Boolean) : [];
              const last = [logLast, pmLast, ...__mpl, ...__insp, ...__rep, ...__fuel, ...__audit].filter(Boolean).sort().slice(-1)[0] || null;
              const days = last ? Math.floor((Date.now() - new Date(last)) / 86400000) : null;
              return { d, last, days };
            }).filter(x => x.days === null || x.days > 90);
            const complete = data.filter(d => d.runningHours != null && d.engineSerial && d.altKva).length;
            const pct = data.length ? Math.round(complete / data.length * 100) : 0;
            const panel = (title, items, emptyMsg) => (
              <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "var(--accent)", marginBottom: 8 }}>{title} ({items.length})</div>
                {items.length === 0 ? (<div style={{ fontSize: 12, color: "var(--muted)" }}>{emptyMsg}</div>) : (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {items.map((u, i) => (<button key={u.id + i} className="btn" onClick={() => { setSelected(u); setView("detail"); }} style={{ background: "#1e3a4a", color: "#4db8e8", padding: "3px 10px", fontSize: 11 }}>{u.id}</button>))}
                  </div>)}
              </div>
            );
            return (
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: "var(--accent)", marginBottom: 6 }}>DATA QUALITY</div>
                <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14 }}>Fleet-record completeness at a glance. {complete} of {data.length} active units ({pct}%) have hours + serial + kVA recorded. Click a unit to open it. Counts exclude RUP units.</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
                  {panel("NO RUNNING-HOURS READING", noHrs, "All units have readings.")}
                  {panel("NO PM SCHEDULE", noPm, "All units have PM schedules.")}
                  {panel("STALE / MISSING HOURS LOG (>90 DAYS)", stale.map(x => x.d), "All hour logs are current.")}
                  {panel("MISSING ENGINE SERIAL", noSerial, "None missing.")}
                  {panel("MISSING kVA", noKva, "None missing.")}
                  {panel("MISSING ENGINE MAKER/MODEL", noMaker, "None missing.")}
                </div>
                <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 14 }}>Tip: work this list top-down during the Phase-0 physical verification — every unit clicked here is one site visit.</p>
              </div>
            </div>
            );
          })()}

          {view === "sites" && (() => {

            const bySite = {};

            data.forEach(d => { const loc = (d.location || "").trim() || "UNASSIGNED"; (bySite[loc] = bySite[loc] || []).push(d); });

            const sites = Object.entries(bySite).map(([loc, units]) => {

              const kva = units.reduce((s, u) => { const n = parseFloat(u.altKva); return s + (isNaN(n) ? 0 : n); }, 0);

              return {

                loc, units, kva,

                pmOver: units.filter(u => pmSchedules[u.id] && getPmStatus(u.id, u.runningHours)?.urgent).length,

                noPm: units.filter(u => !pmSchedules[u.id]).length,

                crit: units.filter(u => u.runningHours != null && u.runningHours >= HOUR_THRESHOLDS.high).length,

                under: units.filter(u => u.status === "Under Repair").length,

                noRead: units.filter(u => u.runningHours == null).length,

              };

            }).sort((a, b) => b.units.length - a.units.length);

            const chip = (label, n, color) => n > 0 ? (<span style={{ background: "var(--bg3)", border: "1px solid " + color + "55", color, borderRadius: 20, padding: "2px 9px", fontSize: 11, fontWeight: 700 }}>{n} {label}</span>) : null;

            return (

            <div style={{ maxWidth: 1100, margin: "0 auto" }}>

              <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, fontWeight: 700, marginBottom: 6 }}>SITES — WHERE THE FLEET IS</div>

              <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14 }}>{sites.length} sites · {data.length} active units · RUP units excluded. Click VIEW UNITS to filter the fleet list to a site. Site names are shown exactly as recorded (variants are flagged in Data Quality).</p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 14 }}>

                {sites.map(s => (

                  <div key={s.loc} style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: 18 }}>

                    <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>{s.loc}</div>

                    <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10 }}>{s.units.length} units · {Math.round(s.kva).toLocaleString()} kVA installed</div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>

                      {chip("PM OVERDUE/DUE SOON", s.pmOver, "#ef4444")}

                      {chip("NO PM SCHEDULE", s.noPm, "#f59e0b")}

                      {chip("CRITICAL HRS", s.crit, "#ef4444")}

                      {chip("UNDER REPAIR", s.under, "#ef4444")}

                      {chip("NO READING", s.noRead, "#f59e0b")}

                      {s.pmOver === 0 && s.noPm === 0 && s.crit === 0 && s.under === 0 && s.noRead === 0 && (<span style={{ background: "var(--bg3)", border: "1px solid #22c55e55", color: "#22c55e", borderRadius: 20, padding: "2px 9px", fontSize: 11, fontWeight: 700 }}>HEALTHY</span>)}

                    </div>

                    <button className="btn" onClick={() => { setFilterLocation(s.loc === "UNASSIGNED" ? "ALL" : s.loc); setView("table"); }} style={{ background: "#1e3a4a", color: "#4db8e8", padding: "5px 12px", fontSize: 11 }}>VIEW UNITS</button>

                  </div>

                ))}

              </div>

            </div>

            );

          })()}


            {view === "detail" && selected && (() => {
              const st = getHourStatus(selected.runningHours);
              const repairs = repairHistory[selected.id] || [];
              const totalCost = repairs.reduce((s, r) => s + (parseFloat(r.cost) || 0), 0);
              return (
                <div style={{ maxWidth: 820, margin: "0 auto" }}>
                  <button className="btn" onClick={() => setView(rupRecords[selected.id] ? "rup" : "table")} style={{ background: "transparent", color: "#64748b", border: "1px solid #1e293b", marginBottom: 20 }}>← BACK{rupRecords[selected.id] ? " TO RUP REGISTRY" : ""}</button>
                  {rupRecords[selected.id] && (
                    <div style={{ marginBottom: 14, padding: "12px 16px", background: "rgba(245,158,11,.12)", border: "1px solid rgba(245,158,11,.45)", borderRadius: 10, color: "#d97706", fontSize: 12, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                      <strong style={{ letterSpacing: 1 }}>📦 RETURNED UNSERVICEABLE PROPERTY</strong>
                      <span>RUP No. {rupRecords[selected.id].rupNo} · {rupRecords[selected.id].date} · {rupRecords[selected.id].status}</span>
                      <span style={{ color: "var(--muted)" }}>Not counted in fleet totals.</span>
                      <button className="btn" onClick={() => { setRupOpenId(selected.id); setView("rup"); }}
                        style={{ marginLeft: "auto", background: "transparent", color: "#d97706", border: "1px solid rgba(245,158,11,.6)", fontSize: 11, fontWeight: 700 }}>VIEW RUP RECORD</button>
                    </div>
                  )}
                  <div style={{ background: "#040810", border: `1px solid ${st.color}44`, borderRadius: 12, overflow: "hidden" }}>
                    <div style={{ padding: "24px 28px", borderBottom: "1px solid #0f2035" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div>
                          <div style={{ fontSize: 28, fontWeight: 700, color: "#38bdf8", letterSpacing: 2 }}>{selected.id}</div>
                          <div style={{ color: "#94a3b8", marginTop: 4 }}>{selected.location}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ color: st.color, fontSize: 32, fontWeight: 700 }}>{selected.runningHours !== null ? selected.runningHours.toLocaleString() : "—"}</div>
                          <div style={{ fontSize: 11, color: "#475569", letterSpacing: 1 }}>RUNNING HOURS</div>
                          <div style={{ background: st.bg, color: st.color, padding: "3px 10px", borderRadius: 4, fontSize: 11, fontWeight: 700, marginTop: 4, display: "inline-block" }}>{st.label}</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ padding: "24px 28px", borderBottom: "1px solid #0f2035" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                        <div>
                          <div style={{ fontSize: 11, color: "#38bdf8", letterSpacing: 2, marginBottom: 14 }}>ENGINE</div>
                          {[["Maker", selected.engineMaker], ["Model", selected.engineModel], ["Serial No.", selected.engineSerial]].map(([k, v]) => (
                            <div key={k} style={{ marginBottom: 12 }}>
                              <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1 }}>{k}</div>
                              <div style={{ fontSize: 14, marginTop: 2 }}>{v || "—"}</div>
                            </div>
                          ))}
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: "#818cf8", letterSpacing: 2, marginBottom: 14 }}>ALTERNATOR</div>
                          {[["Voltage", null], ["Capacity", selected.altKva ? selected.altKva + " kVA" : "—"], ["Maker", selected.altMaker || "—"]].map(([k, v]) => (
                            <div key={k} style={{ marginBottom: 12 }}>
                              <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1 }}>{k}</div>
                              <div style={{ fontSize: 14, marginTop: 2 }}>
                                {k === "Voltage"
                                  ? React.createElement(VoltageDisplay, { voltage: selected.altVoltage })
                                  : v}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Notes */}
                      {selected.notes && (
                        <div style={{ marginTop: 20, padding: "14px 18px", background: "#040c18", border: "1px solid #1e3a4a", borderRadius: 10 }}>
                          <div style={{ fontSize: 10, color: "#475569", letterSpacing: 2, marginBottom: 8, fontWeight: 700 }}>📋 NOTES / REMARKS</div>
                          <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{selected.notes}</div>
                        </div>
                      )}

                      {/* Asset Info */}
                      {(selected.dateBooked || selected.acquisitionCost || selected.usefulLife || selected.fullyDepreciated) && (
                        <div style={{ marginTop: 20, padding: "16px 18px", background: "#040c18", border: "1px solid #f59e0b33", borderRadius: 10 }}>
                          <div style={{ fontSize: 10, color: "#f59e0b", letterSpacing: 2, marginBottom: 14, fontWeight: 700 }}>💰 ASSET INFORMATION</div>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
                            {selected.dateBooked && (
                              <div>
                                <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1, marginBottom: 3 }}>DATE BOOKED / ACQUIRED</div>
                                <div style={{ fontSize: 14 }}>{selected.dateBooked}</div>
                              </div>
                            )}
                            {selected.acquisitionCost && (
                              <div>
                                <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1, marginBottom: 3 }}>ACQUISITION COST</div>
                                <div style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>₱{parseFloat(selected.acquisitionCost).toLocaleString()}</div>
                              </div>
                            )}
                            {selected.usefulLife && (
                              <div>
                                <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1, marginBottom: 3 }}>USEFUL LIFE</div>
                                <div style={{ fontSize: 14 }}>{selected.usefulLife} years</div>
                              </div>
                            )}
                            {selected.dateBooked && selected.usefulLife && (() => {
                              const end = new Date(selected.dateBooked);
                              end.setFullYear(end.getFullYear() + parseInt(selected.usefulLife));
                              const expired = new Date() >= end;
                              return (
                                <div>
                                  <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1, marginBottom: 3 }}>END OF USEFUL LIFE</div>
                                  <div style={{ fontSize: 14, fontWeight: 700, color: expired ? "#ef4444" : "#22c55e" }}>
                                    {end.toISOString().slice(0, 10)}{expired ? " ⚠" : ""}
                                  </div>
                                </div>
                              );
                            })()}
                          </div>
                          {selected.fullyDepreciated && (
                            <div style={{ marginTop: 14, display: "inline-flex", alignItems: "center", gap: 6,
                              background: "#f59e0b22", border: "1px solid #f59e0b55", borderRadius: 6, padding: "5px 14px" }}>
                              <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: 12 }}>✔ FULLY DEPRECIATED</span>
                            </div>
                          )}
                        </div>
                      )}

                      <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                        {!readOnly && <button className="btn" onClick={() => openEdit(selected)} style={{ background: "#1e3a4a", color: "#38bdf8", border: "1px solid #38bdf8" }}>✎ EDIT RECORD</button>}
                        <button className="btn" onClick={() => setQrTarget(selected)} style={{ background: "#1a2a1a", color: "#22c55e", border: "1px solid #22c55e44" }}>⊞ QR CODE</button>
                        <button className="btn" onClick={() => printPmChecklist(selected)}
                          style={{ background: "#1e1b4b", color: "#818cf8", border: "1px solid #818cf8", fontWeight: 700 }}
                          title="Print PM maintenance checklist for this unit">
                          🖨 PM CHECKLIST
                        </button>
                        <button className="btn" onClick={() => printGenHistory(selected)}
                          style={{ background: "#1a0f2e", color: "#c084fc", border: "1px solid #c084fc", fontWeight: 700 }}
                          title="Print full generator history — repairs, PM services, inspections and hours log">
                          📜 UNIT HISTORY
                        </button>
                        <button className="btn"
                          onClick={() => setPrintModal({ unit: selected, repairs: repairHistory[selected.id] || [] })}
                          style={{ background: "#2d1a00", color: "#f59e0b", border: "1px solid #f59e0b", fontWeight: 700 }}
                          title="Print repair history record for this unit">
                          🖨 REPAIR HISTORY
                        </button>
                        <button className="btn"
                          onClick={() => openInspModal(selected)}
                          style={{ background: "#0f2a1a", color: "#34d399", border: "1px solid #34d399", fontWeight: 700 }}
                          title="Fill, save and print ISO-format Inspection Reports for this unit">
                          🗋 INSPECTION REPORT
                          {(inspectionReports[selected.id]||[]).length > 0 &&
                            <span style={{ background:"#34d399", color:"#0a1628", borderRadius:10, padding:"1px 6px", fontSize:9, fontWeight:900, marginLeft:6 }}>
                              {(inspectionReports[selected.id]||[]).length}
                            </span>}
                        </button>
                        {!readOnly && <button className="btn" onClick={() => deleteRecord(selected.id)} style={{ background: "#2d0a0a", color: "#ef4444", border: "1px solid #ef4444" }}>✕ DELETE</button>}
                        {selected.status && (
                          <span style={{ marginLeft: "auto", background: STATUS_COLORS[selected.status] + "22", color: STATUS_COLORS[selected.status], border: `1px solid ${STATUS_COLORS[selected.status]}44`, padding: "5px 12px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>
                            ● {selected.status}
                          </span>
                        )}
                      </div>
                    </div>

                      {/* Phase 2: unified unit timeline */}
                      <div style={{ marginTop: 20, padding: "16px 18px", background: "#040c18", border: "1px solid var(--border)", borderRadius: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                          <div style={{ fontSize: 10, color: "var(--accent)", letterSpacing: 2, fontWeight: 700 }}>UNIT TIMELINE - ALL EVENTS</div>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            {["ALL", "PM", "REPAIR", "READINGS", "INSPECTION", "TRANSFER"].map(f => (
                              <button key={f} className="btn" onClick={() => setTimelineFilter(f)} style={{ background: timelineFilter === f ? "#1e3a4a" : "transparent", color: timelineFilter === f ? "#4db8e8" : "var(--muted)", border: "1px solid " + (timelineFilter === f ? "#4db8e8" : "var(--border)"), padding: "3px 10px", fontSize: 11 }}>{f}</button>
                            ))}
                          </div>
                        </div>
                        {(() => {
                          const evts = [];
                          (hoursLog[selected.id] || []).forEach(e => evts.push({ date: e.date, kind: "READING", title: "Meter reading " + Number(e.hours || 0).toLocaleString() + " hrs", detail: e.note || "" }));
                          (fuelLog[selected.id] || []).forEach(e => evts.push({ date: e.date, kind: "FUEL", title: "Fuel +" + e.litres + " L" + (e.hours != null ? " @ " + Number(e.hours).toLocaleString() + " hrs" : ""), detail: [e.note, e.by ? "by " + e.by : ""].filter(Boolean).join(" - ") }));
                          (repairHistory[selected.id] || []).forEach(r => evts.push({ date: r.date, kind: "REPAIR", title: (r.type || "Repair") + " - \u20b1" + Number(parseFloat(r.cost) || 0).toLocaleString(), detail: [r.description, r.technician ? "by " + r.technician : "", r.jobOrderNo ? "JO " + r.jobOrderNo : "", r.downtimeHours ? "Downtime " + r.downtimeHours + "h" : "", r.laborHours ? "Labour " + r.laborHours + "h" : "", r.partsUsed ? "Parts: " + r.partsUsed : ""].filter(Boolean).join(" - ") }));
                          (manualPmLog[selected.id] || []).forEach(e => evts.push({ date: e.date, kind: "PM", title: "PM service (manual) " + (e.service || e.description || ""), detail: [e.hours != null && e.hours !== "" ? Number(e.hours).toLocaleString() + " hrs" : "", (e.jo || e.jobOrderNo) ? "JO " + (e.jo || e.jobOrderNo) : "", e.tech || e.technician || "", e.cost ? "\u20b1" + Number(e.cost).toLocaleString() : ""].filter(Boolean).join(" - ") }));
                          const pmS = pmSchedules[selected.id];
                          if (pmS) {
                            const per = pmS.lastPMDatePerTier || {};
                            Object.keys(per).forEach(t => { if (per[t]) evts.push({ date: per[t], kind: "PM", title: "PM tier " + Number(t).toLocaleString() + " hrs done", detail: "@ " + Number((pmS.lastPMHoursPerTier || {})[t] || 0).toLocaleString() + " hrs" }); });
                            if (pmS.lastPMDate && !Object.values(per).includes(pmS.lastPMDate)) evts.push({ date: pmS.lastPMDate, kind: "PM", title: "PM completed", detail: "@ " + Number(pmS.lastPMHours || 0).toLocaleString() + " hrs" });
                          }
                          (inspectionReports[selected.id] || []).forEach(r => evts.push({ date: r.date, kind: "INSPECTION", title: "Inspection - " + (r.scope || "report"), detail: r.concern || r.findings || "" }));
                          (selected.locationHistory || []).forEach(t => evts.push({ date: t.date, kind: "TRANSFER", title: t.from + " to " + t.to, detail: [t.reason, t.by ? "by " + t.by : ""].filter(Boolean).join(" - ") }));
                          const kindMap = { READING: "#38bdf8", FUEL: "#f59e0b", REPAIR: "#ef4444", PM: "#22c55e", INSPECTION: "#a78bfa", TRANSFER: "#818cf8" };
                          const filtered = evts.filter(e => timelineFilter === "ALL" || (timelineFilter === "READINGS" ? (e.kind === "READING" || e.kind === "FUEL") : e.kind === timelineFilter)).sort((a, b) => new Date(b.date) - new Date(a.date));
                          if (!filtered.length) return (<div style={{ fontSize: 12, color: "var(--muted)" }}>No events recorded yet for this unit.</div>);
                          return (
                            <div style={{ maxHeight: 440, overflowY: "auto" }}>
                              {filtered.map((e, i) => (
                                <div key={i} style={{ display: "flex", gap: 10, padding: "8px 4px", borderBottom: "1px solid var(--border)", alignItems: "flex-start" }}>
                                  <span style={{ background: "var(--bg3)", border: "1px solid " + (kindMap[e.kind] || "#94a3b8") + "66", color: kindMap[e.kind] || "#94a3b8", borderRadius: 20, padding: "2px 9px", fontSize: 10, fontWeight: 700, whiteSpace: "nowrap", minWidth: 86, textAlign: "center" }}>{e.kind}</span>
                                  <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontSize: 12, fontWeight: 700 }}>{e.title}</div>
                                    {e.detail ? (<div style={{ fontSize: 11, color: "var(--muted)" }}>{e.detail}</div>) : null}
                                  </div>
                                  <span style={{ fontSize: 11, color: "var(--muted)", whiteSpace: "nowrap" }}>{e.date}</span>
                                </div>
                              ))}
                            </div>
                          );
                        })()}
                      </div>

                      {/* Phase 1 pilot: unit transfer / whereabouts */}
                      <div style={{ marginTop: 20, padding: "16px 18px", background: "#040c18", border: "1px solid var(--border)", borderRadius: 10 }}>
                        <div style={{ fontSize: 10, color: "var(--accent)", letterSpacing: 2, marginBottom: 10, fontWeight: 700 }}>LOCATION &amp; TRANSFER HISTORY</div>
                        <div style={{ fontSize: 13, marginBottom: 8 }}>Current location: <b>{selected.location || "-"}</b></div>
                        {(selected.locationHistory && selected.locationHistory.length > 0) ? (
                          <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10 }}>
                            {[...selected.locationHistory].reverse().map((h, i) => (<div key={i}>{h.date} - {h.from} &rarr; {h.to}{h.reason ? " (" + h.reason + ")" : ""} by {h.by}</div>))}
                          </div>
                        ) : (<div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10 }}>No transfers recorded yet.</div>)}
                        {!readOnly && !showTransfer && (<button className="btn" onClick={() => setShowTransfer(true)} style={{ background: "#1e3a4a", color: "#4db8e8", padding: "5px 12px", fontSize: 11 }}>TRANSFER UNIT</button>)}
                        {!readOnly && showTransfer && (
                          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginTop: 6 }}>
                            <select value={transferForm.to} onChange={e => setTransferForm(f => ({ ...f, to: e.target.value }))} style={inputStyle}>
                              <option value="">Select destination...</option>
                              {[...new Set(allData.map(u => u.location).filter(Boolean))].sort().map(loc => (<option key={loc} value={loc}>{loc}</option>))}
                            </select>
                            <input type="date" value={transferForm.date} onChange={e => setTransferForm(f => ({ ...f, date: e.target.value }))} style={{ ...inputStyle, width: 160 }} />
                            <input placeholder="Reason (e.g. temporary deployment)" value={transferForm.reason} onChange={e => setTransferForm(f => ({ ...f, reason: e.target.value }))} style={{ ...inputStyle, width: 240 }} />
                            <button className="btn" onClick={saveTransfer} style={{ background: "#052e16", color: "#22c55e" }}>SAVE TRANSFER</button>
                            <button className="btn" onClick={() => setShowTransfer(false)} style={{ background: "transparent", color: "var(--muted)" }}>CANCEL</button>
                          </div>
                        )}
                      </div>

                    {/* PM SCHEDULE SECTION -- Multi-Tier Auto-Detection */}
                    {(() => {
                      const pm = pmSchedules[selected.id];
                      const tiers = (selected.runningHours != null) ? getMultiTierPmStatus(selected.runningHours, pm) : [];
                      const hasPm = !!pm;
                      const anyUrgent = tiers.some(t => t.urgency > 0);
                      return (
                        <div style={{ padding: "20px 28px", borderBottom: "1px solid #0f2035", background: anyUrgent ? "#0f0505" : "transparent" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                            <div style={{ fontSize: 13, fontWeight: 700, color: "#818cf8", letterSpacing: 2 }}>SCHEDULE -- AUTO-DETECTED BY RUNNING HOURS</div>
                            <div style={{ display: "flex", gap: 8 }}>
                              {!readOnly && <button className="btn" onClick={() => openPmForm(selected.id)}
                                style={{ background: "#1e1b4b", color: "#818cf8", border: "1px solid #818cf844", fontSize: 11 }}>
                                {hasPm ? "EDIT NOTES" : "+ ENABLE PM TRACKING"}
                              </button>}
                              {!readOnly && hasPm && <button className="btn" onClick={() => deletePm(selected.id)} style={{ background: "#2d0a0a", color: "#ef4444", border: "1px solid #ef444444", fontSize: 11 }}>X REMOVE</button>}
                            </div>
                          </div>

                          {pmForm && pmTarget === selected.id && (
                            <div style={{ background: "var(--bg3)", border: "1px solid #818cf844", borderRadius: 10, padding: 18, marginBottom: 16 }}>
                              <div style={{ fontSize: 11, color: "#818cf8", marginBottom: 10 }}>
                                Enter the running hours when PM was last completed for each service interval. The system will automatically calculate when each is next due.
                              </div>
                              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 12 }}>
                                {PM_TIERS.map(tier => {
                                  const lastAt = pmForm.lastPMHoursPerTier ? (pmForm.lastPMHoursPerTier[tier.hours] || "") : "";
                                  const lastDate = pmForm.lastPMDatePerTier ? (pmForm.lastPMDatePerTier[tier.hours] || "") : "";
                                  return (
                                    <div key={tier.hours}>
                                      <label style={{ ...labelStyle, color: tier.color }}>{tier.label} -- Last Done At (hrs)</label>
                                      <input type="number"
                                        value={lastAt}
                                        onChange={e2 => setPmForm(p => ({
                                          ...p,
                                          lastPMHoursPerTier: { ...(p.lastPMHoursPerTier||{}), [tier.hours]: e2.target.value }
                                        }))}
                                        placeholder="0"
                                        style={{ ...inputStyle, borderColor: tier.color + "44" }} />
                                      <label style={{ ...labelStyle, color: tier.color, marginTop: 6 }}>Date Completed</label>
                                      <input type="date"
                                        value={lastDate}
                                        onChange={e2 => setPmForm(p => ({
                                          ...p,
                                          lastPMDatePerTier: { ...(p.lastPMDatePerTier||{}), [tier.hours]: e2.target.value }
                                        }))}
                                        style={{ ...inputStyle, borderColor: tier.color + "44" }} />
                                    </div>
                                  );
                                })}
                              </div>
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                                <div>
                                  <label style={labelStyle}>Overall Last PM Date (fallback)</label>
                                  <input type="date" value={pmForm.lastPMDate} onChange={e2 => setPmForm(p => ({...p, lastPMDate: e2.target.value}))} style={inputStyle} />
                                </div>
                                <div>
                                  <label style={labelStyle}>Calendar Interval (days, optional)</label>
                                  <input type="number" min="0" value={pmForm.calendarDays ?? ""} onChange={e2 => setPmForm(p => ({...p, calendarDays: e2.target.value}))} placeholder="e.g. 90" style={inputStyle} />
                                </div>
                                <div>
                                  <label style={labelStyle}>Notes</label>
                                  <input value={pmForm.notes || ""} onChange={e2 => setPmForm(p => ({...p, notes: e2.target.value}))}
                                    placeholder="Notes about last PM..." style={inputStyle} />
                                </div>
                              </div>
                              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                                <button className="btn" onClick={() => {
                                  const lph = {};
                                  const lpd = {};
                                  PM_TIERS.forEach(t => {
                                    const v = parseFloat(pmForm.lastPMHoursPerTier ? pmForm.lastPMHoursPerTier[t.hours] : "");
                                    if (!isNaN(v)) lph[t.hours] = v;
                                    const d = pmForm.lastPMDatePerTier ? pmForm.lastPMDatePerTier[t.hours] : "";
                                    if (d) lpd[t.hours] = d;
                                  });
                                  const vals = Object.values(lph);
                                  setPmSchedules(prev => ({
                                    ...prev,
                                    [selected.id]: {
                                      ...(prev[selected.id] || {}),
                                      intervalHours: 1000,
                                      lastPMHours: vals.length ? Math.max(...vals) : 0,
                                      lastPMDate: pmForm.lastPMDate,
                                      notes: pmForm.notes, calendarDays: pmForm.calendarDays ? (parseInt(pmForm.calendarDays, 10) || 0) : 0,
                                      lastPMHoursPerTier: lph,
                                      lastPMDatePerTier: lpd
                                    }
                                  }));
                                  try { const __entries = []; PM_TIERS.forEach(t => { const __d = lpd[t.hours], __h = lph[t.hours]; if (__d && __h !== undefined) __entries.push({ date: __d, hours: __h, note: "PM schedule baseline" }); }); if (pmForm.lastPMDate && vals.length) __entries.push({ date: pmForm.lastPMDate, hours: Math.max(...vals), note: "PM schedule baseline" }); if (__entries.length) setHoursLog(prev => { const arr = [...(prev[selected.id] || [])]; __entries.forEach(en => { if (!arr.some(e => e.date === en.date && Number(e.hours) === Number(en.hours))) arr.push(en); }); return { ...prev, [selected.id]: arr.sort((a, b) => new Date(a.date) - new Date(b.date)) }; }); } catch {}
                                  setPmForm(null); setPmTarget(null);
                                  showToast("PM schedule saved");
                                }} style={{ background: "#818cf8", color: "#000", fontWeight: 700 }}>SAVE</button>
                                <button className="btn" onClick={() => { setPmForm(null); setPmTarget(null); }} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)" }}>CANCEL</button>
                              </div>
                            </div>
                          )}

                          {selected.runningHours != null ? (
                            <div>
                              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 14 }}>
                                {tiers.map(tier => (
                                  <div key={tier.hours}
                                    style={{ background: tier.bg, border: "1px solid " + tier.color + "44", borderTop: "3px solid " + tier.color, borderRadius: 8, padding: "12px 14px" }}>
                                    <div style={{ fontSize: 9, color: tier.color, letterSpacing: 1.5, fontWeight: 700, marginBottom: 4 }}>{tier.name}</div>
                                    <div style={{ fontSize: 11, fontWeight: 700, color: tier.color, marginBottom: 6 }}>{tier.statusLabel}</div>
                                    <div style={{ height: 4, background: "#1a2535", borderRadius: 2, overflow: "hidden", marginBottom: 6 }}>
                                      <div style={{ height: "100%", width: tier.pct + "%", background: tier.color, borderRadius: 2, transition: "width .5s" }} />
                                    </div>
                                    <div style={{ fontSize: 10, color: "var(--muted)" }}>
                                      {tier.statusLabel === "OVERDUE"
                                        ? <span style={{ color: "#ef4444" }}>OVERDUE {Math.abs(tier.hoursRemaining).toFixed(0)} hrs</span>
                                        : <span>{tier.hoursRemaining.toFixed(0)} hrs left</span>}
                                    </div>
                                    <div style={{ fontSize: 9, color: "var(--dim)", marginTop: 2 }}>Due @ {tier.nextDueAt.toLocaleString()} hrs</div>
                                    <div style={{ fontSize: 9, color: "var(--dim)" }}>Last @ {tier.lastAt.toLocaleString()} hrs</div>
                                    {!readOnly && (
                                      <button className="btn"
                                        onClick={() => markPmDone(selected.id, selected.runningHours, tier.hours)}
                                        style={{ marginTop: 8, width: "100%", background: "#052e1688", color: "#22c55e", border: "1px solid #22c55e44", fontSize: 10, padding: "3px 0" }}>
                                        Mark Done
                                      </button>
                                    )}
                                  </div>
                                ))}
                              </div>
                              {hasPm && pm.notes && <div style={{ fontSize: 11, color: "var(--muted)", fontStyle: "italic" }}>Notes: {pm.notes}</div>}
                            </div>
                          ) : (
                            <div style={{ color: "var(--dim)", fontSize: 11, padding: "8px 0" }}>
                              Enter running hours for this unit to see automatic PM tier status.
                            </div>
                          )}
                        </div>
                      );
                    })()}

                                                            {/* MANUAL PM ENTRIES - Auto-save, min 6 rows visible */}
                    {(() => {
                      var manualEntries = manualPmLog[selected.id] || [];
                      var sortedManual = manualEntries.slice().sort(function(a,b){ var da=(a.date||""); var db=(b.date||""); var d=db.localeCompare(da); if(d!==0) return d; var ca=(a.createdAt||""); var cb=(b.createdAt||""); var c=cb.localeCompare(ca); if(c!==0) return c; var ha=parseFloat(a.hours)||0; var hb=parseFloat(b.hours)||0; return hb-ha || (b.id||0)-(a.id||0); });
                      return (
                        <div style={{ padding: "20px 28px", borderBottom: "1px solid #0f2035", background: "#0a0f1a" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 700, color: "#f5c518", letterSpacing: 2 }}>MANUAL PM SERVICE ENTRIES</div>
                              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{manualEntries.length} saved - Auto-save - Min 6 rows visible</div>
                            </div>
                            {!readOnly && (
                              <button className="btn" onClick={function(){ setManualPmForm({ gensetId: selected.id, date: new Date().toISOString().split("T")[0], hours: "", service: "", jo: "", tech: "", cost: "" }); }} style={{ background: "#f5c518", color: "#000", fontWeight: 700, fontSize: 11 }}>+ ADD MANUAL ENTRY</button>
                            )}
                          </div>
                          {manualPmForm && manualPmForm.gensetId === selected.id && (
                            <div style={{ background: "var(--bg3)", border: "1px solid #f5c51844", borderRadius: 10, padding: 16, marginBottom: 14 }}>
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr", gap: 10 }}>
                                <div><label style={labelStyle}>Date</label><input type="date" value={manualPmForm.date} onChange={function(e){ setManualPmForm(function(p){ return { ...p, date: e.target.value }; }); }} style={inputStyle} /></div>
                                <div><label style={labelStyle}>Hours</label><input type="number" value={manualPmForm.hours} onChange={function(e){ setManualPmForm(function(p){ return { ...p, hours: e.target.value }; }); }} placeholder="e.g. 34000" style={inputStyle} /></div>
                                <div><label style={labelStyle}>Service</label><input value={manualPmForm.service} onChange={function(e){ setManualPmForm(function(p){ return { ...p, service: e.target.value }; }); }} placeholder="Service..." style={inputStyle} /></div>
                                <div><label style={labelStyle}>JO No.</label><input value={manualPmForm.jo} onChange={function(e){ setManualPmForm(function(p){ return { ...p, jo: e.target.value }; }); }} placeholder="JO-####" style={inputStyle} /></div>
                                <div><label style={labelStyle}>Tech</label><input value={manualPmForm.tech} onChange={function(e){ setManualPmForm(function(p){ return { ...p, tech: e.target.value }; }); }} placeholder="Name" list="tech-datalist" style={inputStyle} /></div>
                                <div><label style={labelStyle}>Cost</label><input type="number" value={manualPmForm.cost} onChange={function(e){ setManualPmForm(function(p){ return { ...p, cost: e.target.value }; }); }} placeholder="0.00" style={inputStyle} /></div>
                              </div>
                              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                                <button className="btn" onClick={function(){ var entry = { id: Date.now(), date: manualPmForm.date, hours: manualPmForm.hours, service: manualPmForm.service, jo: manualPmForm.jo, tech: manualPmForm.tech, cost: manualPmForm.cost, createdAt: new Date().toISOString() }; setManualPmLog(function(prev){ var arr = (prev[selected.id] || []).slice(); arr.push(entry); var n = {}; for(var k in prev){ n[k]=prev[k]; } n[selected.id]=arr; return n; }); setManualPmForm(null); showToast("Manual entry saved"); }} style={{ background: "#f5c518", color: "#000", fontWeight: 700 }}>SAVE</button>
                                <button className="btn" onClick={function(){ setManualPmForm(null); }} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)" }}>CANCEL</button>
                              </div>
                            </div>
                          )}
                          <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: 8, background: "var(--bg2)", minHeight: 280 }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                              <thead><tr style={{ background: "var(--bg3)", borderBottom: "1px solid var(--border)" }}><th style={{ padding: "7px 10px", textAlign: "left", color: "var(--muted)", fontSize: 10 }}>DATE</th><th style={{ padding: "7px 10px", textAlign: "left", color: "var(--muted)", fontSize: 10 }}>HOURS</th><th style={{ padding: "7px 10px", textAlign: "left", color: "var(--muted)", fontSize: 10 }}>SERVICE</th><th style={{ padding: "7px 10px", textAlign: "left", color: "var(--muted)", fontSize: 10 }}>JO</th><th style={{ padding: "7px 10px", textAlign: "left", color: "var(--muted)", fontSize: 10 }}>TECH</th><th style={{ padding: "7px 10px", textAlign: "left", color: "var(--muted)", fontSize: 10 }}>COST</th><th style={{ padding: "7px 10px" }}></th></tr></thead>
                              <tbody>
                                {sortedManual.map(function(en, i){
                                  return (
                                    <tr key={en.id || i} style={{ borderBottom: "1px solid var(--border)", background: i%2===0 ? "var(--bg)" : "var(--bg2)" }}>
                                      <td style={{ padding: "7px 10px" }}><input type="date" value={en.date || ""} onChange={function(e){ var v=e.target.value; setManualPmLog(function(prev){ var arr=(prev[selected.id]||[]).slice(); var idx=arr.findIndex(function(x){ return x.id===en.id; }); if(idx>=0){ arr[idx]={ ...arr[idx], date: v }; } var n={}; for(var k in prev){ n[k]=prev[k]; } n[selected.id]=arr; return n; }); }} onBlur={function(){ showToast("Auto-saved"); }} style={{ background: "transparent", border: "1px solid transparent", color: "var(--text)", fontSize: 11, width: 125 }} /></td>
                                      <td style={{ padding: "7px 10px" }}><input type="number" value={en.hours || ""} onChange={function(e){ var v=e.target.value; setManualPmLog(function(prev){ var arr=(prev[selected.id]||[]).slice(); var idx=arr.findIndex(function(x){ return x.id===en.id; }); if(idx>=0){ arr[idx]={ ...arr[idx], hours: v }; } var n={}; for(var k in prev){ n[k]=prev[k]; } n[selected.id]=arr; return n; }); }} onBlur={function(){ showToast("Auto-saved"); }} placeholder="hrs" style={{ background: "transparent", border: "1px solid transparent", color: "var(--accent)", fontWeight: 600, fontSize: 11, width: 80 }} /></td>
                                      <td style={{ padding: "7px 10px" }}><input value={en.service || ""} onChange={function(e){ var v=e.target.value; setManualPmLog(function(prev){ var arr=(prev[selected.id]||[]).slice(); var idx=arr.findIndex(function(x){ return x.id===en.id; }); if(idx>=0){ arr[idx]={ ...arr[idx], service: v }; } var n={}; for(var k in prev){ n[k]=prev[k]; } n[selected.id]=arr; return n; }); }} onBlur={function(){ showToast("Auto-saved"); }} placeholder="Service" style={{ background: "transparent", border: "1px solid transparent", color: "var(--muted)", fontSize: 11, width: "100%" }} /></td>
                                      <td style={{ padding: "7px 10px" }}><input value={en.jo || ""} onChange={function(e){ var v=e.target.value; setManualPmLog(function(prev){ var arr=(prev[selected.id]||[]).slice(); var idx=arr.findIndex(function(x){ return x.id===en.id; }); if(idx>=0){ arr[idx]={ ...arr[idx], jo: v }; } var n={}; for(var k in prev){ n[k]=prev[k]; } n[selected.id]=arr; return n; }); }} onBlur={function(){ showToast("Auto-saved"); }} placeholder="JO" style={{ background: "transparent", border: "1px solid transparent", color: "#818cf8", fontSize: 11, width: 85 }} /></td>
                                      <td style={{ padding: "7px 10px" }}><input value={en.tech || ""} onChange={function(e){ var v=e.target.value; setManualPmLog(function(prev){ var arr=(prev[selected.id]||[]).slice(); var idx=arr.findIndex(function(x){ return x.id===en.id; }); if(idx>=0){ arr[idx]={ ...arr[idx], tech: v }; } var n={}; for(var k in prev){ n[k]=prev[k]; } n[selected.id]=arr; return n; }); }} onBlur={function(){ showToast("Auto-saved"); }} placeholder="Tech" style={{ background: "transparent", border: "1px solid transparent", color: "var(--muted)", fontSize: 11, width: 85 }} /></td>
                                      <td style={{ padding: "7px 10px" }}><input type="number" value={en.cost || ""} onChange={function(e){ var v=e.target.value; setManualPmLog(function(prev){ var arr=(prev[selected.id]||[]).slice(); var idx=arr.findIndex(function(x){ return x.id===en.id; }); if(idx>=0){ arr[idx]={ ...arr[idx], cost: v }; } var n={}; for(var k in prev){ n[k]=prev[k]; } n[selected.id]=arr; return n; }); }} onBlur={function(){ showToast("Auto-saved"); }} placeholder="0.00" style={{ background: "transparent", border: "1px solid transparent", color: "#f59e0b", fontWeight: 600, fontSize: 11, width: 75 }} /></td>
                                      <td style={{ padding: "7px 10px" }}><button className="btn" onClick={function(){ setManualPmLog(function(prev){ var arr=(prev[selected.id]||[]).slice(); var idx=arr.findIndex(function(x){ return x.id===en.id; }); if(idx>=0){ arr.splice(idx,1); } var n={}; for(var k in prev){ n[k]=prev[k]; } n[selected.id]=arr; return n; }); showToast("Deleted","warn"); }} style={{ background: "transparent", color: "#ef444488", border: "none", padding: "2px 6px", fontSize: 12 }}>X</button></td>
                                    </tr>
                                  );
                                })}
                                {Array.from({ length: Math.max(0, 6 - sortedManual.length) }).map(function(_, idx){
                                  return (
                                    <tr key={"blank-"+idx} style={{ borderBottom: "1px solid var(--border)", background: "var(--bg)", opacity: 0.5 }}>
                                      <td style={{ padding: "12px 10px", color: "var(--dim)", fontSize: 11 }}>-</td>
                                      <td style={{ padding: "12px 10px", color: "var(--dim)", fontSize: 11 }}>-</td>
                                      <td style={{ padding: "12px 10px", color: "var(--dim)", fontSize: 11, fontStyle: "italic" }}>{idx===0 ? "No entries yet - use + ADD - 6-row view" : "- empty -"}</td>
                                      <td style={{ padding: "12px 10px", color: "var(--dim)", fontSize: 11 }}>-</td>
                                      <td style={{ padding: "12px 10px", color: "var(--dim)", fontSize: 11 }}>-</td>
                                      <td style={{ padding: "12px 10px", color: "var(--dim)", fontSize: 11 }}>-</td>
                                      <td style={{ padding: "12px 10px" }}></td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                          <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 8, fontStyle: "italic" }}>Min 6 rows visible - Auto-save on blur - Persists via localStorage - Rendered on future loads</div>
                        </div>
                      );
                    })()}

                    {/* RUNNING HOURS LOG SECTION */}
                    {(() => {
                      const log = (hoursLog[selected.id] || []).slice().sort((a,b) => new Date(b.date)-new Date(a.date));
                      const avgDaily = getAvgDailyHours(selected.id);
                      return (
                        <div style={{ padding: "20px 28px", borderBottom: "1px solid #0f2035" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 700, color: "#4db8e8", letterSpacing: 2 }}>⏱ RUNNING HOURS LOG</div>
                              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                                {log.length} entr{log.length===1?"y":"ies"}
                                {avgDaily && <span> · avg <span style={{ color: "#f59e0b", fontWeight: 600 }}>{avgDaily.toFixed(1)} hrs/day</span></span>}
                              </div>
                            </div>
                            {!readOnly && <button className="btn" onClick={() => setHoursForm({ gensetId: selected.id, date: new Date().toISOString().split("T")[0], hours: selected.runningHours || "", note: "" })}
                              style={{ background: "#0a1a2a", color: "#4db8e8", border: "1px solid #4db8e844", fontSize: 11 }}>+ LOG READING</button>}
                          </div>

                          {hoursForm && hoursForm.gensetId === selected.id && (
                            <div style={{ background: "var(--bg3)", border: "1px solid #4db8e844", borderRadius: 10, padding: 16, marginBottom: 14 }}>
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                                <div>
                                  <label style={labelStyle}>Date</label>
                                  <input type="date" value={hoursForm.date} onChange={e => setHoursForm(p => ({...p, date: e.target.value}))} style={inputStyle} />
                                </div>
                                <div>
                                  <label style={labelStyle}>Running Hours</label>
                                  <input type="number" value={hoursForm.hours} onChange={e => setHoursForm(p => ({...p, hours: e.target.value}))} placeholder="e.g. 12500" style={inputStyle} />
                                </div>
                                <div>
                                  <label style={labelStyle}>Note (optional)</label>
                                  <input value={hoursForm.note} onChange={e => setHoursForm(p => ({...p, note: e.target.value}))} placeholder="Monthly reading, etc." style={inputStyle} />
                                </div>
                              </div>
                              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                                <button className="btn" onClick={() => { if (addHoursReading(hoursForm.gensetId, hoursForm.date, hoursForm.hours, hoursForm.note)) { showToast(`Reading saved for ${hoursForm.gensetId}`); setHoursForm(null); } }}
                                  style={{ background: "#4db8e8", color: "#000", fontWeight: 700 }}>✔ SAVE</button>
                                <button className="btn" onClick={() => setHoursForm(null)} style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)" }}>CANCEL</button>
                              </div>
                            </div>
                          )}

                          {log.length > 0 ? (
                            <div style={{ overflowX: "auto" }}>
                              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                                <thead>
                                  <tr style={{ background: "var(--bg3)", borderBottom: "1px solid var(--border)" }}>
                                    {["DATE","HOURS","CHANGE","NOTE",""].map(h => (
                                      <th key={h} style={{ padding: "7px 10px", textAlign: "left", color: "var(--muted)", fontSize: 10, letterSpacing: 1 }}>{h}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {log.map((entry, i) => {
                                    const prev = log[i+1];
                                    const delta = prev ? entry.hours - prev.hours : null;
                                    // Use the original (ascending) index to safely identify this entry for deletion
                                    const originalIdx = (hoursLog[selected.id] || []).findIndex(e => e.date === entry.date && e.hours === entry.hours && e.note === entry.note);
                                    return (
                                      <tr key={entry.date+i} style={{ borderBottom: "1px solid var(--border)", background: i%2===0?"var(--bg)":"var(--bg2)" }}>
                                        <td style={{ padding: "7px 10px", whiteSpace: "nowrap" }}>{entry.date}</td>
                                        <td style={{ padding: "7px 10px", fontWeight: 600, color: "var(--accent)" }}>{entry.hours?.toLocaleString()}</td>
                                        <td style={{ padding: "7px 10px" }}>
                                          {delta !== null ? (
                                            <span style={{ color: delta >= 0 ? "#22c55e" : "#ef4444", fontWeight: 600 }}>
                                              {delta >= 0 ? "+" : ""}{delta.toLocaleString()}
                                            </span>
                                          ) : <span style={{ color: "var(--dim)" }}>—</span>}
                                        </td>
                                        <td style={{ padding: "7px 10px", color: "var(--muted)" }}>{entry.note || "—"}</td>
                                        <td style={{ padding: "7px 10px" }}>
                                          <button className="btn" onClick={async () => {
                                            const ok = await showConfirm({ title: "Delete Reading", message: `Delete the ${entry.hours.toLocaleString()} hr reading from ${entry.date}?`, detail: "This will remove this entry from the hours log.", confirmLabel: "Delete", danger: true });
                                            if (ok) {
                                              setHoursLog(prev => {
                                                const arr = [...(prev[selected.id] || [])];
                                                if (originalIdx >= 0) arr.splice(originalIdx, 1);
                                                return { ...prev, [selected.id]: arr };
                                              });
                                              showToast("Reading deleted", "warn");
                                            }
                                          }} style={{ background: "transparent", color: "#ef444488", border: "none", padding: "2px 6px", fontSize: 12 }}>✕</button>
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          ) : (
                            <div style={{ fontSize: 12, color: "var(--dim)", fontStyle: "italic" }}>No hours readings yet. Log at least 2 readings to calculate average daily usage and estimate PM due dates.</div>
                          )}
                        </div>
                      );
                    })()}

                      {/* Phase 2: quick inspection checklist */}

                      <div style={{ marginTop: 20, padding: "16px 18px", background: "#040c18", border: "1px solid var(--border)", borderRadius: 10 }}>

                        <div style={{ fontSize: 10, color: "var(--accent)", letterSpacing: 2, marginBottom: 4, fontWeight: 700 }}>QUICK INSPECTION (PRE-SHIFT CHECKLIST)</div>

                        <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 12 }}>Mark every item PASS or FAIL, then save. FAIL items are listed in the saved report concern. Saved inspections appear in the unit's Inspection Report history.</div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 8, marginBottom: 12 }}>

                          {QUICK_ITEMS.map(item => (

                            <div key={item} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, padding: "7px 10px" }}>

                              <span style={{ fontSize: 12 }}>{item}</span>

                              <span style={{ display: "inline-flex", gap: 6 }}>

                                <button className="btn" onClick={() => setQuickCheck(p => ({ ...p, [item]: "PASS" }))} style={{ background: quickCheck[item] === "PASS" ? "#052e16" : "transparent", color: "#22c55e", border: "1px solid #22c55e55", padding: "3px 10px", fontSize: 11 }}>PASS</button>

                                <button className="btn" onClick={() => setQuickCheck(p => ({ ...p, [item]: "FAIL" }))} style={{ background: quickCheck[item] === "FAIL" ? "#2d0a0a" : "transparent", color: "#ef4444", border: "1px solid #ef444455", padding: "3px 10px", fontSize: 11 }}>FAIL</button>

                              </span>

                            </div>

                          ))}

                        </div>

                        {!readOnly && (<button className="btn" onClick={saveQuickInspection} style={{ background: "#052e16", color: "#22c55e" }}>SAVE QUICK INSPECTION</button>)}

                      </div>


                      {/* Phase 2: fuel log */}
                      <div style={{ marginTop: 20, padding: "16px 18px", background: "#040c18", border: "1px solid var(--border)", borderRadius: 10 }}>
                        <div style={{ fontSize: 10, color: "var(--accent)", letterSpacing: 2, marginBottom: 4, fontWeight: 700 }}>FUEL LOG</div>
                        <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 12 }}>Litres added at each fill. L/hr = litres added / meter-hours since previous entry (a refill approximates fuel consumed since the last fill).</div>
                        {(() => {
                          const entries = [...(fuelLog[selected.id] || [])].sort((a, b) => new Date(a.date) - new Date(b.date));
                          if (!entries.length) return (<div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10 }}>No fuel entries yet.</div>);
                          return (
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, marginBottom: 12 }}>
                              <thead><tr>{["Date", "Litres added", "Meter hrs", "L/hr", "Note", "By"].map(h => <th key={h} style={{ textAlign: "left", padding: "6px 8px", borderBottom: "2px solid var(--border)", color: "var(--muted)" }}>{h}</th>)}</tr></thead>
                              <tbody>
                                {entries.map((e, i) => {
                                  const prevE = entries[i - 1];
                                  const dh = (e.hours != null && prevE && prevE.hours != null) ? (e.hours - prevE.hours) : null;
                                  const lph = (dh !== null && dh > 0) ? (e.litres / dh) : null;
                                  return (<tr key={i}><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{e.date}</td><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{e.litres}</td><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{e.hours != null ? e.hours : "-"}</td><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{lph !== null ? lph.toFixed(2) : "-"}</td><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{e.note || "-"}</td><td style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{e.by || "-"}</td></tr>);
                                })}
                              </tbody>
                            </table>
                          );
                        })()}
                        {!readOnly && (
                          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "end" }}>
                            <div><label style={labelStyle}>Date</label><input type="date" value={fuelForm.date} onChange={e => setFuelForm(f => ({ ...f, date: e.target.value }))} style={{ ...inputStyle, width: 150 }} /></div>
                            <div><label style={labelStyle}>Litres added</label><input type="number" min="0" value={fuelForm.litres} onChange={e => setFuelForm(f => ({ ...f, litres: e.target.value }))} placeholder="e.g. 120" style={{ ...inputStyle, width: 130 }} /></div>
                            <div><label style={labelStyle}>Meter hours</label><input type="number" min="0" value={fuelForm.hours} onChange={e => setFuelForm(f => ({ ...f, hours: e.target.value }))} placeholder={selected.runningHours ?? ""} style={{ ...inputStyle, width: 140 }} /></div>
                            <div style={{ flex: 1, minWidth: 160 }}><label style={labelStyle}>Note</label><input value={fuelForm.note} onChange={e => setFuelForm(f => ({ ...f, note: e.target.value }))} placeholder="Optional" style={inputStyle} /></div>
                            <button className="btn" onClick={saveFuelLog} style={{ background: "#052e16", color: "#22c55e" }}>SAVE FUEL ENTRY</button>
                          </div>
                        )}
                      </div>

                    {/* REPAIR HISTORY SECTION */}
                    <div style={{ padding: "24px 28px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "#f5c518", letterSpacing: 2 }}>🔧 REPAIR HISTORY</div>
                          <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>
                            {repairs.length} record{repairs.length !== 1 ? "s" : ""} &nbsp;·&nbsp;
                            Total Cost: <span style={{ color: "#f59e0b" }}>₱{totalCost.toLocaleString()}</span>
                          </div>
                        </div>
                        {!readOnly && <button className="btn" onClick={() => openRepairForm(selected.id)}
                          style={{ background: "#f5c518", color: "#000", fontWeight: 700 }}>+ ADD REPAIR</button>}
                      </div>

                      {/* Add/Edit Repair Form */}
                      {repairForm && (
                        <div style={{ background: "#071828", border: "1px solid #1e3a4a", borderRadius: 10, padding: 20, marginBottom: 20 }}>
                          <div style={{ fontSize: 12, color: "#f5c518", letterSpacing: 1, marginBottom: 14 }}>
                            {editRepairId ? "✎ EDIT REPAIR RECORD" : "+ NEW REPAIR RECORD"}
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                            <div>
                              <label style={labelStyle}>Date</label>
                              <input type="date" value={repairForm.date}
                                onChange={e => setRepairForm(p => ({ ...p, date: e.target.value }))}
                                style={{ ...inputStyle }} />
                            </div>
                            <div>
                              <label style={labelStyle}>Job Order No.</label>
                              <input value={repairForm.jobOrderNo || ""}
                                onChange={e => setRepairForm(p => ({ ...p, jobOrderNo: e.target.value }))}
                                placeholder="e.g. JO-2024-001"
                                style={{ ...inputStyle }} />
                            </div>
                            <div>
                              <label style={labelStyle}>Running Hours at Service</label>
                              <input value={repairForm.hoursAtService ?? ""} type="number"
                                onChange={e => setRepairForm(p => ({ ...p, hoursAtService: e.target.value }))}
                                placeholder="e.g. 34000"
                                style={{ ...inputStyle }} />
                            </div>
                            <div>

                              <label style={labelStyle}>Downtime (hours)</label>

                              <input value={repairForm.downtimeHours ?? ""} type="number" min="0"

                                onChange={e => setRepairForm(p => ({ ...p, downtimeHours: e.target.value }))}

                                placeholder="e.g. 8"

                                style={{ ...inputStyle }} />

                            </div>

                            <div>

                              <label style={labelStyle}>Labour Hours</label>

                              <input value={repairForm.laborHours ?? ""} type="number" min="0"

                                onChange={e => setRepairForm(p => ({ ...p, laborHours: e.target.value }))}

                                placeholder="e.g. 3.5"

                                style={{ ...inputStyle }} />

                            </div>

                            <div style={{ gridColumn: "span 2" }}>

                              <label style={labelStyle}>Parts Used</label>

                              <input value={repairForm.partsUsed || ""}

                                onChange={e => setRepairForm(p => ({ ...p, partsUsed: e.target.value }))}

                                placeholder="e.g. Oil filter x2, AVR, belt..."

                                style={{ ...inputStyle }} />

                            </div>
                            <div>
                              <label style={labelStyle}>Spare Item Used (optional)</label>
                              <select value={repairForm.spareId || ""} onChange={e => setRepairForm(p => ({ ...p, spareId: e.target.value }))} style={{ ...inputStyle }}>
                                <option value="">None / not from inventory</option>
                                {spares.map(s => (<option key={s.id} value={s.id}>{s.name} (on hand: {s.qty})</option>))}
                              </select>
                            </div>
                            <div>
                              <label style={labelStyle}>Quantity Used</label>
                              <input value={repairForm.spareQtyUsed ?? ""} type="number" min="0"
                                onChange={e => setRepairForm(p => ({ ...p, spareQtyUsed: e.target.value }))}
                                placeholder="e.g. 1"
                                style={{ ...inputStyle }} />
                            </div>
                            <div>
                              <label style={labelStyle}>Repair Type</label>
                              <select value={repairForm.type}
                                onChange={e => setRepairForm(p => ({ ...p, type: e.target.value }))}
                                style={{ ...inputStyle }}>
                                {["Preventive Maintenance", "Corrective Repair", "Emergency Repair", "Overhaul", "Other"].map(t => (
                                  <option key={t} value={t}>{t}</option>
                                ))}
                              </select>
                            </div>
                            <div style={{ gridColumn: "span 2" }}>
                              <label style={labelStyle}>Description / Work Done</label>
                              <input value={repairForm.description}
                                onChange={e => setRepairForm(p => ({ ...p, description: e.target.value }))}
                                placeholder="Describe the repair work performed..."
                                style={{ ...inputStyle }} />
                            </div>
                            <div>
                              <label style={labelStyle}>
                                Technician / Personnel
                                <span onClick={() => { setTechListDraft([...TECHNICIAN_LIST]); setEditTechIdx(null); setEditTechVal(""); setTechSearch(""); setTechListModalOpen(true); }}
                                  style={{ marginLeft: 8, cursor: "pointer", color: "#4db8e8", fontSize: 9, fontWeight: 700, letterSpacing: 1, border: "1px solid #4db8e844", borderRadius: 4, padding: "1px 5px", verticalAlign: "middle" }}>
                                  ✎ EDIT LIST
                                </span>
                              </label>
                              <input value={repairForm.technician}
                                onChange={e => setRepairForm(p => ({ ...p, technician: e.target.value }))}
                                placeholder="Type or select technician..."
                                list="tech-datalist"
                                style={{ ...inputStyle }} />
                              <datalist id="tech-datalist">
                                {TECHNICIAN_LIST.map(t => <option key={t} value={t} />)}
                              </datalist>
                              {repairForm.technician && !TECHNICIAN_LIST.includes(repairForm.technician) && (
                                <div style={{ fontSize: 9, color: "#f59e0b", marginTop: 3 }}>New name not in master list</div>
                              )}
                            </div>
                            <div>
                              <label style={labelStyle}>Cost (₱)</label>
                              <input value={repairForm.cost} type="number"
                                onChange={e => setRepairForm(p => ({ ...p, cost: e.target.value }))}
                                placeholder="0.00"
                                style={{ ...inputStyle }} />
                            </div>
                            <div>
                              <label style={labelStyle}>Status</label>
                              <select value={repairForm.status}
                                onChange={e => setRepairForm(p => ({ ...p, status: e.target.value }))}
                                style={{ ...inputStyle }}>
                                {["Completed", "In Progress", "Pending", "On Hold"].map(s => (
                                  <option key={s} value={s}>{s}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                            {!readOnly && <button className="btn" onClick={() => saveRepair(selected.id)}
                              style={{ background: "#f5c518", color: "#000", fontWeight: 700 }}>
                              {editRepairId ? "✔ SAVE CHANGES" : "+ SAVE REPAIR"}
                            </button>}
                            <button className="btn" onClick={() => { setRepairForm(null); setEditRepairId(null); }}
                              style={{ background: "transparent", color: "#64748b", border: "1px solid #1e293b" }}>CANCEL</button>
                          </div>
                        </div>
                      )}

                      {/* Repair Records — Landscape Cards */}
                      {repairs.length === 0 ? (
                        <div style={{ textAlign: "center", padding: "32px", color: "#334155", fontSize: 13, border: "1px dashed #1e293b", borderRadius: 8 }}>
                          No repair records found. Click "+ ADD REPAIR" to add the first entry.
                        </div>
                      ) : (
                        <>
                          {/* Delete all for this unit */}
                          {!readOnly && <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
                            <button className="btn" onClick={() => deleteAllRepairsForUnit(selected.id)}
                              style={{ background: "#1a0505", color: "#ef4444", border: "1px solid #ef444433", fontSize: 11 }}>
                              🗑 DELETE ALL {repairs.length} REPAIR{repairs.length !== 1 ? "S" : ""} FOR {selected.id}
                            </button>
                          </div>}

                          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {[...repairs].sort((a, b) => new Date(b.date) - new Date(a.date)).map((r, i) => {
                              const tc = REPAIR_TYPE_COLORS[r.type] || REPAIR_TYPE_COLORS["Other"];
                              const statusColor = r.status === "Completed" ? "#22c55e" : r.status === "In Progress" ? "#f59e0b" : r.status === "Pending" ? "#64748b" : "#ef4444";
                              return (
                                <div key={r.id} style={{
                                  background: i % 2 === 0 ? "#04080e" : "#060c14",
                                  border: "1px solid #0f2035",
                                  borderLeft: `3px solid ${tc.color}`,
                                  borderRadius: 8,
                                  padding: "14px 16px",
                                }}>
                                  {/* Row 1: date / type / status / cost / actions */}
                                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
                                    <span style={{ color: "#64748b", fontSize: 11, whiteSpace: "nowrap", minWidth: 80 }}>📅 {r.date}</span>
                                    <span style={{ background: tc.bg, color: tc.color, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700 }}>{r.type}</span>
                                    <span style={{ color: statusColor, fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}>● {r.status}</span>
                                    {(r.hoursAtService !== undefined && r.hoursAtService !== "" && r.hoursAtService !== null) && (
                                      <span style={{ color: "#4db8e8", fontSize: 11, fontWeight: 600, background: "#0c1a2e", border: "1px solid #4db8e822", borderRadius: 4, padding: "1px 7px" }}>⏱ {parseFloat(r.hoursAtService).toLocaleString()} hrs</span>
                                    )}
                                    {r.jobOrderNo && (
                                      <span style={{ color: "#818cf8", fontSize: 11, fontWeight: 600, background: "#1e1a3a", border: "1px solid #818cf822", borderRadius: 4, padding: "1px 7px" }}>📋 JO: {r.jobOrderNo}</span>
                                    )}
                                    {r.technician && (
                                      <span style={{ color: "#475569", fontSize: 11 }}>👤 {r.technician}</span>
                                    )}
                                    {r.cost && (
                                      <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: 12 }}>
                                        ₱{parseFloat(r.cost).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                      </span>
                                    )}
                                    {/* Actions pushed to the right */}
                                    {!readOnly && <div style={{ marginLeft: "auto", display: "flex", gap: 6 }} onClick={e => e.stopPropagation()}>
                                      <button className="btn" onClick={() => openRepairForm(selected.id, r)}
                                        style={{ background: "#1e3a4a", color: "#4db8e8", padding: "3px 10px", fontSize: 11 }}>✎ EDIT</button>
                                      <button className="btn" onClick={() => deleteRepair(selected.id, r.id)}
                                        style={{ background: "#2d0a0a", color: "#ef4444", border: "1px solid #ef444433", padding: "3px 10px", fontSize: 11 }}>✕ DELETE</button>
                                    </div>}
                                  </div>
                                  {/* Row 2: full description */}
                                  <div style={{
                                    background: "#020508",
                                    border: "1px solid #0a1a28",
                                    borderRadius: 6,
                                    padding: "10px 14px",
                                    fontSize: 12,
                                    color: r.description ? "#cbd5e1" : "#334155",
                                    fontStyle: r.description ? "normal" : "italic",
                                    lineHeight: 1.6,
                                    minHeight: 36,
                                  }}>
                                    {r.description || "No description provided."}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* ADD / EDIT FORM */}
            {(view === "add" || view === "edit") && editForm && (
              <div style={{ maxWidth: 600, margin: "0 auto" }}>
                <button className="btn" onClick={() => setView("table")} style={{ background: "transparent", color: "#64748b", border: "1px solid #1e293b", marginBottom: 20 }}>← BACK</button>
                <div style={{ background: "#040810", border: "1px solid #0f2035", borderRadius: 12, padding: "28px" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 1, marginBottom: 24, color: "#38bdf8" }}>
                    {view === "add" ? "+ ADD NEW UNIT" : `✎ EDIT ${editForm.id}`}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {[
                      { key: "id", label: "Genset No.", disabled: view === "edit" },
                      { key: "location", label: "Location / Pump Station", span: true },
                      { key: "engineMaker", label: "Engine Maker" },
                      { key: "engineModel", label: "Engine Model" },
                      { key: "engineSerial", label: "Engine Serial No." },
                      { key: "altVoltage", label: "Alternator Voltage" },
                      { key: "altKva", label: "Alternator kVA" },
                      { key: "altMaker", label: "Alternator Maker" },
                      { key: "runningHours", label: "Running Hours" },
                      { key: "fuelConsumption",   label: "Fuel Consumption (L/hr)",   placeholder: "e.g. 12.5" },
                      { key: "oilConsumption",    label: "Oil Consumption (L)",        placeholder: "e.g. 2.0" },
                      { key: "fuelTankCapacity",  label: "Fuel Tank Capacity (L)",     placeholder: "e.g. 200" },
                    ].map(f => (
                      <div key={f.key} style={f.span ? { gridColumn: "span 2" } : {}}>
                        <label style={labelStyle}>{f.label}</label>
                        <input disabled={f.disabled} value={editForm[f.key] ?? ""}
                          placeholder={f.placeholder || ""}
                          onChange={e => setEditForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                          style={{ ...inputStyle, opacity: f.disabled ? 0.5 : 1 }} />
                      </div>
                    ))}
                    <div>
                      <label style={labelStyle}>Unit Status</label>
                      <select value={editForm.status || "Operational"}
                        onChange={e => setEditForm(prev => ({ ...prev, status: e.target.value }))}
                        style={{ ...inputStyle }}>
                        {STATUS_OPTS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    {/* ── Asset / Depreciation info ── */}
                    <div style={{ gridColumn: "span 2", borderTop: "1px solid #0f2035", paddingTop: 16, marginTop: 4 }}>
                      <div style={{ fontSize: 10, color: "#f59e0b", letterSpacing: 2, fontWeight: 700, marginBottom: 14 }}>💰 ASSET INFORMATION</div>
                    </div>
                    <div>
                      <label style={labelStyle}>Date Booked / Acquired</label>
                      <input type="date" value={editForm.dateBooked ?? ""}
                        onChange={e => setEditForm(prev => ({ ...prev, dateBooked: e.target.value }))}
                        style={{ ...inputStyle }} />
                    </div>
                    <div>
                      <label style={labelStyle}>Acquisition Cost (₱)</label>
                      <input type="number" min="0" step="0.01" value={editForm.acquisitionCost ?? ""}
                        onChange={e => setEditForm(prev => ({ ...prev, acquisitionCost: e.target.value }))}
                        placeholder="e.g. 250000"
                        style={{ ...inputStyle }} />
                    </div>
                    <div>
                      <label style={labelStyle}>Useful Life (years)</label>
                      <input type="number" min="1" step="1" value={editForm.usefulLife ?? ""}
                        onChange={e => setEditForm(prev => ({ ...prev, usefulLife: e.target.value }))}
                        placeholder="e.g. 10"
                        style={{ ...inputStyle }} />
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 22 }}>
                      <div onClick={() => setEditForm(prev => ({ ...prev, fullyDepreciated: !prev.fullyDepreciated }))}
                        style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${editForm.fullyDepreciated ? "#f59e0b" : "#1e3a4a"}`,
                          background: editForm.fullyDepreciated ? "#f59e0b22" : "transparent",
                          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        {editForm.fullyDepreciated && <span style={{ color: "#f59e0b", fontSize: 13, fontWeight: 700 }}>✔</span>}
                      </div>
                      <label style={{ ...labelStyle, cursor: "pointer", marginBottom: 0 }}
                        onClick={() => setEditForm(prev => ({ ...prev, fullyDepreciated: !prev.fullyDepreciated }))}>
                        Fully Depreciated
                      </label>
                    </div>

                    <div style={{ gridColumn: "span 2" }}>
                      <label style={labelStyle}>Notes / Remarks</label>
                      <textarea
                        value={editForm.notes ?? ""}
                        onChange={e => setEditForm(prev => ({ ...prev, notes: e.target.value }))}
                        placeholder="Any additional info, known issues, history notes…"
                        rows={3}
                        style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6, fontFamily: "inherit" }}
                      />
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
                    <button className="btn" onClick={saveRecord} style={{ background: "#38bdf8", color: "#000", padding: "10px 20px" }}>
                      {view === "add" ? "+ SAVE NEW UNIT" : "✔ SAVE CHANGES"}
                    </button>
                    <button className="btn" onClick={() => setView("table")} style={{ background: "transparent", color: "#64748b", border: "1px solid #1e293b", padding: "10px 20px" }}>CANCEL</button>
                  </div>
                </div>
              </div>
            )}

            {/* GLOBAL REPAIRS VIEW */}
            {view === "repairs" && (
              <div className="fade-in">
                {/* Header + Stats Bar */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "var(--gold)", letterSpacing: 1 }}>🔧 GLOBAL REPAIR LOG</div>
                    <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                      All repair records across all gensets &nbsp;·&nbsp;
                      <span style={{ color: "#f59e0b" }}>₱{allRepairs.reduce((s,r) => s+(parseFloat(r.cost)||0), 0).toLocaleString()}</span> total
                      &nbsp;·&nbsp; {Object.keys(activeRepairHistory).length} units with records
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button className="btn"
                      onClick={() => setPrintModal({ unit: null, repairs: filteredRepairs })}
                      style={{ background: "#2d1a00", color: "#f59e0b", border: "1px solid #f59e0b44", fontSize: 11, fontWeight: 700 }}
                      title="Print the currently displayed repair records">
                      🖨 PRINT {filteredRepairs.length < allRepairs.length ? "FILTERED" : "ALL"} ({filteredRepairs.length})
                    </button>
                    {!readOnly && <button className="btn" onClick={() => { setTechListDraft([...TECHNICIAN_LIST]); setEditTechIdx(null); setEditTechVal(""); setTechSearch(""); setTechListModalOpen(true); }}
                      style={{ background: "#1a2a3a", color: "#4db8e8", border: "1px solid #4db8e844", fontSize: 11 }}>
                      👤 EDIT TECHNICIANS ({TECHNICIAN_LIST.length})
                    </button>}
                    {!readOnly && filteredRepairs.length > 0 && filteredRepairs.length < allRepairs.length && (
                      <button className="btn" onClick={deleteFilteredRepairs}
                        style={{ background: "#1a0a00", color: "#f59e0b", border: "1px solid #f59e0b44", fontSize: 11 }}>
                        🗑 DELETE FILTERED ({filteredRepairs.length})
                      </button>
                    )}
                    {!readOnly && allRepairs.length > 0 && (
                      <button className="btn" onClick={deleteAllRepairsGlobal}
                        style={{ background: "#1a0505", color: "#ef4444", border: "1px solid #ef444444", fontSize: 11 }}>
                        🗑 CLEAR ALL HISTORY
                      </button>
                    )}
                  </div>
                </div>

                {/* Quick-stat pills */}
                {(() => {
                  const typeCounts = {};
                  allRepairs.forEach(r => { typeCounts[r.type] = (typeCounts[r.type]||0)+1; });
                  const pills = [
                    { label: "ALL", count: allRepairs.length, color: "var(--accent)" },
                    { label: "Preventive Maintenance", count: typeCounts["Preventive Maintenance"]||0, color: "#22c55e" },
                    { label: "Corrective Repair", count: typeCounts["Corrective Repair"]||0, color: "#f59e0b" },
                    { label: "Emergency Repair", count: typeCounts["Emergency Repair"]||0, color: "#ef4444" },
                    { label: "Overhaul", count: typeCounts["Overhaul"]||0, color: "#818cf8" },
                  ];
                  return (
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
                      {pills.map(p => (
                        <button key={p.label} className="btn"
                          onClick={() => setRepairFilter(prev => ({...prev, type: p.label === "ALL" ? "ALL" : p.label}))}
                          style={{
                            background: (repairFilter.type === p.label || (p.label==="ALL" && repairFilter.type==="ALL")) ? p.color+"22" : "transparent",
                            color: p.color,
                            border: `1px solid ${(repairFilter.type === p.label || (p.label==="ALL" && repairFilter.type==="ALL")) ? p.color : p.color+"44"}`,
                            fontSize: 10, padding: "4px 10px", fontWeight: 600
                          }}>
                          {p.label === "ALL" ? "ALL" : p.label.split(" ")[0]}
                          <span style={{ marginLeft: 5, background: p.color+"22", borderRadius: 10, padding: "1px 6px" }}>{p.count}</span>
                        </button>
                      ))}
                    </div>
                  );
                })()}

                {/* Search + Filters row */}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 12, padding: "12px 14px", background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10 }}>
                  {/* Full-text search */}
                  <div style={{ position: "relative", flex: "1 1 200px", minWidth: 200 }}>
                    <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", fontSize: 12, pointerEvents: "none" }}>🔍</span>
                    <input
                      value={repairSearch}
                      onChange={e => setRepairSearch(e.target.value)}
                      placeholder="Search genset ID, description, tech, status…"
                      style={{ ...inputStyle, paddingLeft: 30, fontSize: 12 }}
                      autoFocus={false}
                    />
                  </div>
                  <select value={repairFilter.type} onChange={e => setRepairFilter(p => ({...p, type: e.target.value}))} style={{ ...inputStyle, width: 175 }}>
                    {["ALL","Preventive Maintenance","Corrective Repair","Emergency Repair","Overhaul","Other"].map(t => (
                      <option key={t} value={t}>{t === "ALL" ? "All Types" : t}</option>
                    ))}
                  </select>
                  <input value={repairFilter.tech} onChange={e => setRepairFilter(p => ({...p, tech: e.target.value}))}
                    placeholder="Technician…" style={{ ...inputStyle, width: 150, fontSize: 12 }} />
                  <input type="date" value={repairFilter.date} onChange={e => setRepairFilter(p => ({...p, date: e.target.value}))}
                    style={{ ...inputStyle, width: 145 }} title="Show repairs from this date onwards" />
                  {(repairFilter.tech || repairFilter.type !== "ALL" || repairFilter.date || repairSearch) && (
                    <button className="btn" onClick={() => { setRepairFilter({ date: "", type: "ALL", tech: "" }); setRepairSearch(""); }}
                      style={{ background: "transparent", color: "var(--muted)", border: "1px solid var(--border)", fontSize: 11 }}>✕ CLEAR ALL</button>
                  )}
                </div>

                {/* Results count */}
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 10, display: "flex", alignItems: "center", gap: 10 }}>
                  <span>Showing <span style={{ color: "var(--accent)", fontWeight: 700 }}>{filteredRepairs.length}</span> of {allRepairs.length} records</span>
                  {filteredRepairs.length > 0 && (
                    <span style={{ color: "var(--dim)" }}>·
                      Total cost: <span style={{ color: "#f59e0b" }}>₱{filteredRepairs.reduce((s,r)=>s+(parseFloat(r.cost)||0),0).toLocaleString()}</span>
                    </span>
                  )}
                  {repairSearch && filteredRepairs.length === 0 && (
                    <span style={{ color: "#ef4444" }}>No matches for "<strong>{repairSearch}</strong>"</span>
                  )}
                </div>
                <div className="scroll-wrap" ref={scrollOverflowRef} style={{ borderRadius: 8, border: "1px solid var(--border)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                    <thead>
                      <tr style={{ background: "var(--bg2)", borderBottom: "1px solid var(--border)" }}>
                        {["GENSET","LOCATION","DATE","JO NO.","TYPE","DESCRIPTION","TECHNICIAN","COST (₱)","STATUS",""].map(h => (
                          <th key={h} style={{ padding: "9px 13px", textAlign: "left", color: "var(--muted)", letterSpacing: 1, fontSize: 10, whiteSpace: "nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRepairs.map((r, i) => {
                        const tc = REPAIR_TYPE_COLORS[r.type] || REPAIR_TYPE_COLORS["Other"];
                        const sc = r.status === "Completed" ? "#22c55e" : r.status === "In Progress" ? "#f59e0b" : r.status === "Pending" ? "#64748b" : "#ef4444";
                        const unit = data.find(d => d.id === r.gensetId);
                        return (
                          <tr key={r.id} className="row-hover" onClick={() => { const u = data.find(d => d.id === r.gensetId); if(u){ setSelected(u); setView("detail"); } }}
                            style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "var(--bg)" : "var(--bg2)" }}>
                            <td style={{ padding: "9px 13px", color: "var(--accent)", fontWeight: 700 }}><HighlightMatch text={r.gensetId} query={repairSearch} /></td>
                            <td style={{ padding: "9px 13px", color: "var(--muted)", maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{unit?.location || "—"}</td>
                            <td style={{ padding: "9px 13px", color: "#94a3b8", whiteSpace: "nowrap" }}><HighlightMatch text={r.date} query={repairSearch} /></td>
                            <td style={{ padding: "9px 13px", color: "#818cf8", fontWeight: 600, whiteSpace: "nowrap" }}><HighlightMatch text={r.jobOrderNo || "—"} query={repairSearch} /></td>
                            <td style={{ padding: "9px 13px", whiteSpace: "nowrap" }}>
                              <span style={{ background: tc.bg, color: tc.color, padding: "2px 7px", borderRadius: 4, fontSize: 10, fontWeight: 600 }}>{r.type}</span>
                            </td>
                            <td style={{ padding: "9px 13px", maxWidth: 220, color: "#cbd5e1" }}><HighlightMatch text={r.description} query={repairSearch} /></td>
                            <td style={{ padding: "9px 13px", whiteSpace: "nowrap", color: "#94a3b8" }}><HighlightMatch text={r.technician || "—"} query={repairSearch} /></td>
                            <td style={{ padding: "9px 13px", color: "#f59e0b", fontWeight: 600, whiteSpace: "nowrap" }}>
                              {r.cost ? parseFloat(r.cost).toLocaleString() : "—"}
                            </td>
                            <td style={{ padding: "9px 13px", whiteSpace: "nowrap" }}>
                              <span style={{ color: sc, fontSize: 11, fontWeight: 600 }}>● {r.status}</span>
                            </td>
                            <td style={{ padding: "9px 13px" }} onClick={e => e.stopPropagation()}>
                              {!readOnly && <button className="btn" onClick={() => deleteRepair(r.gensetId, r.id)}
                                style={{ background: "#2d0a0a", color: "#ef4444", border: "1px solid #ef444433", padding: "3px 8px", fontSize: 11 }}>✕</button>}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  {filteredRepairs.length === 0 && (
                    <div style={{ textAlign: "center", padding: "40px", color: "var(--dim)", fontSize: 13 }}>No repair records match the current filters.</div>
                  )}
                </div>
              </div>
            )}

            {/* PM SCHEDULE VIEW */}
            {view === "pm" && (
              <div className="fade-in">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "var(--gold)", letterSpacing: 1 }}>📅 PREVENTIVE MAINTENANCE SCHEDULE</div>
                    <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>Sorted by urgency · Click any row to open unit detail</div>
                  </div>
                  <button className="btn" onClick={printPmReport}
                    style={{ background: "#1a3a5c", color: "#4db8e8", border: "1px solid #4db8e844", fontWeight: 700 }}>
                    🖨 PRINT REPORT
                  </button>
                </div>
                {/* Summary Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 16, marginBottom: 24 }}>
                  {[
                    { label: "SCHEDULED UNITS", val: pmSummary.length, color: "#818cf8", icon: "📅" },
                    { label: "OVERDUE", val: pmSummary.filter(d => d.pmStatus?.label === "OVERDUE").length, color: "#ef4444", icon: "🚨" },
                    { label: "DUE SOON (≤100 hrs)", val: pmSummary.filter(d => d.pmStatus?.label === "DUE SOON").length, color: "#f59e0b", icon: "⏱" },
                    { label: "UPCOMING (≤250 hrs)", val: pmSummary.filter(d => d.pmStatus?.label === "UPCOMING").length, color: "#facc15", icon: "⚡" },
                    { label: "250-HR INTERVAL DUE", val: pm250Due.length, color: "#1e40af", icon: "🔷", onClick: () => { setPmIntervalFilter("250"); setPmDueOnly(true); } },
                  ].map(s => (
                    <div key={s.label} onClick={s.onClick} style={{ background: "var(--bg2)", border: `1px solid ${s.color}33`, borderRadius: 10, padding: "16px 20px", display: "flex", gap: 12, alignItems: "center", cursor: s.onClick ? "pointer" : "default" }}>
                      <span style={{ fontSize: 22 }}>{s.icon}</span>
                      <div>
                        <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.val}</div>
                        <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: 1 }}>{s.label}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Interval / Due filter chips */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 10, color: "var(--muted)", letterSpacing: 1, marginRight: 2 }}>INTERVAL:</span>
                  {["ALL", "250", "500", "1000", "10000"].map(iv => (
                    <button key={iv} className="btn" onClick={() => setPmIntervalFilter(iv)}
                      style={{
                        background: pmIntervalFilter === iv ? "#1e40af" : "var(--bg2)",
                        color: pmIntervalFilter === iv ? "#dbeafe" : "var(--muted)",
                        border: `1px solid ${pmIntervalFilter === iv ? "#1e40af" : "var(--border)"}`,
                        padding: "4px 12px", fontSize: 11, fontWeight: 600
                      }}>
                      {iv === "ALL" ? "ALL" : `${Number(iv).toLocaleString()} hrs`}
                    </button>
                  ))}
                  <button className="btn" onClick={() => setPmDueOnly(v => !v)}
                    style={{
                      marginLeft: 8, background: pmDueOnly ? "#3b0a0a" : "var(--bg2)",
                      color: pmDueOnly ? "#ef4444" : "var(--muted)",
                      border: `1px solid ${pmDueOnly ? "#ef4444" : "var(--border)"}`,
                      padding: "4px 12px", fontSize: 11, fontWeight: 600
                    }}>
                    {pmDueOnly ? "✓ " : ""}DUE FOR SERVICING ONLY
                  </button>
                  {(pmIntervalFilter !== "ALL" || pmDueOnly) && (
                    <button className="btn" onClick={() => { setPmIntervalFilter("ALL"); setPmDueOnly(false); }}
                      style={{ background: "transparent", color: "var(--dim)", border: "1px solid var(--border)", padding: "4px 12px", fontSize: 11 }}>
                      ✕ CLEAR
                    </button>
                  )}
                </div>

                {/* PM Table */}
                <div className="scroll-wrap" ref={scrollOverflowRef} style={{ borderRadius: 10, border: "1px solid var(--border)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                    <thead>
                      <tr style={{ background: "var(--bg2)", borderBottom: "1px solid var(--border)" }}>
                        {["GENSET","LOCATION","CURRENT HRS","LAST PM HRS","LAST PM DATE","INTERVAL","DUE AT","HRS REMAINING","EST. DUE DATE","DAILY USE","PM STATUS","PROGRESS","ACTIONS"].map(h => (
                          <th key={h} style={{ padding: "10px 13px", textAlign: "left", color: "var(--muted)", letterSpacing: 1, fontSize: 10, whiteSpace: "nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[...pmSummary]
                        .filter(d => pmIntervalFilter === "ALL" || d.pm?.intervalHours === Number(pmIntervalFilter))
                        .filter(d => !pmDueOnly || d.pmStatus?.urgent)
                        .sort((a, b) => {
                        const pa = a.pmStatus?.hoursRemaining ?? 99999;
                        const pb = b.pmStatus?.hoursRemaining ?? 99999;
                        return pa - pb; // most urgent first
                      }).map((d, i) => {
                        const ps = d.pmStatus;
                        return (
                          <tr key={d.id} className="row-hover pm-row" data-urgent={ps?.urgent ? "true" : "false"} onClick={() => { setSelected(d); setView("detail"); }}
                            style={{ borderBottom: "1px solid var(--border)", background: ps?.urgent ? (i%2===0?"#0a0505":"#0d0606") : (i%2===0?"var(--bg)":"var(--bg2)") }}>
                            <td style={{ padding: "10px 13px", color: "var(--accent)", fontWeight: 700 }}>{d.id}</td>
                            <td style={{ padding: "10px 13px", maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "var(--muted)" }}>{d.location}</td>
                            <td style={{ padding: "10px 13px", fontWeight: 600 }}>{d.runningHours?.toLocaleString() || "—"}</td>
                            <td style={{ padding: "10px 13px", color: "var(--muted)" }}>{(d.pm?.lastPMHours||0).toLocaleString()}</td>
                            <td style={{ padding: "10px 13px", color: "var(--muted)", whiteSpace: "nowrap" }}>{d.pm?.lastPMDate || "—"}</td>
                            <td style={{ padding: "10px 13px", whiteSpace: "nowrap" }}>{(d.pm?.intervalHours||0).toLocaleString()} hrs</td>
                            <td style={{ padding: "10px 13px", fontWeight: 600, whiteSpace: "nowrap" }}>{ps ? ps.dueAt.toLocaleString() : "—"}</td>
                            <td style={{ padding: "10px 13px", whiteSpace: "nowrap" }}>
                              {ps ? (
                                <span style={{ color: ps.color, fontWeight: 700 }}>
                                  {ps.label === "OVERDUE" ? `-${Math.abs(ps.hoursRemaining).toFixed(0)}` : `+${ps.hoursRemaining.toFixed(0)}`}
                                </span>
                              ) : "—"}
                            </td>
                            <td style={{ padding: "10px 13px", whiteSpace: "nowrap" }}>
                              {(() => {
                                const est = getEstimatedPmDate(d.id, d.runningHours);
                                if (!est) return <span style={{ color: "var(--dim)", fontSize: 10 }}>No log data</span>;
                                if (est.label === "OVERDUE") return <span style={{ color: "#ef4444", fontWeight: 700, fontSize: 11 }}>OVERDUE</span>;
                                const color = est.daysAway <= 30 ? "#f59e0b" : est.daysAway <= 90 ? "#facc15" : "#22c55e";
                                return (
                                  <div>
                                    <div style={{ color, fontWeight: 700, fontSize: 11 }}>{est.label}</div>
                                    <div style={{ color: "var(--muted)", fontSize: 10 }}>{est.daysAway}d away</div>
                                  </div>
                                );
                              })()}
                            </td>
                            <td style={{ padding: "10px 13px", whiteSpace: "nowrap" }}>
                              {(() => {
                                const avg = getAvgDailyHours(d.id);
                                return avg
                                  ? <span style={{ color: "#f59e0b", fontWeight: 600, fontSize: 11 }}>{avg.toFixed(1)}<span style={{ color: "var(--muted)", fontWeight: 400 }}> h/d</span></span>
                                  : <span style={{ color: "var(--dim)", fontSize: 10 }}>—</span>;
                              })()}
                            </td>
                            <td style={{ padding: "10px 13px", whiteSpace: "nowrap" }}>
                              {ps ? (
                                <span style={{ background: ps.bg, color: ps.color, padding: "3px 9px", borderRadius: 4, fontSize: 11, fontWeight: 700 }}>
                                  {ps.label === "OVERDUE" ? "⚠ " : ps.label === "DUE SOON" ? "⏱ " : ps.label === "UPCOMING" ? "⚡ " : "✓ "}{ps.label}
                                </span>
                              ) : "—"}
                            </td>
                            <td style={{ padding: "10px 13px", minWidth: 100 }}>
                              {ps && (
                                <div style={{ height: 6, background: "var(--bg3)", borderRadius: 3, overflow: "hidden" }}>
                                  <div style={{ height: "100%", width: ps.pct + "%", background: ps.color, borderRadius: 3 }} />
                                </div>
                              )}
                            </td>
                            <td style={{ padding: "10px 13px" }} onClick={e => e.stopPropagation()}>
                              <div style={{ display: "flex", gap: 5 }}>
                                {!readOnly && <button className="btn" onClick={() => { setSelected(d); openPmForm(d.id); setView("detail"); }}
                                  style={{ background: "#1e1b4b", color: "#818cf8", padding: "3px 9px", fontSize: 11 }}>✎</button>}
                                {d.runningHours && !readOnly && (
                                  <button className="btn" onClick={() => markPmDone(d.id, d.runningHours)}
                                    title="Mark PM done now"
                                    style={{ background: "#052e16", color: "#22c55e", padding: "3px 9px", fontSize: 11 }}>✔</button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  {pmSummary.length === 0 && (
                    <div style={{ textAlign: "center", padding: "48px", color: "var(--dim)", fontSize: 13 }}>
                      No PM schedules configured. Open any genset detail view and click "+ SET PM SCHEDULE" to get started.
                    </div>
                  )}
                  {pmSummary.length > 0 && pmSummary.filter(d => pmIntervalFilter === "ALL" || d.pm?.intervalHours === Number(pmIntervalFilter)).filter(d => !pmDueOnly || d.pmStatus?.urgent).length === 0 && (
                    <div style={{ textAlign: "center", padding: "48px", color: "var(--dim)", fontSize: 13 }}>
                      No scheduled units match this filter{pmIntervalFilter !== "ALL" ? ` (${Number(pmIntervalFilter).toLocaleString()} hrs interval)` : ""}{pmDueOnly ? " that are due for servicing" : ""}.
                    </div>
                  )}
                </div>

                {/* Unscheduled units */}
                {(() => {
                  const unscheduled = data.filter(d => !pmSchedules[d.id] && d.runningHours !== null);
                  if (!unscheduled.length) return null;
                  return (
                    <div style={{ marginTop: 24 }}>
                      <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 2, marginBottom: 12 }}>
                        ⚠ {unscheduled.length} UNITS WITHOUT PM SCHEDULE
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {unscheduled.sort((a,b) => (b.runningHours||0)-(a.runningHours||0)).map(d => (
                          <button key={d.id} className="btn" onClick={() => { setSelected(d); setView("detail"); }}
                            style={{ background: "var(--bg2)", color: "var(--muted)", border: "1px solid var(--border)", fontSize: 11 }}>
                            {d.id} <span style={{ color: "var(--dim)" }}>({d.runningHours?.toLocaleString()} hrs)</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
          </div>
          {/* Layout v2: mobile bottom navigation (CSS shows it <=900px) */}
          <nav className="bottom-nav" aria-label="Primary">
            <button type="button" className={view === "pm" ? "active" : ""} onClick={() => setView("pm")}>TASKS</button>
            <button type="button" className={view === "table" || view === "cards" ? "active" : ""} onClick={() => setView(listLayout)}>UNITS</button>
            <button type="button" onClick={() => { setView(listLayout); setTimeout(() => document.getElementById("main-search")?.focus(), 350); }}>SCAN</button>
            <button type="button" className={view === "dashboard" ? "active" : ""} onClick={() => setView("dashboard")}>DASHBOARD</button>
            <button type="button" onClick={() => { const s = [...document.querySelectorAll('.app-main *')].find(el => el.scrollHeight > el.clientHeight + 10); s?.scrollTo({ top: 0, behavior: "smooth" }); }}>TOP</button>
          </nav>
        </div>
      );
    }


export default App;
