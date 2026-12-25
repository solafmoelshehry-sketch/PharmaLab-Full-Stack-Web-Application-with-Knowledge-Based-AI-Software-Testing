# PharmaLab Verification Test Guide

## Requirements
- Node.js 18 or newer (tested with Node.js 22.16.0)
- npm

## Run from the PharmaLab project folder
```bash
npm install
npm test
```

## Separate test levels
```bash
npm run test:unit
npm run test:api
```

- `test/unit.test.js`: six isolated validation tests (UT-01 to UT-06).
- `test/api.test.js`: three API integration tests (IT-01 to IT-03), one end-to-end system workflow (ST-01), and the DEF-01 regression test.
- API tests use a temporary database path and a temporary port. They do not modify the normal `data/pharmalab_db.json` application database.

## Important
Install dependencies before running API tests. The test environment used to prepare this package did not have Express installed, so API and system tests were skipped there. The report correctly marks those tests as **Not Run** until they are executed on the team's computer. Capture the terminal output and application screenshots after running them, then update the report with the observed results.
