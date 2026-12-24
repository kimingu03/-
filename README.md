# 메아리 루프 · Echo Loop

HTML로 만든 게임을 Electron으로 감싼 Windows 데스크톱 버전입니다.

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 게임 본체 |
| `main.js` | 창 생성, F11 전체 화면 |
| `preload.js` | 게임의 전체 화면·종료 버튼 연결 |
| `package.json`, `package-lock.json` | 빌드 설정과 의존성 버전 |
| `.github/workflows/build.yml` | GitHub에서 EXE 자동 빌드 |

## 실행과 빌드

Node.js 22 이상이 필요합니다.

```bash
npm ci
npm start      # 바로 실행
npm run build  # dist/EchoLoop.exe 생성
```

## GitHub에서 빌드하기

Actions 탭에서 **Build Windows EXE → Run workflow**를 누르거나 `v1.4.0` 같은 태그를 푸시하면, 완료된 실행 화면의 Artifacts에서 EXE를 받을 수 있습니다.
