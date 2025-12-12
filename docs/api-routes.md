# API Routes and Test Payloads

Base URL: `http://localhost:3000`

## Routes

| Method | Path | Description | Body |
| --- | --- | --- | --- |
| GET | / | Health check returns greeting | none |
| POST | /api/chart-data | Create a chart dataset | required |
| GET | /api/chart-data | List datasets (paginated, newest first) | none |
| GET | /api/chart-data/{id} | Get one dataset by MongoDB id | none |
| PUT | /api/chart-data/{id} | Update dataset fields | optional |
| DELETE | /api/chart-data/{id} | Delete dataset | none |

## Validation (chart data)
- `datasetName`: string, required, unique, max 100 chars
- `xAxisData`: number array, required, min length 2
- `yAxisData`: number array, required, min length 2, **must be same length as `xAxisData`**
- `chartType`: one of `line`, `bar`, `scatter`

## Sample Payloads

### Create dataset (201)
```json
{
  "datasetName": "energy-demand-q1",
  "xAxisData": [0, 1, 2, 3],
  "yAxisData": [120.5, 118.2, 130.9, 128.0],
  "chartType": "line"
}
```

Possible 409 if `datasetName` already exists.

### Update dataset (200)
Only send fields you want to change. Keep `xAxisData` and `yAxisData` lengths equal when both are present.
```json
{
  "datasetName": "energy-demand-q1-rev1",
  "chartType": "bar",
  "xAxisData": [0, 1, 2, 3],
  "yAxisData": [122, 119, 134, 129]
}
```

### List datasets (200)
Supports pagination via query parameters. Defaults: `page=1`, `pageSize=5`.

- Query parameters:
  - `page` (number) — 1-based page index, default `1`
  - `pageSize` or `limit` (number) — items per page, default `5`, max `100`

Response shape example:
```json
{
  "data": [
    {
      "_id": "675a9b2fc8c4b5f3a1e2d456",
      "datasetName": "energy-demand-q1",
      "xAxisData": [0, 1, 2, 3],
      "yAxisData": [120.5, 118.2, 130.9, 128.0],
      "chartType": "line",
      "createdAt": "2025-12-12T10:15:30.000Z",
      "updatedAt": "2025-12-12T10:15:30.000Z",
      "__v": 0
    }
  ],
  "total": 42,
  "page": 1,
  "pageSize": 5,
  "totalPages": 9
}
```

### Get one dataset (200)
Same shape as list entry but single object.

### Delete dataset (200)
```json
{
  "message": "Dataset deleted successfully"
}
```

## Quick curl smoke tests
```bash
# create
curl -X POST http://localhost:3000/api/chart-data \
  -H "Content-Type: application/json" \
  -d '{"datasetName":"energy-demand-q1","xAxisData":[0,1],"yAxisData":[5,7],"chartType":"line"}'

# list
curl http://localhost:3000/api/chart-data

# get by id
curl http://localhost:3000/api/chart-data/REPLACE_ID

# update
curl -X PUT http://localhost:3000/api/chart-data/REPLACE_ID \
  -H "Content-Type: application/json" \
  -d '{"chartType":"bar"}'

# delete
curl -X DELETE http://localhost:3000/api/chart-data/REPLACE_ID
```
