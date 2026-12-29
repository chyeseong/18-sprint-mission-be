# 스프린트 미션 5 - 판다마켓 상품 API

Express와 MongoDB(Mongoose)로 만든 중고마켓 상품 API입니다.

## 스프린트 미션 요구사항

### 기본 요구사항

#### 공통

- [x] Github에 스프린트 미션 PR 만들기
- [x] Express를 사용해 진행

#### 백엔드 - 중고마켓

- [x] Product 스키마 작성
  - [x] `id`, `name`, `description`, `price`, `tags`, `createdAt`, `updatedAt` 필드
- [x] 상품 등록 API (`name`, `description`, `price`, `tags` 입력)
- [x] 상품 상세 조회 API (`id`, `name`, `description`, `price`, `tags`, `createdAt` 조회)
- [x] 상품 수정 API (PATCH 메서드)
- [x] 상품 삭제 API
- [x] 상품 목록 조회 API
  - [x] `id`, `name`, `price`, `createdAt` 조회
  - [x] offset 방식 페이지네이션
  - [x] 최신순(`recent`) 정렬
  - [x] `name`, `description` 단어 검색
- [x] 각 API에 적절한 에러 처리
- [x] 각 API 응답에 적절한 상태 코드
- [x] `.env` 파일에 환경 변수 설정
- [x] CORS 설정
- [x] render.com 배포 ([배포 주소](https://one8-sprint-mission-be-1.onrender.com/products))
- [x] MongoDB 활용

## 사용 기술

- Node.js, Express
- MongoDB Atlas, Mongoose
- cors, dotenv
- Render (배포)

## 실행 방법

```bash
npm install
```

`sprint-mission-5` 폴더에 `.env` 파일을 만듭니다.

```
BASE_URL=MongoDB 접속 주소
PORT=3000
```

```bash
node app.js
```

## API

| 메서드 | 경로            | 설명           | 성공 코드 |
| ------ | --------------- | -------------- | --------- |
| POST   | `/products`     | 상품 등록      | 201       |
| GET    | `/products`     | 상품 목록 조회 | 200       |
| GET    | `/products/:id` | 상품 상세 조회 | 200       |
| PATCH  | `/products/:id` | 상품 수정      | 200       |
| DELETE | `/products/:id` | 상품 삭제      | 204       |

### 목록 조회 옵션

| 쿼리      | 설명                  | 기본값 |
| --------- | --------------------- | ------ |
| `page`    | 페이지 번호           | 1      |
| `limit`   | 한 페이지의 상품 수   | 10     |
| `keyword` | 이름 또는 설명 검색어 | 없음   |

목록은 항상 최신순으로 정렬됩니다.

예: `/products?page=1&limit=10&keyword=키보드`

### 상품 등록 예시

```json
{
  "name": "키보드",
  "description": "타건감이 좋은 키보드에요.",
  "price": 30000,
  "tags": ["전자기기"]
}
```

### 에러 응답

| 코드 | 상황                                |
| ---- | ----------------------------------- |
| 400  | 상품 ID나 입력값이 올바르지 않을 때 |
| 404  | 상품이 없을 때                      |
| 500  | 서버 에러                           |
