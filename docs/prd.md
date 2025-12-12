# Product Requirements Document (PRD)
## Chart Data Visualization Platform

---

## 1. Executive Summary

### 1.1 Product Vision
A full-stack web application that enables users to input numerical data and visualize it through dynamic charts, with persistent storage and RESTful API access for data management.

### 1.2 Objective
Demonstrate proficiency in full-stack development using NestJS, MongoDB, TypeScript, and modern web technologies by building a functional data visualization platform.

### 1.3 Target Users
- Developers learning NestJS and MongoDB
- Data analysts requiring quick visualization tools
- Technical evaluators assessing full-stack capabilities

---

## 2. Product Scope

### 2.1 In Scope
- Web-based data input interface
- Dynamic chart rendering
- RESTful CRUD APIs
- MongoDB data persistence
- Postman API documentation
- Local development environment

### 2.2 Out of Scope
- User authentication/authorization (bonus only)
- Production deployment
- Real-time collaboration
- Advanced analytics
- Mobile native applications

---

## 3. Technical Stack

### 3.1 Backend
- **Framework**: NestJS (mandatory)
- **Language**: TypeScript
- **Runtime**: Node.js v18+
- **Database**: MongoDB (local instance)
- **ORM**: Mongoose
- **Validation**: class-validator, class-transformer

### 3.2 Frontend
- **Markup**: HTML5
- **Styling**: CSS3
- **Language**: TypeScript/JavaScript
- **Charting**: Chart.js or Plotly.js

### 3.3 Development Tools
- **IDE**: VS Code (recommended)
- **API Testing**: Postman
- **Database GUI**: MongoDB Compass
- **Package Manager**: NPM

---

## 4. Functional Requirements

### 4.1 Data Input Interface

#### FR-1.1: Data Input Form
**Priority**: High  
**Description**: Users can input X-axis and Y-axis data through a web form

**Acceptance Criteria**:
- Form accepts comma-separated values (e.g., "1,2,3,4,5")
- Form accepts JSON array format (e.g., "[1,2,3,4,5]")
- Minimum 2 data points required
- X and Y arrays must have equal length
- Real-time validation with error messages
- Clear/Reset button to clear form

#### FR-1.2: Dataset Naming
**Priority**: Medium  
**Description**: Users can provide a name/label for their dataset

**Acceptance Criteria**:
- Text input for dataset name
- Name is required (max 100 characters)
- Name must be unique

#### FR-1.3: Chart Type Selection
**Priority**: Medium  
**Description**: Users can select the type of chart to render

**Acceptance Criteria**:
- Dropdown/radio buttons for chart types
- Minimum options: Line, Bar, Scatter
- Default selection: Line chart

### 4.2 Chart Visualization

#### FR-2.1: Chart Rendering
**Priority**: High  
**Description**: System renders chart based on input data

**Acceptance Criteria**:
- Chart updates immediately upon data submission
- Chart displays X and Y axis labels
- Chart is responsive and scales to container
- Chart includes legend and title
- Chart renders within 1 second of data submission

#### FR-2.2: Chart Interactivity
**Priority**: Low  
**Description**: Users can interact with the chart

**Acceptance Criteria**:
- Hover tooltips show data point values
- Zoom/pan functionality (if library supports)
- Chart can be downloaded as image (bonus)

### 4.3 Dataset Management

#### FR-3.1: Save Dataset
**Priority**: High  
**Description**: Users can save their dataset to MongoDB

**Acceptance Criteria**:
- "Save" button stores data via API
- Success/error message displayed
- Dataset appears in saved datasets list
- Timestamp recorded for creation

#### FR-3.2: View All Datasets
**Priority**: High  
**Description**: Users can view list of all saved datasets

**Acceptance Criteria**:
- Table/list displays all datasets
- Shows: name, chart type, created date
- Sorted by creation date (newest first)
- Limit display to 50 records with pagination (bonus)

#### FR-3.3: Load Dataset
**Priority**: High  
**Description**: Users can load a saved dataset

**Acceptance Criteria**:
- Click dataset from list to load
- Form populates with dataset values
- Chart renders automatically
- Selected chart type is restored

#### FR-3.4: Update Dataset
**Priority**: Medium  
**Description**: Users can modify and update existing datasets

**Acceptance Criteria**:
- Modify loaded dataset values
- "Update" button replaces "Save" button
- Confirmation message on success
- Updated timestamp recorded

#### FR-3.5: Delete Dataset
**Priority**: Medium  
**Description**: Users can delete datasets

**Acceptance Criteria**:
- Delete button/icon for each dataset
- Confirmation dialog before deletion
- Dataset removed from list immediately
- Success message displayed

---

## 5. API Requirements

### 5.1 API Endpoints

#### API-1: Create Dataset
```
POST /api/chart-data
Content-Type: application/json

Body:
{
  "datasetName": "Monthly Sales",
  "xAxisData": [1, 2, 3, 4, 5],
  "yAxisData": [100, 150, 120, 200, 180],
  "chartType": "line"
}

Response: 201 Created
{
  "_id": "507f1f77bcf86cd799439011",
  "datasetName": "Monthly Sales",
  "xAxisData": [1, 2, 3, 4, 5],
  "yAxisData": [100, 150, 120, 200, 180],
  "chartType": "line",
  "createdAt": "2025-12-12T10:30:00Z",
  "updatedAt": "2025-12-12T10:30:00Z"
}
```

#### API-2: Get All Datasets
```
GET /api/chart-data

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "datasetName": "Monthly Sales",
    "xAxisData": [1, 2, 3, 4, 5],
    "yAxisData": [100, 150, 120, 200, 180],
    "chartType": "line",
    "createdAt": "2025-12-12T10:30:00Z",
    "updatedAt": "2025-12-12T10:30:00Z"
  }
]
```

#### API-3: Get Dataset by ID
```
GET /api/chart-data/:id

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439011",
  "datasetName": "Monthly Sales",
  ...
}
```

#### API-4: Update Dataset
```
PUT /api/chart-data/:id
Content-Type: application/json

Body:
{
  "datasetName": "Updated Monthly Sales",
  "yAxisData": [105, 155, 125, 205, 185]
}

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439011",
  "datasetName": "Updated Monthly Sales",
  ...
}
```

#### API-5: Delete Dataset
```
DELETE /api/chart-data/:id

Response: 200 OK
{
  "message": "Dataset deleted successfully"
}
```

### 5.2 API Standards

**Priority**: High

**Requirements**:
- RESTful conventions followed
- Proper HTTP status codes (200, 201, 400, 404, 500)
- JSON request/response format
- CORS enabled for frontend access
- Input validation on all endpoints
- Consistent error response format:
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": ["xAxisData and yAxisData must have equal length"]
}
```

---

## 6. Data Model

### 6.1 ChartData Collection

```typescript
{
  _id: ObjectId,                    // Auto-generated by MongoDB
  datasetName: String,               // Required, max 100 chars, unique
  xAxisData: [Number],               // Required, min 2 elements
  yAxisData: [Number],               // Required, same length as xAxisData
  chartType: String,                 // Required, enum: ['line', 'bar', 'scatter']
  createdAt: Date,                   // Auto-generated timestamp
  updatedAt: Date                    // Auto-updated timestamp
}
```

### 6.2 Validation Rules

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| datasetName | String | Yes | 1-100 characters, unique |
| xAxisData | Number[] | Yes | Min 2 elements, all numbers |
| yAxisData | Number[] | Yes | Same length as xAxisData |
| chartType | String | Yes | One of: line, bar, scatter |
| createdAt | Date | Auto | ISO 8601 format |
| updatedAt | Date | Auto | ISO 8601 format |

---

## 7. Non-Functional Requirements

### 7.1 Performance
- API response time < 500ms for CRUD operations
- Chart renders within 1 second
- Supports up to 1000 data points per chart
- Database queries optimized with indexes

### 7.2 Scalability
- Architecture supports horizontal scaling (future)
- Modular code structure for feature additions

### 7.3 Reliability
- 99% uptime for local development
- Proper error handling (no unhandled exceptions)
- Graceful degradation on errors

### 7.4 Usability
- Intuitive UI requiring no documentation
- Clear error messages in plain language
- Responsive design (desktop and tablet)

### 7.5 Maintainability
- Clean code following NestJS best practices
- Proper separation of concerns (Controller/Service/Schema)
- Code comments for complex logic
- README with setup instructions

### 7.6 Security
- Input sanitization and validation
- MongoDB injection prevention (via Mongoose)
- CORS properly configured
- No sensitive data exposure in logs

---

## 8. User Interface Requirements

### 8.1 Layout Structure
```
┌─────────────────────────────────────────┐
│           Header / Title                 │
├─────────────────────────────────────────┤
│  ┌─────────────┐  ┌──────────────────┐  │
│  │             │  │                  │  │
│  │  Input Form │  │   Chart Display  │  │
│  │             │  │                  │  │
│  │   - Name    │  │    [Graph Area]  │  │
│  │   - X Data  │  │                  │  │
│  │   - Y Data  │  │                  │  │
│  │   - Type    │  │                  │  │
│  │   - Buttons │  │                  │  │
│  │             │  │                  │  │
│  └─────────────┘  └──────────────────┘  │
├─────────────────────────────────────────┤
│         Saved Datasets List              │
│  ┌─────────────────────────────────┐    │
│  │ Dataset 1  | Line  | 12/12/2025 │    │
│  │ Dataset 2  | Bar   | 12/11/2025 │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

### 8.2 Color Scheme
- Primary: Professional blue (#2563eb)
- Secondary: Gray tones for backgrounds
- Success: Green (#10b981)
- Error: Red (#ef4444)
- Neutral: White/Light gray

### 8.3 Responsive Breakpoints
- Desktop: > 1024px (two-column layout)
- Tablet: 768px - 1024px (stacked layout)
- Mobile: < 768px (out of scope for MVP)

---

## 9. Testing Requirements

### 9.1 API Testing via Postman
**Priority**: High

**Requirements**:
- Complete Postman collection with all 5 endpoints
- Example requests with valid data
- Example requests with invalid data
- Pre-request scripts for dynamic data (bonus)
- Tests for status codes
- Environment variables for base URL

### 9.2 Manual Testing Checklist
- [ ] Create dataset via webpage
- [ ] Create dataset via API
- [ ] View all datasets in UI
- [ ] Load dataset in UI
- [ ] Update dataset via UI
- [ ] Delete dataset via UI
- [ ] Test validation errors
- [ ] Test with large datasets (100+ points)
- [ ] Test with invalid data types
- [ ] Verify MongoDB persistence

---

## 10. Deployment Requirements

### 10.1 Local Development
**Priority**: High

**Requirements**:
- Application runs on `http://localhost:3000`
- MongoDB runs on default port `27017`
- Database name: `chart_data_db`
- Simple start command: `npm run start:dev`

### 10.2 Documentation
**Priority**: High

**Deliverables**:
- README.md with:
  - Prerequisites
  - Installation steps
  - Configuration guide
  - API documentation
  - Sample API requests
  - Troubleshooting guide
- Code comments
- Postman collection export

---

## 11. Success Metrics

### 11.1 Technical Metrics
- ✅ All CRUD operations functional
- ✅ Zero runtime errors
- ✅ Database connection stable
- ✅ API response times < 500ms
- ✅ Chart renders successfully

### 11.2 Code Quality Metrics
- ✅ NestJS architecture properly implemented
- ✅ TypeScript with no `any` types (where avoidable)
- ✅ Proper error handling throughout
- ✅ Validation on all inputs
- ✅ Clean, readable code structure

### 11.3 Demonstration Metrics
- ✅ Webpage functional demo completed
- ✅ All API endpoints tested in Postman
- ✅ MongoDB data verified
- ✅ Documentation complete

---

## 12. Risks and Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| MongoDB connection issues | High | Medium | Clear setup guide, connection error handling |
| Chart library compatibility | Medium | Low | Test library early, have backup option |
| CORS issues | Medium | Medium | Configure CORS properly in NestJS |
| Data validation complexity | Low | Low | Use class-validator decorators |
| Time constraints | Medium | Medium | Prioritize MVP features, defer bonuses |

---

## 13. Future Enhancements (Post-MVP)

### Phase 2 Features
- User authentication and authorization
- Multiple chart series support
- Chart export (PNG, PDF, CSV)
- Real-time updates with WebSockets
- Advanced chart customization (colors, styles)

### Phase 3 Features
- Dashboard with multiple charts
- Data import from CSV/Excel
- Sharing and collaboration
- API key management
- Rate limiting and quotas

---

## 14. Glossary

- **CRUD**: Create, Read, Update, Delete operations
- **DTO**: Data Transfer Object - defines API request/response structure
- **NestJS**: Progressive Node.js framework for building server-side applications
- **Mongoose**: ODM (Object Data Modeling) library for MongoDB
- **REST**: Representational State Transfer architectural style
- **Schema**: Database structure definition

---

## 15. Approval and Sign-off

| Role | Name | Date | Status |
|------|------|------|--------|
| Developer | [Your Name] | [Date] | Pending |
| Reviewer | [Reviewer] | [Date] | Pending |

---

**Document Version**: 1.0  
**Last Updated**: December 12, 2025  
**Next Review**: Upon project completion