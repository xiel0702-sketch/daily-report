// 投研日报数据
const REPORT_DATA = [
  {"date":"2027-01-01","coverage":"2026-12-31","file":"reports/2027-01-01.md"},
  {
    "date": "2027-01-01",
    "coverage": "2026-12-31",
    "file": "reports/2027-01-01.md"
  },
  {
    "date": "2026-12-31",
    "coverage": "2026-12-30",
    "file": "reports/2026-12-31.md"
  },
  {
    "date": "2026-12-31",
    "coverage": "2026-12-30",
    "file": "reports/2026-12-31.md"
  },
  {
    "date": "2026-12-30",
    "coverage": "2026-12-29",
    "file": "reports/2026-12-30.md"
  },
  {
    "date": "2026-12-30",
    "coverage": "2026-12-29",
    "file": "reports/2026-12-30.md"
  },
  {
    "date": "2026-12-29",
    "coverage": "2026-12-28",
    "file": "reports/2026-12-29.md"
  },
  {
    "date": "2026-12-29",
    "coverage": "2026-12-28",
    "file": "reports/2026-12-29.md"
  },
  {
    "date": "2026-12-28",
    "coverage": "2026-12-27",
    "file": "reports/2026-12-28.md"
  },
  {
    "date": "2026-12-28",
    "coverage": "2026-12-27",
    "file": "reports/2026-12-28.md"
  },
  {
    "date": "2026-12-27",
    "coverage": "2026-12-26",
    "file": "reports/2026-12-27.md"
  },
  {
    "date": "2026-12-27",
    "coverage": "2026-12-26",
    "file": "reports/2026-12-27.md"
  },
  {
    "date": "2026-12-26",
    "coverage": "2026-12-25",
    "file": "reports/2026-12-26.md"
  },
  {
    "date": "2026-12-26",
    "coverage": "2026-12-25",
    "file": "reports/2026-12-26.md"
  },
  {
    "date": "2026-12-25",
    "coverage": "2026-12-24",
    "file": "reports/2026-12-25.md"
  },
  {
    "date": "2026-12-25",
    "coverage": "2026-12-24",
    "file": "reports/2026-12-25.md"
  },
  {
    "date": "2026-12-24",
    "coverage": "2026-12-23",
    "file": "reports/2026-12-24.md"
  },
  {
    "date": "2026-12-24",
    "coverage": "2026-12-23",
    "file": "reports/2026-12-24.md"
  },
  {
    "date": "2026-12-23",
    "coverage": "2026-12-22",
    "file": "reports/2026-12-23.md"
  },
  {
    "date": "2026-12-23",
    "coverage": "2026-12-22",
    "file": "reports/2026-12-23.md"
  },
  {
    "date": "2026-12-22",
    "coverage": "2026-12-21",
    "file": "reports/2026-12-22.md"
  },
  {
    "date": "2026-12-22",
    "coverage": "2026-12-21",
    "file": "reports/2026-12-22.md"
  },
  {
    "date": "2026-12-21",
    "coverage": "2026-12-20",
    "file": "reports/2026-12-21.md"
  },
  {
    "date": "2026-12-21",
    "coverage": "2026-12-20",
    "file": "reports/2026-12-21.md"
  },
  {
    "date": "2026-12-20",
    "coverage": "2026-12-19",
    "file": "reports/2026-12-20.md"
  },
  {
    "date": "2026-12-20",
    "coverage": "2026-12-19",
    "file": "reports/2026-12-20.md"
  },
  {
    "date": "2026-12-19",
    "coverage": "2026-12-18",
    "file": "reports/2026-12-19.md"
  },
  {
    "date": "2026-12-19",
    "coverage": "2026-12-18",
    "file": "reports/2026-12-19.md"
  },
  {
    "date": "2026-12-18",
    "coverage": "2026-12-17",
    "file": "reports/2026-12-18.md"
  },
  {
    "date": "2026-12-18",
    "coverage": "2026-12-17",
    "file": "reports/2026-12-18.md"
  },
  {
    "date": "2026-12-17",
    "coverage": "2026-12-16",
    "file": "reports/2026-12-17.md"
  },
  {
    "date": "2026-12-17",
    "coverage": "2026-12-16",
    "file": "reports/2026-12-17.md"
  },
  {
    "date": "2026-12-16",
    "coverage": "2026-12-15",
    "file": "reports/2026-12-16.md"
  },
  {
    "date": "2026-12-16",
    "coverage": "2026-12-15",
    "file": "reports/2026-12-16.md"
  },
  {
    "date": "2026-12-15",
    "coverage": "2026-12-14",
    "file": "reports/2026-12-15.md"
  },
  {
    "date": "2026-12-15",
    "coverage": "2026-12-14",
    "file": "reports/2026-12-15.md"
  },
  {
    "date": "2026-12-14",
    "coverage": "2026-12-13",
    "file": "reports/2026-12-14.md"
  },
  {
    "date": "2026-12-14",
    "coverage": "2026-12-13",
    "file": "reports/2026-12-14.md"
  },
  {
    "date": "2026-12-13",
    "coverage": "2026-12-12",
    "file": "reports/2026-12-13.md"
  },
  {
    "date": "2026-12-13",
    "coverage": "2026-12-12",
    "file": "reports/2026-12-13.md"
  },
  {
    "date": "2026-12-12",
    "coverage": "2026-12-11",
    "file": "reports/2026-12-12.md"
  },
  {
    "date": "2026-12-12",
    "coverage": "2026-12-11",
    "file": "reports/2026-12-12.md"
  },
  {
    "date": "2026-12-11",
    "coverage": "2026-12-10",
    "file": "reports/2026-12-11.md"
  },
  {
    "date": "2026-12-10",
    "coverage": "2026-12-09",
    "file": "reports/2026-12-10.md"
  },
  {
    "date": "2026-12-09",
    "coverage": "2026-12-08",
    "file": "reports/2026-12-09.md"
  },
  {
    "date": "2026-12-09",
    "coverage": "2026-12-08",
    "file": "reports/2026-12-09.md"
  },
  {
    "date": "2026-12-08",
    "coverage": "2026-12-07",
    "file": "reports/2026-12-08.md"
  },
  {
    "date": "2026-12-08",
    "coverage": "2026-12-07",
    "file": "reports/2026-12-08.md"
  },
  {
    "date": "2026-12-07",
    "coverage": "2026-12-06",
    "file": "reports/2026-12-07.md"
  },
  {
    "date": "2026-12-07",
    "coverage": "2026-11-30 至 2026-12-06（三板块初版）",
    "file": "reports/2026-12-07.md"
  },
  {
    "date": "2026-12-06",
    "coverage": "2026-12-05",
    "file": "reports/2026-12-06.md"
  },
  {
    "date": "2026-12-05",
    "coverage": "2026-12-04",
    "file": "reports/2026-12-05.md"
  },
  {
    "date": "2026-12-04",
    "coverage": "2026-12-03",
    "file": "reports/2026-12-04.md"
  },
  {
    "date": "2026-12-03",
    "coverage": "2026-12-02",
    "file": "reports/2026-12-03.md"
  },
  {
    "date": "2026-12-02",
    "coverage": "2026-12-01",
    "file": "reports/2026-12-02.md"
  },
  {
    "date": "2026-12-01",
    "coverage": "2026-11-30",
    "file": "reports/2026-12-01.md"
  },
  {
    "date": "2026-11-30",
    "coverage": "2026-11-29",
    "file": "reports/2026-11-30.md"
  },
  {
    "date": "2026-11-29",
    "coverage": "2026-11-28",
    "file": "reports/2026-11-29.md"
  },
  {
    "date": "2026-11-28",
    "coverage": "2026-11-27",
    "file": "reports/2026-11-28.md"
  },
  {
    "date": "2026-11-27",
    "coverage": "2026-11-26",
    "file": "reports/2026-11-27.md"
  },
  {
    "date": "2026-11-26",
    "coverage": "2026-11-25",
    "file": "reports/2026-11-26.md"
  },
  {
    "date": "2026-11-25",
    "coverage": "2026-11-24",
    "file": "reports/2026-11-25.md"
  },
  {
    "date": "2026-11-24",
    "coverage": "2026-11-23",
    "file": "reports/2026-11-24.md"
  },
  {
    "date": "2026-11-23",
    "coverage": "2026-11-22",
    "file": "reports/2026-11-23.md"
  },
  {
    "date": "2026-11-22",
    "coverage": "2026-11-21",
    "file": "reports/2026-11-22.md"
  },
  {
    "date": "2026-11-21",
    "coverage": "2026-11-20",
    "file": "reports/2026-11-21.md"
  },
  {
    "date": "2026-11-20",
    "coverage": "2026-11-19",
    "file": "reports/2026-11-20.md"
  },
  {
    "date": "2026-11-19",
    "coverage": "2026-11-18",
    "file": "reports/2026-11-19.md"
  },
  {
    "date": "2026-11-18",
    "coverage": "2026-11-17",
    "file": "reports/2026-11-18.md"
  },
  {
    "date": "2026-11-17",
    "coverage": "2026-11-16",
    "file": "reports/2026-11-17.md"
  },
  {
    "date": "2026-11-16",
    "coverage": "2026-11-15",
    "file": "reports/2026-11-16.md"
  },
  {
    "date": "2026-11-15",
    "coverage": "2026-11-14",
    "file": "reports/2026-11-15.md"
  },
  {
    "date": "2026-11-14",
    "coverage": "2026-11-13",
    "file": "reports/2026-11-14.md"
  },
  {
    "date": "2026-11-13",
    "coverage": "2026-11-12",
    "file": "reports/2026-11-13.md"
  },
  {
    "date": "2026-11-12",
    "coverage": "2026-11-11",
    "file": "reports/2026-11-12.md"
  },
  {
    "date": "2026-11-11",
    "coverage": "2026-11-10",
    "file": "reports/2026-11-11.md"
  },
  {
    "date": "2026-11-09",
    "coverage": "2026-11-08",
    "file": "reports/2026-11-09.md"
  },
  {
    "date": "2026-11-08",
    "coverage": "2026-11-07",
    "file": "reports/2026-11-08.md"
  },
  {
    "date": "2026-11-07",
    "coverage": "2026-11-06",
    "file": "reports/2026-11-07.md"
  },
  {
    "date": "2026-11-06",
    "coverage": "2026-11-05",
    "file": "reports/2026-11-06.md"
  },
  {
    "date": "2026-11-05",
    "coverage": "2026-11-04",
    "file": "reports/2026-11-05.md"
  },
  {
    "date": "2026-11-04",
    "coverage": "2026-11-03",
    "file": "reports/2026-11-04.md"
  },
  {
    "date": "2026-11-03",
    "coverage": "2026-11-02",
    "file": "reports/2026-11-03.md"
  },
  {
    "date": "2026-11-02",
    "coverage": "2026-11-01",
    "file": "reports/2026-11-02.md"
  },
  {
    "date": "2026-10-31",
    "coverage": "2026-10-30",
    "file": "reports/2026-10-31.md"
  },
  {
    "date": "2026-10-30",
    "coverage": "2026-10-29",
    "file": "reports/2026-10-30.md"
  },
  {
    "date": "2026-10-29",
    "coverage": "2026-10-28",
    "file": "reports/2026-10-29.md"
  },
  {
    "date": "2026-10-28",
    "coverage": "2026-10-27",
    "file": "reports/2026-10-28.md"
  },
  {
    "date": "2026-10-27",
    "coverage": "2026-10-26",
    "file": "reports/2026-10-27.md"
  },
  {
    "date": "2026-10-26",
    "coverage": "2026-10-25",
    "file": "reports/2026-10-26.md"
  },
  {
    "date": "2026-10-25",
    "coverage": "2026-10-24",
    "file": "reports/2026-10-25.md"
  },
  {
    "date": "2026-10-24",
    "coverage": "2026-10-23",
    "file": "reports/2026-10-24.md"
  },
  {
    "date": "2026-10-23",
    "coverage": "2026-10-22",
    "file": "reports/2026-10-23.md"
  },
  {
    "date": "2026-10-22",
    "coverage": "2026-10-21",
    "file": "reports/2026-10-22.md"
  },
  {
    "date": "2026-10-21",
    "coverage": "2026-10-20",
    "file": "reports/2026-10-21.md"
  },
  {
    "date": "2026-10-20",
    "coverage": "2026-10-19",
    "file": "reports/2026-10-20.md"
  },
  {
    "date": "2026-10-19",
    "coverage": "2026-10-18",
    "file": "reports/2026-10-19.md"
  },
  {
    "date": "2026-10-18",
    "coverage": "2026-10-17",
    "file": "reports/2026-10-18.md"
  },
  {
    "date": "2026-10-17",
    "coverage": "2026-10-16",
    "file": "reports/2026-10-17.md"
  },
  {
    "date": "2026-10-16",
    "coverage": "2026-10-15",
    "file": "reports/2026-10-16.md"
  },
  {
    "date": "2026-10-14",
    "coverage": "2026-10-13",
    "file": "reports/2026-10-14.md"
  },
  {
    "date": "2026-10-13",
    "coverage": "2026-10-12",
    "file": "reports/2026-10-13.md"
  },
  {
    "date": "2026-10-12",
    "coverage": "2026-10-11",
    "file": "reports/2026-10-12.md"
  },
  {
    "date": "2026-10-11",
    "coverage": "2026-10-10",
    "file": "reports/2026-10-11.md"
  },
  {
    "date": "2026-10-10",
    "coverage": "2026-10-09",
    "file": "reports/2026-10-10.md"
  },
  {
    "date": "2026-10-09",
    "coverage": "2026-10-08",
    "file": "reports/2026-10-09.md"
  },
  {
    "date": "2026-10-08",
    "coverage": "2026-10-07",
    "file": "reports/2026-10-08.md"
  },
  {
    "date": "2026-10-07",
    "coverage": "2026-10-06",
    "file": "reports/2026-10-07.md"
  },
  {
    "date": "2026-10-06",
    "coverage": "2026-10-05",
    "file": "reports/2026-10-06.md"
  },
  {
    "date": "2026-10-05",
    "coverage": "2026-10-04",
    "file": "reports/2026-10-05.md"
  },
  {
    "date": "2026-10-04",
    "coverage": "2026-10-03",
    "file": "reports/2026-10-04.md"
  },
  {
    "date": "2026-10-03",
    "coverage": "2026-10-02",
    "file": "reports/2026-10-03.md"
  },
  {
    "date": "2026-10-02",
    "coverage": "2026-10-01",
    "file": "reports/2026-10-02.md"
  },
  {
    "date": "2026-10-01",
    "coverage": "2026-09-30",
    "file": "reports/2026-10-01.md"
  },
  {
    "date": "2026-09-30",
    "coverage": "2026-09-29",
    "file": "reports/2026-09-30.md"
  },
  {
    "date": "2026-09-29",
    "coverage": "2026-09-28",
    "file": "reports/2026-09-29.md"
  },
  {
    "date": "2026-09-28",
    "coverage": "2026-09-27",
    "file": "reports/2026-09-28.md"
  },
  {
    "date": "2026-09-27",
    "coverage": "2026-09-26",
    "file": "reports/2026-09-27.md"
  },
  {
    "date": "2026-09-26",
    "coverage": "2026-09-25",
    "file": "reports/2026-09-26.md"
  },
  {
    "date": "2026-09-25",
    "coverage": "2026-09-24",
    "file": "reports/2026-09-25.md"
  },
  {
    "date": "2026-09-24",
    "coverage": "2026-09-23",
    "file": "reports/2026-09-24.md"
  },
  {
    "date": "2026-09-23",
    "coverage": "2026-09-22",
    "file": "reports/2026-09-23.md"
  },
  {
    "date": "2026-09-22",
    "coverage": "2026-09-21",
    "file": "reports/2026-09-22.md"
  },
  {
    "date": "2026-09-21",
    "coverage": "2026-09-20",
    "file": "reports/2026-09-21.md"
  },
  {
    "date": "2026-09-20",
    "coverage": "2026-09-19",
    "file": "reports/2026-09-20.md"
  },
  {
    "date": "2026-09-19",
    "coverage": "2026-09-18",
    "file": "reports/2026-09-19.md"
  },
  {
    "date": "2026-09-18",
    "coverage": "2026-09-17",
    "file": "reports/2026-09-18.md"
  },
  {
    "date": "2026-09-17",
    "coverage": "2026-09-16",
    "file": "reports/2026-09-17.md"
  },
  {
    "date": "2026-09-16",
    "coverage": "2026-09-15",
    "file": "reports/2026-09-16.md"
  },
  {
    "date": "2026-09-15",
    "coverage": "2026-09-14",
    "file": "reports/2026-09-15.md"
  },
  {
    "date": "2026-09-14",
    "coverage": "2026-09-13",
    "file": "reports/2026-09-14.md"
  },
  {
    "date": "2026-09-13",
    "coverage": "2026-09-12",
    "file": "reports/2026-09-13.md"
  },
  {
    "date": "2026-09-12",
    "coverage": "2026-09-11",
    "file": "reports/2026-09-12.md"
  },
  {
    "date": "2026-09-11",
    "coverage": "2026-09-10",
    "file": "reports/2026-09-11.md"
  },
  {
    "date": "2026-09-10",
    "coverage": "2026-09-09",
    "file": "reports/2026-09-10.md"
  },
  {
    "date": "2026-09-09",
    "coverage": "2026-09-08",
    "file": "reports/2026-09-09.md"
  },
  {
    "date": "2026-09-08",
    "coverage": "2026-09-07",
    "file": "reports/2026-09-08.md"
  },
  {
    "date": "2026-09-07",
    "coverage": "2026-09-06",
    "file": "reports/2026-09-07.md"
  },
  {
    "date": "2026-09-06",
    "coverage": "2026-09-05",
    "file": "reports/2026-09-06.md"
  },
  {
    "date": "2026-09-05",
    "coverage": "2026-09-04",
    "file": "reports/2026-09-05.md"
  },
  {
    "date": "2026-09-04",
    "coverage": "2026-09-03",
    "file": "reports/2026-09-04.md"
  },
  {
    "date": "2026-09-03",
    "coverage": "2026-09-02",
    "file": "reports/2026-09-03.md"
  },
  {
    "date": "2026-09-02",
    "coverage": "2026-09-01",
    "file": "reports/2026-09-02.md"
  },
  {
    "date": "2026-09-01",
    "coverage": "2026-08-31",
    "file": "reports/2026-09-01.md"
  },
  {
    "date": "2026-08-23",
    "coverage": "2026-08-22",
    "file": "reports/2026-08-23.md"
  },
  {
    "date": "2026-08-22",
    "coverage": "2026-08-21",
    "file": "reports/2026-08-22.md"
  },
  {
    "date": "2026-08-21",
    "coverage": "2026-08-20",
    "file": "reports/2026-08-21.md"
  },
  {
    "date": "2026-08-20",
    "coverage": "2026-08-19",
    "file": "reports/2026-08-20.md"
  },
  {
    "date": "2026-08-19",
    "coverage": "2026-08-18",
    "file": "reports/2026-08-19.md"
  },
  {
    "date": "2026-08-18",
    "coverage": "2026-08-17",
    "file": "reports/2026-08-18.md"
  },
  {
    "date": "2026-08-17",
    "coverage": "2026-08-16",
    "file": "reports/2026-08-17.md"
  },
  {
    "date": "2026-08-16",
    "coverage": "2026-08-15",
    "file": "reports/2026-08-16.md"
  },
  {
    "date": "2026-08-15",
    "coverage": "2026-08-14",
    "file": "reports/2026-08-15.md"
  },
  {
    "date": "2026-08-14",
    "coverage": "2026-08-13",
    "file": "reports/2026-08-14.md"
  },
  {
    "date": "2026-08-13",
    "coverage": "2026-08-12",
    "file": "reports/2026-08-13.md"
  },
  {
    "date": "2026-08-12",
    "coverage": "2026-08-11",
    "file": "reports/2026-08-12.md"
  },
  {
    "date": "2026-08-11",
    "coverage": "2026-08-10",
    "file": "reports/2026-08-11.md"
  },
  {
    "date": "2026-08-10",
    "coverage": "2026-08-09",
    "file": "reports/2026-08-10.md"
  },
  {
    "date": "2026-08-09",
    "coverage": "2026-08-08",
    "file": "reports/2026-08-09.md"
  },
  {
    "date": "2026-08-08",
    "coverage": "2026-08-07",
    "file": "reports/2026-08-08.md"
  },
  {
    "date": "2026-08-07",
    "coverage": "2026-08-06",
    "file": "reports/2026-08-07.md"
  },
  {
    "date": "2026-08-06",
    "coverage": "2026-08-05",
    "file": "reports/2026-08-06.md"
  },
  {
    "date": "2026-08-05",
    "coverage": "2026-08-04",
    "file": "reports/2026-08-05.md"
  },
  {
    "date": "2026-08-04",
    "coverage": "2026-08-03",
    "file": "reports/2026-08-04.md"
  },
  {
    "date": "2026-08-03",
    "coverage": "2026-08-02",
    "file": "reports/2026-08-03.md"
  },
  {
    "date": "2026-08-02",
    "coverage": "2026-08-01",
    "file": "reports/2026-08-02.md"
  },
  {
    "date": "2026-08-01",
    "coverage": "2026-07-31",
    "file": "reports/2026-08-01.md"
  },
  {
    "date": "2026-07-31",
    "coverage": "2026-07-30",
    "file": "reports/2026-07-31.md"
  },
  {
    "date": "2026-07-30",
    "coverage": "2026-07-29",
    "file": "reports/2026-07-30.md"
  },
  {
    "date": "2026-07-29",
    "coverage": "2026-07-28",
    "file": "reports/2026-07-29.md"
  },
  {
    "date": "2026-07-28",
    "coverage": "2026-07-27",
    "file": "reports/2026-07-28.md"
  },
  {
    "date": "2026-07-27",
    "coverage": "2026-07-26",
    "file": "reports/2026-07-27.md"
  },
  {
    "date": "2026-07-26",
    "coverage": "2026-07-25",
    "file": "reports/2026-07-26.md"
  },
  {
    "date": "2026-07-25",
    "coverage": "2026-07-24",
    "file": "reports/2026-07-25.md"
  },
  {
    "date": "2026-07-24",
    "coverage": "2026-07-23",
    "file": "reports/2026-07-24.md"
  },
  {
    "date": "2026-07-23",
    "coverage": "2026-07-22",
    "file": "reports/2026-07-23.md"
  },
  {
    "date": "2026-07-22",
    "coverage": "2026-07-21",
    "file": "reports/2026-07-22.md"
  },
  {
    "date": "2026-07-21",
    "coverage": "2026-07-20",
    "file": "reports/2026-07-21.md"
  },
  {
    "date": "2026-07-20",
    "coverage": "2026-07-19",
    "file": "reports/2026-07-20.md"
  }
];

// 投研周报数据
const WEEKLY_DATA = [
  {"week": "W52", "label": "2026 Week 52", "coverage": "12月21日 — 12月27日", "file": "weekly-reports/2026-W52.md"},
  {"week": "W51", "label": "2026 Week 51", "coverage": "12月14日 — 12月20日", "file": "weekly-reports/2026-W51.md"},
  {"week": "W50", "label": "2026 Week 50", "coverage": "12月7日 — 12月13日", "file": "weekly-reports/2026-W50.md"},
  {"week": "W49", "label": "2026 Week 49", "coverage": "11月30日 — 12月6日", "file": "weekly-reports/2026-W49.md"},
  {"week": "W48", "label": "2026 Week 48", "coverage": "11月23日 — 11月29日", "file": "weekly-reports/2026-W48.md"},
  {"week": "W47", "label": "2026 Week 47", "coverage": "11月16日 — 11月22日", "file": "weekly-reports/2026-W47.md"},
  {"week": "W46", "label": "2026 Week 46", "coverage": "11月9日 — 11月15日", "file": "weekly-reports/2026-W46.md"},
  {"week": "W45", "label": "2026 Week 45", "coverage": "11月2日 — 11月8日", "file": "weekly-reports/2026-W45.md"},
  {"week": "W44", "label": "2026 Week 44", "coverage": "10月26日 — 11月1日", "file": "weekly-reports/2026-W44.md"},
  {"week": "W43", "label": "2026 Week 43", "coverage": "10月19日 — 10月25日", "file": "weekly-reports/2026-W43.md"},
  {"week": "W42", "label": "2026 Week 42", "coverage": "10月12日 — 10月18日", "file": "weekly-reports/2026-W42.md"},
  {"week": "W41", "label": "2026 Week 41", "coverage": "10月5日 — 10月11日", "file": "weekly-reports/2026-W41.md"},
  {"week": "W40", "label": "2026 Week 40", "coverage": "9月28日 — 10月4日", "file": "weekly-reports/2026-W40.md"},
  {"week": "W39", "label": "2026 Week 39", "coverage": "9月21日 — 9月27日", "file": "weekly-reports/2026-W39.md"},
  {"week": "W38", "label": "2026 Week 38", "coverage": "9月14日 — 9月20日", "file": "weekly-reports/2026-W38.md"},
  {"week": "W37", "label": "2026 Week 37", "coverage": "9月7日 — 9月13日", "file": "weekly-reports/2026-W37.md"},
  {"week": "W36", "label": "2026 Week 36", "coverage": "8月31日 — 9月6日", "file": "weekly-reports/2026-W36.md"},
  {"week": "W34", "label": "2026 Week 34", "coverage": "8月17日 — 8月23日", "file": "weekly-reports/2026-W34.md"},
  {"week": "W33", "label": "2026 Week 33", "coverage": "8月10日 — 8月16日", "file": "weekly-reports/2026-W33.md"},
  {"week": "W32", "label": "2026 Week 32", "coverage": "8月3日 — 8月9日", "file": "weekly-reports/2026-W32.md"},
  {"week": "W31", "label": "2026 Week 31", "coverage": "7月27日 — 8月2日", "file": "weekly-reports/2026-W31.md"},
  {"week": "W30", "label": "2026 Week 30", "coverage": "7月20日 — 7月26日", "file": "weekly-reports/2026-W30.md"}
];
