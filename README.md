# WIN SAFE 시연판 (Cursor 과제용)

설치할 것 없음. 서버·DB 없음. **index.html 한 파일**을 Cursor로 고쳐서 완성합니다.
시작 파일은 11/30에 만든 시범판 '현장 안전 TBM+'로, 작업중지·위험 신고·TBM·위험성평가·결재·경영진 대시보드가 이미 동작합니다.

## 시작 (5분)
1. 이 폴더(`winsafe-demo`)를 문서 폴더 등 원하는 곳에 둡니다.
2. Cursor → File → Open Folder → `winsafe-demo` 열기.
3. Finder에서 `index.html`을 더블클릭하면 브라우저에서 앱이 열립니다. 이 창은 띄워 둡니다.
4. `PROMPTS.md`의 P1부터 Cursor 채팅에 붙여 넣고, 끝날 때마다 브라우저에서 Cmd+R(새로고침)로 확인합니다.

## 시연할 때
- 데이터는 그 브라우저에 저장됩니다. 같은 브라우저에서 창 두 개를 띄워 한쪽은 근로자, 한쪽은 소장으로 들어가면 작업중지 알림이 바로 넘어갑니다.
- 회사 위험성평가 데이터는 `data/` 폴더에 있습니다 (실명 없음). 원본 hwp·xlsx는 `refs/` 폴더에 두면 GitHub에 올라가지 않습니다.
- 처음 상태로 돌리려면 메뉴 → "예시 데이터 처음 상태로".

## 제출 링크 만들기 (GitHub Pages, 금요일)
1. Cursor 왼쪽 **소스 제어**(가지 아이콘) → Initialize Repository → 메시지 `WIN SAFE 시연판` → Commit.
2. **Publish to GitHub** → 브라우저에서 GitHub 로그인 → **Public** 선택
   (무료 계정은 공개 저장소만 Pages가 됩니다. 예시 데이터만 있으니 공개해도 괜찮습니다.)
3. github.com에서 그 저장소 → Settings → Pages → Branch를 `main`, 폴더 `/ (root)` → Save.
4. 1~2분 뒤 나오는 `https://아이디.github.io/winsafe-demo/` 주소가 제출 링크입니다. 폰에서도 열립니다.
5. 이후 고칠 때마다 Commit → Sync(푸시)하면 링크에 자동 반영됩니다.

## 사용량 아끼기
- 단계마다 새 채팅. 앞 대화가 길어지면 그만큼 많이 씁니다.
- 문구·색·크기 같은 작은 수정은 해당 줄 선택 후 **Cmd+K**.
- 오류는 콘솔의 빨간 줄만 붙이고 "고친 부분만" 요청.
- 단계가 잘 끝나면 Commit. 망가지면 소스 제어에서 되돌리고(Discard) 프롬프트를 고쳐 다시 시키는 게 더 쌉니다.

## 발표 후 실제 개발
서버·DB가 있는 정식 버전은 별도의 `win-safe-cursor-kit`(Next.js + PostgreSQL)으로 이어 갑니다.
