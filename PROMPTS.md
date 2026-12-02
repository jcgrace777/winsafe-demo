# Cursor 오더 순서 (v7 완성본)

v7은 모든 기능이 이미 들어간 완성본입니다. Cursor에서는 **열기 → 확인 → (선택) 다듬기 → GitHub 올리기** 순서로만 진행합니다.
각 단계는 **새 채팅**(Cmd+L → 새 채팅)에서, 모드는 **Agent**, 모델은 Auto 또는 Claude Sonnet.
아래 회색 상자 안의 글만 그대로 복사해 Cursor 채팅창에 붙여 넣습니다. (claude.ai 창이 아니라 **Cursor 창**입니다.)

---

## 0단계. 폴더 교체 (손으로, 1분)
1. 받은 ZIP을 더블클릭해 압축을 풉니다 → `winsafe-demo` 폴더.
2. 맥북의 기존 `winsafe-demo` 폴더 안 파일을 모두 지우고, 새 폴더의 파일을 그대로 넣습니다.
   (`.git` 숨김 폴더는 지우지 마세요. 안 보이면 그대로 두면 됩니다.)
3. Cursor → File → Open Folder → `winsafe-demo`.
4. 확인: Finder에서 `index.html`을 더블클릭 → 브라우저에 WIN SAFE 로그인 화면이 나오면 성공.

## 1단계. Cursor가 프로젝트를 이해했는지 확인
```
@AGENTS.md @WINSAFE_총정리.md
이 프로젝트의 목적 6가지와 규칙을 읽고, index.html에 어떤 화면이 있는지 역할별(근로자·중간관리자·최고관리자)로 10줄 이내로 요약해 줘. 코드는 고치지 마.
```

## 2단계. 동작 점검 (Cursor가 로컬 서버를 띄움)
```
터미널에서 이 폴더를 `python3 -m http.server 8000`으로 띄우고, 내가 브라우저에서 http://localhost:8000 을 열어 확인할 수 있게 해 줘. 코드는 고치지 마.
```
브라우저에서 README.md의 '시연 체크리스트'를 직접 눌러 봅니다. 문제가 있으면 3단계의 오류 수정 프롬프트를 씁니다.

## 3단계. (선택) 다듬기 — 필요한 것만
문구·색 같은 작은 수정은 채팅 대신 **해당 줄을 선택하고 Cmd+K**가 가장 쌉니다.

현장 이름 바꾸기
```
@index.html seed() 안의 현장 이름 '송도 물류센터 신축 (예시)'를 '○○ 현장 (예시)'로 바꿔 줘. 다른 곳은 고치지 마.
```
회사 정보 반영
```
@index.html COMPANIES 배열을 ['㈜윈하이텍','협력업체 A(예시)','협력업체 B(예시)']로 바꿔 줘. 바뀐 줄만 보여 줘.
```
오류가 났을 때 (브라우저에서 F12 → Console 빨간 줄 마지막 5줄을 붙여 넣기)
```
@index.html 아래 오류가 납니다. 원인과 고친 부분만 보여 줘. 다른 기능은 건드리지 마.
(오류 붙여 넣기)
```

## 4단계. 저장(커밋)
```
지금 변경을 git에 커밋해 줘. 메시지: "WIN SAFE 시연판 v7 완성본". refs 폴더와 hwp·xlsx 파일은 올리지 마.
```

## 5단계. GitHub에 올리기 — 둘 중 쉬운 방법 하나
**방법 A (가장 쉬움, 웹 업로드)**
1. https://github.com/jcgrace777/winsafe-demo 열기 → `uploading an existing file`(또는 Add file → Upload files).
2. Finder에서 `index.html`, `data` 폴더, `README.md`, `AGENTS.md`, `PROMPTS.md`, `WINSAFE_총정리.md`, `.gitignore`를 끌어다 놓기. (`refs`, hwp, xlsx는 올리지 않기)
3. 아래 Commit changes 클릭.

**방법 B (Cursor에서)**
```
이 폴더를 GitHub 저장소 https://github.com/jcgrace777/winsafe-demo.git 에 main 브랜치로 올려 줘. 원격 이름은 github으로 추가하고, 로그인 창이 뜨면 기다려 줘. refs 폴더와 hwp·xlsx는 제외.
```

## 6단계. 제출 링크 만들기 (GitHub Pages)
1. 저장소 → Settings → Pages.
2. Source: Deploy from a branch / Branch: `main`, 폴더 `/ (root)` → Save.
3. 1~2분 뒤 링크: **https://jcgrace777.github.io/winsafe-demo/**
4. 휴대폰으로 열어 로그인 화면이 나오면 완료. 이 링크를 제출합니다.

---

### 사용량 아끼는 규칙
- 단계마다 새 채팅. 필요한 파일만 `@`로 첨부.
- "전체 보고 다시 만들어 줘" 금지 — 이미 완성본입니다. 고칠 곳만 구체적으로.
- 두 번 시켜도 안 되면 claude.ai 대화로 가져와 오류와 화면을 붙여 주세요.
