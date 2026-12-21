// Seed/fallback datasets extracted from the pilot monolith (Phase 3 structure refactor).
    export const RAW_DATA = [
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
    export const RUP_INITIAL = {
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

    export const RUP_UNIT_LABELS = {
      location: "Location", engineMaker: "Engine Maker", engineModel: "Engine Model", engineSerial: "Engine Serial No.",
      altVoltage: "Voltage", altKva: "Capacity (kVA)", altMaker: "Alternator Maker", runningHours: "Running Hours",
      status: "Status in database", fuelConsumption: "Fuel Consumption", oilConsumption: "Oil Consumption",
      fuelTankCapacity: "Fuel Tank Capacity", dateBooked: "Date Booked / Acquired", acquisitionCost: "Acquisition Cost",
      usefulLife: "Useful Life (yrs)", fullyDepreciated: "Fully Depreciated", notes: "Notes / Remarks",
    };
    export function __rupPeso(n) {
      const v = parseFloat(String(n == null ? "" : n).replace(/,/g, ""));
      return isNaN(v) ? "\u2014" : "\u20b1" + v.toLocaleString("en-PH");
    }
    export function __rupEsc(s) {
      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    export function __rupDescribe(u) {
      if (!u) return "";
      const parts = ["Generator Set"];
      if (u.altKva) parts.push(u.altKva + " KVA");
      const eng = [u.engineMaker, u.engineModel].filter(Boolean).join(" ");
      if (eng) parts.push("Engine: " + eng);
      if (u.engineSerial) parts.push("S/N: " + u.engineSerial);
      return parts.join(", ");
    }

    // Initial repair history data (from Excel)
    export const INITIAL_REPAIRS = {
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
