Software Testing course assignment - LAB University

A utility library providing essential utility functions with a REST API built with Express.js. This project demonstrates software testing practices with comprehensive unit tests, code coverage analysis, and automated CI/CD deployment pipelines.

## Table of Contents

- [-deployment-bonus](#-deployment-bonus)
  - [Table of Contents](#table-of-contents)
  - [Features](#features)
  - [Installation](#installation)
  - [Usage](#usage)
    - [Running the Server](#running-the-server)
    - [API Endpoints](#api-endpoints)
      - [GET /capitalize](#get-capitalize)
      - [GET /words](#get-words)
      - [POST /slice](#post-slice)
      - [GET /toNumber](#get-tonumber)
      - [GET /endsWith](#get-endswith)
      - [GET /health](#get-health)
    - [Library Functions](#library-functions)
  - [Development](#development)
    - [Running Tests](#running-tests)
    - [Code Coverage](#code-coverage)
  - [Deployment](#deployment)
    - [Automated CI/CD Pipeline](#automated-cicd-pipeline)
      - [Workflow: Test Pipeline (`test.yml`)](#workflow-test-pipeline-testyml)
      - [Workflow: AWS Deployment (`deploy-aws.yml`)](#workflow-aws-deployment-deploy-awsyml)
      - [Workflow: Azure Deployment (`deploy-azure.yml`)](#workflow-azure-deployment-deploy-azureyml)
    - [Manual Deployment](#manual-deployment)
  - [Project Structure](#project-structure)
  - [Technologies](#technologies)
  - [Scripts](#scripts)
  - [License](#license)
  - [Repository](#repository)

## Features

- **40+ Utility Functions**: Comprehensive collection of utility functions for common operations
- **REST API**: Express.js API exposing key functions as HTTP endpoints
- **Full Test Coverage**: Comprehensive unit tests with Mocha and Chai
- **Code Coverage Reports**: Automated coverage reports with c8
- **CI/CD Pipelines**: Automatic testing and deployment to AWS and Azure
- **Health Check Endpoint**: Built-in health check for cloud deployments

## Installation

```bash
# Clone the repository
git clone https://github.com/roitonen/-deployment.git
cd -deployment

# Install dependencies
npm install
```

## Usage

### Running the Server

```bash
npm start
```

The server runs on port 3000 (or `PORT` environment variable if set).

### API Endpoints

#### GET /capitalize
Capitalizes the first letter of a word.

**Query Parameters:**
- `word` (string) - The word to capitalize

**Response:**
```json
{
  "result": "Hello"
}
```

**Example:**
```bash
curl "http://localhost:3000/capitalize?word=hello"
```

---

#### GET /words
Splits a string into an array of words.

**Query Parameters:**
- `str` (string) - The string to split

**Response:**
```json
{
  "result": ["hello", "world"]
}
```

**Example:**
```bash
curl "http://localhost:3000/words?str=hello%20world"
```

---

#### POST /slice
Returns a slice of an array.

**Request Body:**
```json
{
  "array": [1, 2, 3, 4],
  "start": 1,
  "end": 3
}
```

**Response:**
```json
{
  "result": [2, 3]
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/slice \
  -H "Content-Type: application/json" \
  -d '{"array": [1,2,3,4], "start": 1, "end": 3}'
```

---

#### GET /toNumber
Converts a value to a number.

**Query Parameters:**
- `value` (string) - The value to convert

**Response:**
```json
{
  "result": 3.2
}
```

**Example:**
```bash
curl "http://localhost:3000/toNumber?value=3.2"
```

---

#### GET /endsWith
Checks if a string ends with a given target string.

**Query Parameters:**
- `str` (string) - The string to inspect
- `target` (string) - The string to search for

**Response:**
```json
{
  "result": true
}
```

**Example:**
```bash
curl "http://localhost:3000/endsWith?str=hello&target=lo"
```

---

#### GET /health
Health check endpoint used by cloud platforms (AWS, Azure) to verify the app is running.

**Response:**
```json
{
  "status": "ok"
}
```

**Example:**
```bash
curl http://localhost:3000/health
```

### Library Functions

The `src/` directory contains 40+ utility functions:

**Array Functions:**
- `at` - Returns the element at index
- `castArray` - Casts value as an array
- `chunk` - Creates array chunks
- `compact` - Removes falsey values
- `difference` - Returns difference of arrays
- `drop` - Drops elements from start
- `every` - Checks if predicate returns truthy for all elements
- `filter` - Filters array by predicate
- `get` - Gets value at path
- `keys` - Gets object keys
- `map` - Maps array values
- `reduce` - Reduces array to single value
- `slice` - Creates array slice

**Type Checking:**
- `isArguments` - Checks if value is arguments object
- `isArrayLike` - Checks if value is array-like
- `isArrayLikeObject` - Checks if value is array-like object
- `isBoolean` - Checks if value is boolean
- `isBuffer` - Checks if value is Buffer
- `isDate` - Checks if value is Date
- `isEmpty` - Checks if value is empty
- `isLength` - Checks if value is valid length
- `isObject` - Checks if value is object
- `isObjectLike` - Checks if value is object-like
- `isSymbol` - Checks if value is Symbol
- `isTypedArray` - Checks if value is TypedArray

**Numeric Functions:**
- `add` - Adds two numbers
- `ceil` - Rounds up to integer
- `clamp` - Clamps number within bounds
- `divide` - Divides two numbers
- `toFinite` - Converts to finite number
- `toInteger` - Converts to integer
- `toNumber` - Converts to number

**String Functions:**
- `camelCase` - Converts to camelCase
- `capitalize` - Capitalizes first character
- `endsWith` - Checks if string ends with target
- `upperFirst` - Uppercases first character
- `toString` - Converts to string
- `words` - Splits string into words

**Utility Functions:**
- `countBy` - Creates object composed of counts
- `defaultTo` - Returns default value if original is NaN/null/undefined
- `defaultToAny` - Like defaultTo but accepts multiple defaults
- `eq` - SameValueZero comparison
- `memoize` - Memoizes function results

## Development

### Running Tests

```bash
npm test
```

Tests run with Mocha and Chai. Test suite is in `tests/test.js`.

All 40+ utility functions have comprehensive unit tests with multiple test cases each.

### Code Coverage

Generate detailed code coverage report:

```bash
npm run coverage
```

This command:
- Runs all tests
- Generates LCOV coverage data
- Creates HTML coverage report in `coverage/lcov-report/`
- Prints coverage summary to console

**Coverage excludes:** `src/.internal/` (internal helper functions)

View HTML report:
```bash
open coverage/lcov-report/index.html
```

## Deployment

### Automated CI/CD Pipeline

This project uses GitHub Actions for continuous integration and deployment.

#### Workflow: Test Pipeline (`test.yml`)

Triggered on every push to `main` branch:

1. Checkout code
2. Setup Node.js 22
3. Install dependencies
4. Run tests with coverage
5. Upload coverage to Coveralls

#### Workflow: AWS Deployment (`deploy-aws.yml`)

Triggered after successful tests:

1. Checkout code
2. Create deployment package (excludes node_modules, coverage, tests)
3. Deploy to AWS Elastic Beanstalk

**Required GitHub Secrets:**
- `AWS_ACCESS_KEY_ID` - AWS access key
- `AWS_SECRET_ACCESS_KEY` - AWS secret key
- `AWS_APP_NAME` - Elastic Beanstalk app name
- `AWS_ENV_NAME` - Elastic Beanstalk environment name
- `AWS_REGION` - AWS region (e.g., us-east-1)

#### Workflow: Azure Deployment (`deploy-azure.yml`)

Triggered after successful tests:

1. Checkout code
2. Deploy to Azure App Service

**Required GitHub Secrets:**
- `AZURE_APP_NAME` - Azure App Service name
- `AZURE_PUBLISH_PROFILE` - Azure publish profile (XML)

### Manual Deployment

To deploy manually to AWS:

```bash
# Install AWS CLI
pip install awscli

# Configure AWS credentials
aws configure

# Create deployment package
zip -r deploy.zip . \
  -x "*.git*" \
  -x "node_modules/*" \
  -x "coverage/*" \
  -x "tests/*" \
  -x ".github/*" \
  -x ".gitignore" \
  -x ".DS_Store" \
  -x "deploy.zip"

# Deploy to Elastic Beanstalk
aws elasticbeanstalk create-app-version \
  --application-name YOUR_APP_NAME \
  --version-label YOUR_VERSION \
  --source-bundle S3Bucket=YOUR_BUCKET,S3Key=deploy.zip

aws elasticbeanstalk update-environment \
  --environment-name YOUR_ENV_NAME \
  --version-label YOUR_VERSION
```

## Project Structure

```
-deployment-bonus/
├── app.js                          # Express.js application entry point
├── package.json                    # Dependencies and npm scripts
├── README.md                       # This file
├── LICENSE                         # ISC License
│
├── src/                            # Source code - utility functions
│   ├── add.js                      # Adds two numbers
│   ├── at.js                       # Returns element at index
│   ├── camelCase.js                # Converts to camelCase
│   ├── capitalize.js               # Capitalizes first character
│   ├── castArray.js                # Casts as array
│   ├── ceil.js                     # Rounds up to integer
│   ├── chunk.js                    # Creates array chunks
│   ├── clamp.js                    # Clamps number within bounds
│   ├── compact.js                  # Removes falsey values
│   ├── countBy.js                  # Creates count object
│   ├── defaultTo.js                # Returns default if NaN/null/undefined
│   ├── defaultToAny.js             # defaultTo with multiple defaults
│   ├── difference.js               # Array difference
│   ├── divide.js                   # Divides two numbers
│   ├── drop.js                     # Drops n elements from start
│   ├── endsWith.js                 # Checks string ending
│   ├── eq.js                       # SameValueZero comparison
│   ├── every.js                    # Checks predicate for all elements
│   ├── filter.js                   # Filters by predicate
│   ├── get.js                      # Gets value at path
│   ├── isArguments.js              # Type check - arguments
│   ├── isArrayLike.js              # Type check - array-like
│   ├── isArrayLikeObject.js        # Type check - array-like object
│   ├── isBoolean.js                # Type check - boolean
│   ├── isBuffer.js                 # Type check - Buffer
│   ├── isDate.js                   # Type check - Date
│   ├── isEmpty.js                  # Checks if empty
│   ├── isLength.js                 # Type check - valid length
│   ├── isObject.js                 # Type check - object
│   ├── isObjectLike.js             # Type check - object-like
│   ├── isSymbol.js                 # Type check - Symbol
│   ├── isTypedArray.js             # Type check - TypedArray
│   ├── keys.js                     # Gets object keys
│   ├── map.js                      # Maps array values
│   ├── memoize.js                  # Memoizes function results
│   ├── reduce.js                   # Reduces array to value
│   ├── slice.js                    # Creates array slice
│   ├── toFinite.js                 # Converts to finite number
│   ├── toInteger.js                # Converts to integer
│   ├── toNumber.js                 # Converts to number
│   ├── toString.js                 # Converts to string
│   ├── upperFirst.js               # Uppercases first character
│   ├── words.js                    # Splits into words
│   └── .internal/                  # Internal utilities (excluded from tests)
│       ├── arrayEach.js
│       ├── arrayReduce.js
│       ├── baseClone.js
│       ├── baseIndexOf.js
│       └── ... (40+ internal helpers)
│
├── tests/
│   └── test.js                     # Comprehensive unit tests (Mocha + Chai)
│
├── coverage/                       # Code coverage reports (generated)
│   ├── lcov.info                   # LCOV format coverage data
│   ├── lcov-report/
│   │   ├── index.html              # HTML coverage report
│   │   └── *.html                  # Per-file coverage reports
│   └── tmp/                        # Temporary coverage files
│
├── .github/
│   └── workflows/                  # GitHub Actions CI/CD
│       ├── test.yml                # Testing workflow
│       ├── deploy-aws.yml          # AWS deployment workflow
│       └── deploy-azure.yml        # Azure deployment workflow
│
└── .gitignore                      # Git ignore rules
```

## Technologies

- **Runtime**: Node.js 22
- **Framework**: Express.js 5.2.1
- **Testing Framework**: Mocha 11.7.5
- **Assertion Library**: Chai 6.2.2
- **Code Coverage**: c8 11.0.0
- **CI/CD**: GitHub Actions
- **Deployment Platforms**: AWS Elastic Beanstalk, Azure App Service
- **Module System**: ES Modules (type: "module")

## Scripts

```bash
npm start          # Start the Express server
npm test           # Run unit tests
npm run coverage   # Generate code coverage report
```

## License

MIT License
