// Собирается командой node tests/build.mjs, руками не править
window.BISTRO_TESTS=[
 {
  "id": "excel-1",
  "t": "Excel 1/3. Формулы и функции",
  "d": "Ссылки на ячейки, вычисления по условиям, логические функции, поиск и ошибки в формулах.",
  "date": "2026-12-25",
  "pl": 15,
  "n": 20,
  "qs": [
   [
    "Which cell address refers to column C and row 7?",
    [
     "C7",
     "7C",
     "C:7",
     "R7C"
    ],
    0
   ],
   [
    "Which reference remains unchanged when copied?",
    [
     "A$1",
     "$A$1",
     "$A1",
     "A1"
    ],
    1
   ],
   [
    "Which reference locks only the row?",
    [
     "$A1",
     "A$1",
     "$A$1",
     "A1"
    ],
    1
   ],
   [
    "Which operator performs exponentiation?",
    [
     "^",
     "* (multiplication)",
     "%",
     "/"
    ],
    0
   ],
   [
    "What is the result of =20/4+3?",
    [
     "5",
     "7",
     "8",
     "23"
    ],
    2
   ],
   [
    "What does =MOD(17,5) return?",
    [
     "3",
     "5",
     "12",
     "2"
    ],
    3
   ],
   [
    "What does COUNT count?",
    [
     "Only text cells",
     "All nonempty cells",
     "Cells containing numbers",
     "Blank cells"
    ],
    2
   ],
   [
    "In =IF(A1>=60,\"Pass\",\"Fail\"), what is returned when A1 is 75?",
    [
     "Pass",
     "TRUE only",
     "Fail",
     "60"
    ],
    0
   ],
   [
    "Which reference locks only the column?",
    [
     "A1",
     "$A$1",
     "A$1",
     "$A1"
    ],
    3
   ],
   [
    "Why use named ranges?",
    [
     "To delete formulas",
     "To increase file size",
     "To disable calculations",
     "To make formulas easier to read and maintain"
    ],
    3
   ],
   [
    "Which symbol is the standard prefix used to write an Excel formula?",
    [
     "+",
     "#",
     "=",
     "@"
    ],
    2
   ],
   [
    "Which formula calculates 15 percent of A1?",
    [
     "=A1*15%",
     "=15/A1",
     "=A1+15",
     "=A1/15"
    ],
    0
   ],
   [
    "Which formula rounds A1 to two decimal places?",
    [
     "=ROUND(A1,2)",
     "=DECIMAL(A1,2)",
     "=ROUND(A1)",
     "=TRUNC(A1,2)"
    ],
    0
   ],
   [
    "What does =ABS(-12) return?",
    [
     "0",
     "144",
     "12",
     "-12"
    ],
    2
   ],
   [
    "Which function adds values in A1:A10?",
    [
     "=ADD(A1:A10)",
     "=TOTAL(A1:A10)",
     "=SUM(A1:A10)",
     "=PLUS(A1:A10)"
    ],
    2
   ],
   [
    "Which function returns the arithmetic mean?",
    [
     "MEAN",
     "AVGONLY",
     "MID",
     "AVERAGE"
    ],
    3
   ],
   [
    "What does COUNTA count?",
    [
     "Nonempty cells",
     "Only blank cells",
     "Only formulas with errors",
     "Only numeric cells"
    ],
    0
   ],
   [
    "Which function counts records meeting several conditions?",
    [
     "SUMIFS",
     "AVERAGEIF",
     "COUNTIF",
     "COUNTIFS"
    ],
    3
   ],
   [
    "Which function counts cells meeting one condition?",
    [
     "COUNT",
     "COUNTA",
     "COUNTIF",
     "SUMIF"
    ],
    2
   ],
   [
    "Which function can replace an error with a custom value?",
    [
     "ISBLANK",
     "COUNTIF",
     "ERRORIF",
     "IFERROR"
    ],
    3
   ]
  ]
 }
];
