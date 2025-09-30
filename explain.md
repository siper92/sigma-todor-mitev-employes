# Employee Project Duration Analysis

A web application that identifies pairs of employees who have worked together on common projects for the longest period of time.

## Overview

This application processes CSV files containing employee project data and calculates which pair of employees have worked together the longest across all their common projects.

## Architecture

### Core Components

1. **CSV Processing Service** (`src/services/csvProcessor.ts`)
   - Parses CSV data with employee project information
   - Handles multiple date formats (including NULL dates as today)
   - Calculates overlapping work periods between employees
   - Identifies the pair with longest collaboration time

2. **CLI Interface** (`src/cli/index.ts`)
   - Command-line tool for batch processing
   - Accepts CSV file path as input
   - Outputs the longest working pair result

3. **Web Application** (Next.js + TypeScript)
   - File upload interface
   - Interactive data grid showing results
   - Real-time processing and visualization

4. **API Layer** (`src/app/api/`)
   - RESTful endpoints for file processing
   - Integration with the core CSV processing service

### Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **UI Components**: chadcn/ui
- **Styling**: Tailwind CSS
- **File Processing**: Node.js/tsc built-in modules
- **Date Handling**: Multiple format support with fallback parsing

## Project Structure

```
src/
├── services/
│   ├── csvProcessor.ts          # Core CSV processing logic
│   └── dateParser.ts            # Multi-format date parsing
├── cli/
│   └── index.ts                 # CLI interface
├── app/
│   ├── api/
│   │   └── process-csv/
│   │       └── route.ts         # API endpoint for CSV processing
│   ├── components/              # Reusable UI components
│   │   ├── FileUpload.tsx       # File upload component....
│   │   └── ....
│   ├── page.tsx                 # Main application page
│   └── layout.tsx               # Root layout
├── components/
│   └── ui/                   # UI components using chadcn/ui
├── lib/
│   └── utils.ts                 # Utility functions
├── styles/
│   └── globals.css              # Global styles (Tailwind CSS)
└── types/
    └── index.ts                 # TypeScript type definitions
```

## Data Flow

1. **Input**: CSV file with format: `EmpID, ProjectID, DateFrom, DateTo`
2. **Processing**:
   - Parse CSV data and validate format
   - Convert dates to standardized format (handle NULL as today)
   - Calculate overlap periods for each employee pair on common projects
   - Sum total collaboration days per pair
   - Identify pair with maximum collaboration time
3. **Output**:
   - CLI: `EmpID1, EmpID2, TotalDays`
   - Web UI: Interactive grid showing all pair collaborations

## Algorithm Overview

1. **Data Parsing**: Extract employee project records from CSV
2. **Pair Generation**: Create all possible employee pairs
3. **Project Overlap Calculation**: For each pair, find common projects and calculate overlapping work periods
4. **Aggregation**: Sum total collaboration days per employee pair
5. **Result Selection**: Return pair with maximum collaboration time

## Features

### Core Requirements
- ✅ CSV file input processing
- ✅ NULL date handling (treated as today)
- ✅ Pair identification with longest collaboration period

### Bonus Features
- ✅ Web UI with file upload
- ✅ Interactive data grid showing all employee pairs and their collaboration details
- ✅ Multiple date format support
- ✅ CLI interface for batch processing

## Input Data Format

```csv
EmpID, ProjectID, DateFrom, DateTo
143, 12, 2013-11-01, 2014-01-05
218, 10, 2012-05-16, NULL
143, 10, 2009-01-01, 2011-04-27
```

## Expected Output

**CLI Output**: `143, 218, 8`

**Web UI Output**: Interactive table showing:
- Employee ID #1
- Employee ID #2
- Project ID
- Days worked together