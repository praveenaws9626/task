# Vehicle Selection Form

A complete technical assignment solution built using **Next.js + TypeScript**.

This project demonstrates:

* React + Node.js using Next.js App Router
* TypeScript across frontend and backend
* Reusable component-based architecture
* Clean folder structure
* File upload handling
* Dependent dropdown logic
* Client-side + server-side validation
* Unit testing
* ESLint support

---

## Project Objective

Build a vehicle selection form that includes:

1. Make dropdown
2. Model dropdown (depends on Make)
3. Badge dropdown (depends on Model)
4. Plain text logbook upload
5. Quick-select shortcut buttons
6. Submit data to backend API
7. Display response on screen

---

## Technology Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* Jest
* ESLint

---

## Installation & Setup

### Clone Repository

```bash
git clone <your-repository-url>
cd vehicle-selection-form
```

### Install Dependencies

```bash
npm install
```

---

## Available Commands

### Run Development Server

```bash
npm run dev
```

Open browser:

http://localhost:3000

### Build Production Version

```bash
npm run build
```

### Run Production Build

```bash
npm start
```

### Run All Test Cases

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Run ESLint

```bash
npm run lint
```

### Auto Fix ESLint Issues

```bash
npx eslint . --fix
```

---

## package.json Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "jest --runInBand",
    "test:watch": "jest --watch"
  }
}
```

---

## Features Implemented

### Vehicle Selection Dropdowns

Make Options:

* Ford
* BMW
* Tesla

Model dropdown updates based on Make.
Badge dropdown updates based on Model.

### Reset Rules

Changing Make resets:

* Model
* Badge

Changing Model resets:

* Badge

### Quick Select Buttons

* Tesla Model 3 Performance
* Ford Ranger Raptor

### File Upload

Supports only:

* .txt
* text/plain

### Submission Result

Displays:

* Make
* Model
* Badge
* Uploaded logbook content

---

## Unit Tests Included

### vehicle.test.ts

* getMakes()
* getModelsByMake()
* getBadgesByMakeAndModel()
* valid vehicle selection
* invalid vehicle selection

### route.test.ts

* valid API request
* invalid badge
* missing file
* invalid file type

---

## API Details

### Endpoint

POST /api/vehicle

### Request Content Type

multipart/form-data

### Request Fields

* make
* model
* badge
* logbook

### Success Response Example

```json
{
  "make": "tesla",
  "model": "Model 3",
  "badge": "Performance",
  "logbookContent": "Service completed"
}
```

---

## Code Quality Highlights

* Strong TypeScript typing
* Reusable UI components
* Separation of concerns
* Unit test coverage included
* ESLint ready
* Clean and scalable structure

---

## Author

Praveen Gunreddy
