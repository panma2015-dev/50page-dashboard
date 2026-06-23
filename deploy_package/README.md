# 50페이지 매출 대시보드 (배포용 패키지)

연남점 · 성수점 · 광주점 · 청주점 매출 분석 대시보드입니다.
매장별 비밀번호로 접근 권한이 구분됩니다.

---

## 🚀 가장 쉬운 배포 방법 (Vercel, 5분 소요)

### 1단계: Vercel 계정 만들기
1. https://vercel.com 접속
2. **Sign Up** → GitHub 계정으로 가입 (또는 이메일)

### 2단계: 이 프로젝트를 GitHub에 올리기
GitHub 계정이 없다면 먼저 https://github.com 에서 무료 계정을 만드세요.

**방법 A — GitHub 웹사이트에서 직접 업로드 (터미널 불필요)**
1. GitHub에서 새 저장소(Repository) 생성 → 이름 예: `50page-dashboard`
2. "uploading an existing file" 클릭
3. 이 폴더 안의 모든 파일을 드래그해서 업로드
4. Commit changes 클릭

**방법 B — 터미널 사용 (개발자용)**
```bash
cd 이 폴더 경로
git init
git add .
git commit -m "Initial commit"
git remote add origin [당신의 GitHub 저장소 URL]
git push -u origin main
```

### 3단계: Vercel에서 배포
1. Vercel 대시보드에서 **Add New → Project** 클릭
2. 방금 만든 GitHub 저장소 선택 → **Import**
3. Framework Preset이 자동으로 **Vite**로 인식됩니다 (수정 불필요)
4. **Deploy** 클릭
5. 1~2분 후 `https://50page-dashboard.vercel.app` 같은 주소가 생성됩니다

### 4단계: 완료!
이 URL을 직원들에게 공유하면, 각자 본인 매장 비밀번호를 입력해서 접속할 수 있어요.

---

## 🔐 매장별 비밀번호

| 매장 | 비밀번호 |
|---|---|
| 연남점 | `yeonnam2026` |
| 성수점 | `seongsu2026` |
| 광주점 | `gwangju2026` |
| 청주점 | `cheongju2026` |
| 본사(전체) | `headquarters2026` |

> ⚠️ 비밀번호를 변경하려면 `src/App.jsx` 파일 안에서
> `PASSWORD_TO_STORE` 객체를 찾아 수정한 후 다시 배포(재배포)하면 됩니다.
> Vercel은 GitHub에 새로 푸시(push)할 때마다 자동으로 재배포됩니다.

---

## 💻 로컬에서 미리 확인하고 싶다면 (선택사항)

Node.js가 설치되어 있다면:

```bash
npm install
npm run dev
```

터미널에 나온 주소(예: http://localhost:5173)를 브라우저에서 열면 미리 확인할 수 있습니다.

---

## 📁 파일 구성

```
├── index.html          웹페이지 기본 틀
├── package.json        필요한 라이브러리 목록
├── vite.config.js       빌드 설정
├── vercel.json          Vercel 배포 설정 (라우팅)
└── src/
    ├── main.jsx         React 시작점
    └── App.jsx          대시보드 전체 코드 (데이터, 차트, 로그인 로직 포함)
```

매출 데이터를 업데이트하려면 `src/App.jsx` 안의 `DATA` 객체를 수정하면 됩니다.

---

## ⚠️ 보안 관련 안내

현재 비밀번호는 코드 안에 평문으로 저장되어 있어 브라우저 개발자도구로 확인 가능합니다.
가벼운 접근 제한 목적으로는 충분하지만, 외부 유출을 막아야 하는 수준의 민감한 정보라면
서버 기반 인증(데이터베이스 + 로그인 시스템)으로 업그레이드를 권장합니다.
