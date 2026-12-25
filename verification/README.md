# 버전별 검증 자료

이 페이지는 검사를 종류별로 구분합니다. **‘모든 악성코드·백도어가 없다는 인증’으로 해석하지 마세요.** 검사 대상 APK의 버전과 SHA-256이 본인이 받은 파일에 일치해야 합니다.

## 바로 확인

- [파일 해시·서명 확인 순서](../VERIFY.md)
- [휴대폰 권한과 이유](../PERMISSIONS.md)
- [자료 저장·전송 범위](../PRIVACY.md)
- [발견 사항과 수정 기록](source-review.md)
- [공개 자동 검사 실행 기록](https://github.com/masudaayano156/moa-theme-viewer/actions)

## 0.9.6 검사 결과

APK SHA-256은 `9181a343cc4167ddc62ecb380086acec629d414aff4a34e810cd18298701f4f2`입니다. [소스 커밋](https://github.com/masudaayano156/moa-theme-viewer/tree/5bc5ce22ec036d649b560b29f324c66c91e9287a) · [APK와 체크섬](https://github.com/masudaayano156/moa-theme-viewer/releases/tag/v0.9.6)

| 검사 | 결과 |
|---|---|
| 기능 회귀 검사 | Android 단위 테스트 770개, 웹 회귀 테스트 330개 통과. 댓글 사람 확인(Closed Shadow DOM 및 연타 방지), 댓글 오류 표시, 이용자 메모, 검색·이미지 저장, 분할 화면과 다크 모드를 오프라인 모의 화면에서 검증했습니다. [기능 검사](reports/v0.9.6-review.json) |
| APK | 1,227,142바이트. 패키지·버전·배포 서명을 확인했습니다. [서명과 권한](reports/v0.9.6-apk.json) |
| 독립 재빌드 | 공개 소스를 독립적으로 다시 빌드한 결과 APK 내부 99개 항목이 모두 바이트 단위로 일치했습니다. 서명 블록을 뺀 ZIP 컨테이너의 전체 바이트에는 차이가 있습니다. [항목별 대조](reports/v0.9.6-rebuild.json) |
| VirusTotal | 2026-12-25 22:00:57 KST 기준 악성 탐지 0개, 미탐지 67개, 형식 미지원 6개, 시간 초과 0개, 엔진 오류 1개. [원본](https://www.virustotal.com/gui/file/9181a343cc4167ddc62ecb380086acec629d414aff4a34e810cd18298701f4f2) · [검사 기록](reports/v0.9.6-virustotal.json) |
| 런타임 의존성 | 16개 조회, 알려진 취약점 일치 0건. [OSV 기록](reports/v0.9.6-dependencies-osv.json) |
| GitHub 코드 검사 | 열린 CodeQL 경고 16건. [경고별 검토와 한계](codeql-review.md) · [검사 기록](reports/v0.9.6-codeql.json) |
| 개인정보·비밀정보 | [검사 범위와 결과](reports/v0.9.6-secret-exclusion.json) |

GitHub에서도 배포 APK를 다시 내려받아 검증했습니다. [실행 기록](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/51789459279)

[AI 검토용 텍스트 다운로드](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.6/moa-0.9.6-ai-security-review.txt) · [검토 파일 해시](reports/v0.9.6-ai-review.json)

## 0.9.5 검사 결과

APK SHA-256은 `438cae61eb89a91e2c35fb29c20024d1eb8109f28d1e90777b49be58ea9fa991`입니다. [소스 커밋](https://github.com/masudaayano156/moa-theme-viewer/tree/d158f95794c21b1ab5511320ed9de3be3ad7de6b) · [APK와 체크섬](https://github.com/masudaayano156/moa-theme-viewer/releases/tag/v0.9.5)

| 검사 | 결과 |
|---|---|
| 기능 회귀 검사 | Android 단위 테스트 755개, 웹 회귀 테스트 320개, Android 에뮬레이터 테스트 9개 통과. 말머리 숨김·해제, 갤러리 전환, 글 하단 광고, 댓글·삭제 확인을 오프라인 모의 화면에서 검증했습니다. [기능 검사](reports/v0.9.5-review.json) |
| APK | 1,218,950바이트. 패키지·버전·배포 서명을 확인했습니다. [서명과 권한](reports/v0.9.5-apk.json) |
| 독립 재빌드 | 공개 소스를 독립적으로 다시 빌드한 결과 APK 내부 99개 항목이 모두 바이트 단위로 일치했습니다. 서명 블록을 뺀 ZIP 컨테이너의 전체 바이트에는 차이가 있습니다. [항목별 대조](reports/v0.9.5-rebuild.json) |
| VirusTotal | 2026-12-03 21:38:45 KST 기준 악성 탐지 0개, 미탐지 66개, 형식 미지원 7개, 시간 초과 0개. [원본](https://www.virustotal.com/gui/file/438cae61eb89a91e2c35fb29c20024d1eb8109f28d1e90777b49be58ea9fa991) · [검사 기록](reports/v0.9.5-virustotal.json) |
| 런타임 의존성 | 16개 조회, 알려진 취약점 일치 0건. [OSV 기록](reports/v0.9.5-dependencies-osv.json) |
| GitHub 코드 검사 | 열린 CodeQL 경고 15건. [경고별 검토와 한계](codeql-review.md) · [검사 기록](reports/v0.9.5-codeql.json) |
| 개인정보·비밀정보 | [검사 범위와 결과](reports/v0.9.5-secret-exclusion.json) |

GitHub에서도 배포 APK를 다시 내려받아 검증했습니다. [실행 기록](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/47108335571)

[AI 검토용 텍스트 다운로드](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.5/moa-0.9.5-ai-security-review.txt) · [검토 파일 해시](reports/v0.9.5-ai-review.json)

## 0.9.4 검사 결과

APK SHA-256은 `b20522b7832fe5016100f8e36e81d2cec1df6d0e4d4866e1d343f34d096a1e81`입니다. [소스 커밋](https://github.com/masudaayano156/moa-theme-viewer/tree/ff3e1a6d73346209bd8a95016d819d714399eeb4) · [APK와 체크섬](https://github.com/masudaayano156/moa-theme-viewer/releases/tag/v0.9.4)

| 검사 | 결과 |
|---|---|
| 기능 회귀 검사 | Android 단위 테스트 691개, 웹 회귀 테스트 297개, Android 에뮬레이터 테스트 7개 통과. 댓글의 등록 응답과 삭제 확인창의 터치를 오프라인 모의 게시글로 검증했습니다. [기능 검사](reports/v0.9.4-review.json) |
| APK | 1,210,758바이트. 패키지·버전·배포 서명을 확인했습니다. [서명과 권한](reports/v0.9.4-apk.json) |
| 독립 재빌드 | 공개 소스를 독립적으로 다시 빌드해 APK 내부 99개 항목의 내용을 대조했습니다. [항목별 대조](reports/v0.9.4-rebuild.json) |
| VirusTotal | 2026-12-01 10:58:33 KST 기준 악성 탐지 0개, 미탐지 66개, 형식 미지원 6개, 시간 초과 0개. [원본](https://www.virustotal.com/gui/file/b20522b7832fe5016100f8e36e81d2cec1df6d0e4d4866e1d343f34d096a1e81) · [검사 기록](reports/v0.9.4-virustotal.json) |
| 런타임 의존성 | 16개 조회, 알려진 취약점 일치 0건. [OSV 기록](reports/v0.9.4-dependencies-osv.json) |
| GitHub 코드 검사 | 열린 CodeQL 경고 10건. [경고와 검토 범위](reports/v0.9.4-codeql.json) |
| 개인정보·비밀정보 | [검사 범위와 결과](reports/v0.9.4-secret-exclusion.json) |

GitHub에서도 배포 APK를 다시 내려받아 검증했습니다. [실행 기록](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/46557989584)

[AI 검토용 텍스트 다운로드](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.4/moa-0.9.4-ai-security-review.txt) · [검토 파일 해시](reports/v0.9.4-ai-review.json)

## 0.9.3 검사 결과

Android 8.0 이상 · 버전 코드 24. 배포용 소스는 `eff08dbe05437096a62a0b91655482b56c23c9ac`입니다. [소스 커밋](https://github.com/masudaayano156/moa-theme-viewer/tree/eff08dbe05437096a62a0b91655482b56c23c9ac) · [릴리스·다운로드](https://github.com/masudaayano156/moa-theme-viewer/releases/tag/v0.9.3) · [사용자 변경 이력](../CHANGELOG.md)

| 검사 대상 | 확인한 결과 |
|---|---|
| 12월 1일 개발본 기능 검사 | Android JVM 691개, 웹 295개, Android 15 에뮬레이터 계측 6개 통과. Android lint 오류 0건, 라이브러리 새 버전 안내 5건 |
| 서명 APK | 1,210,684바이트. 배포용 인증서로 v2·v3 서명 확인. APK SHA-256은 `e855046de77f6aa753b5931a0e0a4557bd203edb7ceb6762b99b44bdb5f5e58d`입니다. |
| 실제 APK 권한 | 인터넷과 Android 8~9용 저장소 쓰기·암묵적 읽기. 명시적 선언 2개, APK 검사에서 3개 |
| 공개 소스 릴리스 빌드 | Android lint 오류·경고 0건. APK에 기록된 소스 커밋과 배포용 소스가 일치 |
| 독립 재빌드 | DEX·Manifest·리소스·웹 자산을 포함한 ZIP 항목 98개 모두 내용 일치. 서명 블록을 제거한 뒤에도 ZIP 포장 바이트에는 차이가 있음 |
| 공개 소스와 개발본 대조 | 앱 파일 71개의 경로가 일치. 줄바꿈 정규화 후 69개는 내용도 같고, Java 파일 2개에서는 개발 전용 오프라인 모드와 테스트 연결 코드를 제외 |
| VirusTotal | 2026-12-01 10:02:35 KST 기준으로 악성 탐지 0개, 미탐지 66개, 파일 형식 미지원 6개, 시간 초과 0개입니다. 미지원 엔진 6개는 이 APK를 판정하지 못했습니다. [VirusTotal 원본](https://www.virustotal.com/gui/file/e855046de77f6aa753b5931a0e0a4557bd203edb7ceb6762b99b44bdb5f5e58d) · [검사 시점 기록](reports/v0.9.3-virustotal.json) |
| 의존성·OSV | 2026-12-01 09:52:59 KST에 Maven 패키지 16개를 조회해 알려진 취약점과 일치한 항목 0개. [의존성 목록](reports/v0.9.3-dependencies.cdx.json) · [OSV 조회 기록](reports/v0.9.3-dependencies-osv.json) |
| GitHub 소스 검사 | 워크플로 성공. 소스 검사 시점에 열려 있던 CodeQL 경고 10건. [GitHub 소스 검사](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/46548394135) · [경고별 검토 범위](codeql-review.md) |
| 공개 APK 재검증 | 두 GitHub 작업 성공. 다운로드한 APK의 해시·서명과 재빌드 ZIP 항목 98개 전부를 대조하고 GitHub CLI로 검증 증명을 확인. [GitHub APK 재검증](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/46550737498) · [실행·증명 기록](reports/v0.9.3-ci.json) |
| 비밀정보 제외 검사 | 공개 소스와 Git 이력, APK 내부 항목 98개에서 대조한 프로젝트 비밀값·테스트 표식 일치 0건. [대조 범위와 한계](reports/v0.9.3-secret-exclusion.json) |

[버전·체크섬](releases/v0.9.3.json) · [APK와 권한](reports/v0.9.3-apk.json) · [재빌드 대조](reports/v0.9.3-rebuild.json) · [기능 검사 기록](reports/v0.9.3-review.json)

사람 확인과 등록·첨부 흐름은 오프라인 모의 화면에서 검사했습니다. 실제 계정의 인증·게시·업로드나 실기기 알림 수신은 이 기능 검사의 범위 밖입니다. [소스 검토 범위](source-review.md)

[0.9.3 AI 보안 검토용 텍스트](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.3/moa-0.9.3-ai-security-review.txt)는 소스와 검사 근거를 고정한 UTF-8 파일입니다. APK에서 읽은 Manifest·실제 권한, VirusTotal·재빌드·CodeQL 경고의 근거를 포함합니다. 제3자 라이브러리의 전체 소스와 DEX 전체 역컴파일은 자료 범위 밖입니다.

0.9.3 AI 검토 자료는 1,060,120바이트의 UTF-8 텍스트이며 109개 구역으로 구성됩니다. SHA-256은 `cf0f1fe62feca02fb7ac37c31c8246fd423daeba81491eae892ab833adfed953`입니다. [자료의 소스·APK·해시 대조 기록](reports/v0.9.3-ai-review.json)

## 이전 0.9.2 검사 결과

로그인·분할 화면·페이지 이동·초안·알림함·화면 갱신·이미지 저장에서 재현한 문제 묶음 17개를 수정했습니다. Android lint 경고 41개를 코드·리소스 수정 37개와 확인한 오탐의 좁은 예외 4개로 정리했습니다. Firebase·백그라운드 푸시·새 알림 권한은 추가하지 않았습니다.

| 검사 | 실제 결과와 범위 |
|---|---|
| 로컬 Android 회귀 검사 | JVM 597개 통과, 실패·오류·스킵 0. 디버그 빌드 성공 |
| 로컬 웹 회귀 검사 | 266개 통과, 실패 0. 두 번째 점검의 최종 실행이며 이후 lint 정리에서는 웹 자산 변경·웹 검사 재실행 없음 |
| Android lint | 로컬 오류 0·경고 0. 전역 비활성화나 새 baseline 없음. 모든 런타임 결함의 부재를 뜻하지 않음 |
| 최종 APK·서명 | 1,198,171 bytes. 기존 전용 인증서 서명 유효·디버깅 꺼짐. 소스와 내장 VCS revision 일치 |
| 실제 권한 | 인터넷, Android 8~9 이미지 저장 쓰기·암묵적 읽기 3개. 소스의 명시적 선언은 2개이며 기존 범위 유지 |
| 공개 소스 재빌드 | 내장 VCS·DEX·Manifest·자산·리소스를 포함해 **95/95 항목 내용 동일** |
| 파일 전체 재현 | 서명 블록을 제거해도 ZIP 포장 바이트 차이가 남아 **비트 단위 완전 일치 아님** |
| 의존성·OSV | 공개 Maven 16개. 2026-10-25 21:07:36 KST OSV 조회에서 알려진 취약점 일치 없음. ExifInterface 1.4.2 포함 |
| VirusTotal | **탐지 0, 62개 엔진 미탐지, 8개 형식 미지원, 5개 시간 초과**. 2026-10-25 21:11:08 KST 기준. 시간 초과는 일반 4개·확인 시간 초과 1개이며 미탐지 판정에 포함하지 않음 |
| GitHub 소스 검사 | [소스·lint·CodeQL·OSV 실행 성공](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/40191390758). CodeQL 경고 10개는 [별도 검토](codeql-review.md)하며 성공이 무경고·무악성 인증을 뜻하지 않음 |
| 공개 APK 재검증 | [공개 다운로드·서명·95/95 재빌드·검증 증명과 GitHub CLI 확인 성공](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/40192605954). 원본 APK 빌드 provenance 증명과 구분 |
| AI 검토용 텍스트 | [UTF-8 파일 하나](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.2/moa-0.9.2-ai-security-review.txt): 앱 소스 68개·평문 Manifest·실제 권한·검사 결과·CodeQL 10건 검토 근거. 제3자 전체 소스와 DEX 전체 역컴파일은 제외 |

- [0.9.2 APK 다운로드](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.2/moa-0.9.2.apk) · [릴리스와 SHA-256](https://github.com/masudaayano156/moa-theme-viewer/releases/tag/v0.9.2)
- [버전·해시·권한](releases/v0.9.2.json) · [APK 검사](reports/v0.9.2-apk.json) · [재빌드 비교](reports/v0.9.2-rebuild.json)
- [검토·개발 검사 범위](reports/v0.9.2-review.json) · [의존성](reports/v0.9.2-dependencies.cdx.json) · [OSV 결과](reports/v0.9.2-dependencies-osv.json)
- [VirusTotal 원본](https://www.virustotal.com/gui/file/c94caefea5c9f807008b648704121ea0340d94b8b6a627e310dad711f96c8971) · [검사 시점 기록](reports/v0.9.2-virustotal.json)
- [공개 APK CI·검증 증명](reports/v0.9.2-ci.json) · [현재 CodeQL 경고·검토](reports/v0.9.2-codeql.json) · [비밀정보 제외 검사](reports/v0.9.2-secret-exclusion.json)

APK SHA-256: `c94caefea5c9f807008b648704121ea0340d94b8b6a627e310dad711f96c8971`

AI 검토 자료: **1,025,238 bytes, UTF-8, 106개 섹션**. 자료 SHA-256: `3403c681298f2284840fb7d14b4ae765b738e617c540d35cf9e983266d2be52b`. [생성 후 자료·소스·근거 일치와 비밀정보 제외 검사](reports/v0.9.2-ai-review.json)를 확인할 수 있습니다. 앱 소스 68개와 실제 APK의 평문 Manifest를 포함하며 제3자 라이브러리 전체 소스와 DEX 전체 역컴파일은 포함하지 않습니다. 자료 안의 문서는 생성 전 근거 커밋에 고정되며, 자신의 파일 해시를 포함시키는 순환은 만들지 않습니다.

빌드 소스와 APK 내장 revision은 `bb006ed7f30ed48e50f86606fc679e14112c6f8f`입니다. 이후 문서·검사 자료 커밋과 구분합니다. VirusTotal은 동일 파일의 재검사 2회 중 위 시점의 최종 결과를 기록했으며, 형식 미지원·시간 초과를 미탐지로 합산하지 않습니다.

테스트 코드·실제 게시글·사진·계정 자료·개발 로그는 공개하지 않습니다. 실제 휴대폰의 모든 계정·키보드·원본 사이트 조합이나 localStorage의 교차 프로세스 원자성을 검증한 것은 아닙니다. 알림함은 동일 출처 WebView 저장소를 사용하므로 원본 사이트 JavaScript도 신뢰 경계에 포함됩니다.

## 이전 0.9.1 검사 결과

초안 복원 조건·더블콘 배치·본문 아래 목록 작성자를 수정하고, 계정별 앱 안 알림함을 추가했습니다. Android 알림 권한·Firebase·백그라운드 서버 조회는 다시 추가하지 않았습니다.

| 검사 | 실제 결과와 범위 |
|---|---|
| APK | 기존 전용 인증서 v2/v3 서명 유효·디버깅 꺼짐, 1,162,104 bytes |
| 실제 권한 | 인터넷, Android8~9 이미지 저장 쓰기·암묵적 읽기 3개. 0.9.0과 동일 |
| 공개 소스 재빌드 | 내장 VCS·DEX·Manifest·자산·리소스를 포함해 **110/110 항목 내용 동일** |
| 파일 전체 재현 | 서명 블록을 제거해도 ZIP 포장 바이트 차이가 남아 비트 단위 완전 일치 아님 |
| 개발 회귀 검사 | Android JVM530개·웹255개 통과, 실패0·lint 오류0. 테스트·실제 게시글·로그는 공개하지 않음 |
| 의존성 | 공개 Maven15개, 2026-10-25 OSV 조회에서 알려진 취약점 일치 없음 |
| VirusTotal | **66개 엔진 미탐지, 8개 형식 미지원, 1개 시간 초과**. 2026-10-25 18:45:17 KST 기준. 무악성 인증이 아님 |
| GitHub 소스 검사 | [소스·lint·CodeQL·OSV 실행 성공](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/40182042511). 성공은 경고0이라는 뜻이 아님 |
| 공개 APK 재검증 | [GitHub 재빌드·서명·검증 증명 확인 완료](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/40182806332) · [실제 완료 기록](reports/v0.9.1-ci.json) |

- [0.9.1 APK 다운로드](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.1/moa-0.9.1.apk) · [릴리스와 SHA-256](https://github.com/masudaayano156/moa-theme-viewer/releases/tag/v0.9.1)
- [버전·해시·권한](releases/v0.9.1.json) · [APK 검사](reports/v0.9.1-apk.json) · [재빌드 비교](reports/v0.9.1-rebuild.json)
- [검토·개발 검사 범위](reports/v0.9.1-review.json) · [의존성](reports/v0.9.1-dependencies.cdx.json) · [OSV 결과](reports/v0.9.1-dependencies-osv.json)
- [VirusTotal 원본](https://www.virustotal.com/gui/file/c06b27d0f8f806d681640462f2fe5f8269c1c79bd37091dd3cecacc581988cce) · [검사 시점 기록](reports/v0.9.1-virustotal.json)

실제 휴대폰의 모든 계정·키보드·원본 사이트 개편 조합을 검증한 것은 아닙니다. 알림함은 동일 출처 WebView 저장소를 사용하므로 원본 사이트 JavaScript도 신뢰 경계에 포함됩니다.

### 0.9.1 AI 검토용 텍스트

[검토 자료 하나 다운로드](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.1/moa-0.9.1-ai-security-review.txt) — UTF-8, 975,013 bytes. 앱 소스84개·평문 Manifest·실제 권한·VirusTotal·의존성·재빌드/CI·관찰된 CodeQL 경고와 검사 한계를 포함합니다. 원본별 커밋·바이트 수·SHA-256을 기록하며 개인정보·비밀키·테스트 자료·로그는 포함하지 않습니다. 제3자 라이브러리 전체 소스와 DEX 전체 역컴파일은 포함하지 않습니다.

자료 SHA-256: `8884e56ed4256eba50b2068aa34d3d5da96268275c7d7a1b52be8f1189c6fbbd`

## 이전 0.9.0 검사 결과

백그라운드 푸시·Firebase SDK·기기 등록·글별 추적과 알림 권한을 제거했습니다. 앱 이름·테마 이름·색상·아이콘은 그대로입니다. 운영자 요청으로 구버전 릴리스 13개와 첨부 파일 26개를 삭제했으며, 아래 과거 보고서는 기록으로만 남깁니다. 구버전 APK 다운로드는 제공하지 않습니다.

| 검사 | 실제 결과와 범위 |
|---|---|
| APK | 전용 인증서 v2/v3 서명 유효·디버깅 꺼짐, 약 1.15MB |
| 실제 권한 | 인터넷, Android 8~9 이미지 저장 쓰기·암묵적 읽기 3개. 알림·재부팅·Wake lock·FCM 수신 권한 없음 |
| 공개 소스 재빌드 | VCS·DEX·Manifest·리소스·자산을 포함해 **109/109 항목 내용 동일** |
| 파일 전체 재현 | 서명 블록만 제거해도 ZIP 포장 차이가 남아 **완전한 비트 단위 일치 아님** |
| 의존성 | 공개 Maven 15개, OSV 조회 완료·알려진 취약점 일치 없음. Firebase·Google Play services 런타임 제거 |
| 개발 검사 | Android JVM 513개·웹 224개 통과, 실패 0·lint 오류 0. 테스트 코드와 개인 자료는 공개하지 않음 |
| 팝업 | 7개 테마·밝음/어두움·강조색, 한 화면의 90초 주기, 비활성화·중복 방지 검사. 실제 휴대폰 계정의 새 알림 수신은 미검증 |
| VirusTotal | **67개 엔진 미탐지, 8개 형식 미지원**, 2026-10-18 14:46:10 KST 기준. 무악성 인증이 아님 |
| GitHub 자동 검사 | [소스·lint·CodeQL·OSV 완료](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/39101041090) · [APK 재빌드·서명·검증 증명 확인 완료](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/39101135395) · [실제 완료 기록](reports/v0.9.0-ci.json) |

- [0.9.0 APK 다운로드](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.0/moa-0.9.0.apk) · [릴리스와 SHA-256](https://github.com/masudaayano156/moa-theme-viewer/releases/tag/v0.9.0)
- [VirusTotal 원본 보고서](https://www.virustotal.com/gui/file/f5bf1f1e0d9d2387b4d3c231add96b5ebcd9111b8d0a1288e19fd1200f3996aa) · [검사 시점 요약](reports/v0.9.0-virustotal.json)
- [버전·해시·권한](releases/v0.9.0.json) · [APK 검사](reports/v0.9.0-apk.json) · [재빌드 비교](reports/v0.9.0-rebuild.json)
- [검토·개발 검사 범위](reports/v0.9.0-review.json) · [의존성 목록](reports/v0.9.0-dependencies.cdx.json) · [OSV 결과](reports/v0.9.0-dependencies-osv.json)

0.9.0 재현에는 Firebase 설정이나 APK 클라이언트 값 추출이 필요하지 않습니다. 키·계정 정보 없이 빌드합니다. 기존 서버의 조회·발송 예약과 DB 연결을 종료했으며, 서버 기록은 명시적 선택에 따라 보존합니다.

### AI에 전달할 검토 자료

[moa-0.9.0-ai-security-review.txt 다운로드](https://github.com/masudaayano156/moa-theme-viewer/releases/download/v0.9.0/moa-0.9.0-ai-security-review.txt) — 약 0.91MB의 UTF-8 텍스트 파일 하나입니다.

파일 앞부분의 검토 요청 예시와 목차를 이용하세요. 정확한 0.9.0 앱 소스83개·빌드 자료·APK에서 직접 읽은 평문 Manifest·실제 권한·VirusTotal·의존성·재빌드·CI 결과를 합쳤습니다. 각 원문의 경로·커밋·바이트 수·SHA-256을 함께 기록합니다. 실제 앱 코드를 바꾸거나 새 APK를 만든 것은 아닙니다.

제3자 라이브러리 전체 소스와 DEX 전체 역컴파일은 포함하지 않으며 그 범위를 명시합니다. 당시 공개 저장소에서 관찰한 CodeQL 경고10개도 포함했습니다. AI가 읽지 못한 부분은 미검증으로 구분해야 하며, 이 자료는 보안 인증서가 아닙니다. 사용자 자료·로그·계정 정보·개인키를 넣지 않았습니다.

자료 파일 SHA-256: `98b383ec4aa973dcdee52cfbf4c2ea4f6bb714c46572ad7836314f6df2e9a2f8`

## 이전 0.8.2 검사 결과

**완료된 실제 실행:** [소스·lint·CodeQL·OSV](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/39096346205) · [APK 재빌드·서명·검증 증명 확인](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/39096883369) · [정리된 CI 기록](reports/v0.8.2-ci.json)

| 검사 | 결과와 한계 |
|---|---|
| APK 해시·서명·권한 | 전용 인증서와 v2/v3 서명 유효, 디버깅 꺼짐. 권한 9개(구형 OS의 암묵적 읽기 1개 포함). 카메라·마이크 없음 |
| 소스 내용 재빌드 | DEX·Manifest·리소스·자산·내장 Git 정보 등 **189/189 항목 바이트 동일** |
| 파일 전체 재현 | **완전 일치 아님.** 서명 블록만 제거해도 ZIP 헤더·정렬 등의 포장 바이트는 다름 |
| VirusTotal | **68개 엔진 미탐지, 7개 형식 미지원**, 2026-10-18 13:19:21 KST 기준. 무악성 인증이 아님 |
| 의존성 | 68개 해석 항목의 라이브러리·버전·해시 공개. 중복을 합친 Maven 66개의 OSV 알려진 취약점 일치 없음 |
| 개발 검증 | Android JVM 755회 통과·실패/오류/스킵 0, lint 오류 0. 별도 검증 도구 합성 입력 45회 통과. 전문 보안 감사가 아님 |
| 공개 자동 검사 | [소스 검사·lint·CodeQL·OSV 실행](https://github.com/masudaayano156/moa-theme-viewer/actions/workflows/security.yml), [APK 검증 실행](https://github.com/masudaayano156/moa-theme-viewer/actions/workflows/verify-release.yml)의 실제 상태 확인 |

- 해당 구버전 릴리스·APK 배포는 종료했습니다. 아래 검사 자료는 당시 기록입니다.
- [VirusTotal 원본 보고서](https://www.virustotal.com/gui/file/862c0b7f81ab9a75d5d96d74e1b0bec771a0ae22aac6c24b29fb7ed29db5e9e9) · [검사 시점 요약](reports/v0.8.2-virustotal.json)
- [버전 정보](releases/v0.8.2.json) · [APK 검사](reports/v0.8.2-apk.json) · [재빌드 상세 비교](reports/v0.8.2-rebuild.json)
- [검토·개발 검증 범위](reports/v0.8.2-review.json) · [실제 비밀값 제외 대조 범위](reports/v0.8.2-secret-exclusion.json)

빌드 소스 커밋은 `c4161725a690310665c9a2505e746ccf39874c43`이며 APK 내장 revision도 같습니다. 이후 문서·검증 워크플로 수정과 구분합니다. 로컬의 깨끗한 소스에서 만든 비서명 APK 두 개는 파일 전체가 같았지만, 배포 서명 과정에서는 ZIP 헤더·정렬도 바뀝니다. 따라서 배포 파일의 완전한 비트 단위 재현 성공으로 표시하지 않습니다.

공개 custom attestation은 배포 파일의 해시·서명·권한과 **모든 ZIP 항목 내용의 소스 대조 결과**를 명시합니다. `isBitExactReproduction: false`, `rawApkBytesExcludingSigningBlock: different`이면 포장 차이가 남아 있다는 뜻입니다. 원본 APK를 Actions가 최초 제작했다는 증명도 아닙니다.

0.8.2에서는 긴 주소 처리의 정규식 성능 문제를 수정했고, [공개 소스 검사 실행](https://github.com/masudaayano156/moa-theme-viewer/actions/runs/39096346205)이 완료됐습니다. CodeQL의 해당 경고는 해소됐으며, 남은 11개 경고는 숨기지 않고 [항목별 검토 근거](codeql-review.md)와 [현재 분석 기록](reports/v0.8.2-codeql.json)에 구분했습니다. 자동 분석 성공은 무경고·무악성 인증이 아닙니다.

## 이전 0.8.1 검사 결과

| 검사 | 결과와 한계 |
|---|---|
| APK 해시·서명·권한 | 전용 인증서와 v2/v3 서명 유효, 디버깅 꺼짐. 권한 9개(구형 OS의 암묵적 읽기 1개 포함). 카메라·마이크 없음 |
| 소스 내용 재빌드 | DEX·Manifest·리소스·자산·내장 Git 정보 등 **189/189 항목 바이트 동일** |
| 파일 전체 재현 | **완전 일치 아님.** 서명 블록만 제거해도 ZIP 헤더·정렬 등의 포장 바이트는 다름 |
| VirusTotal | **68개 엔진 미탐지, 7개 형식 미지원**, 2026-10-18 12:58:56 KST 기준. 무악성 인증이 아님 |
| 의존성 | 68개 해석 항목의 라이브러리·버전·해시 공개. 중복을 합친 Maven 66개의 OSV 알려진 취약점 일치 없음 |
| 개발 검증 | Android JVM 747회 통과·실패/오류/스킵 0, lint 오류 0. 별도 검증 도구 합성 입력 44회 통과. 전문 보안 감사가 아님 |
| 공개 자동 검사 | [소스 검사·lint·CodeQL·OSV 실행](https://github.com/masudaayano156/moa-theme-viewer/actions/workflows/security.yml), [APK 검증 실행](https://github.com/masudaayano156/moa-theme-viewer/actions/workflows/verify-release.yml)의 실제 상태 확인 |

- 해당 구버전 릴리스·APK 배포는 종료했습니다. 아래 검사 자료는 당시 기록입니다.
- [VirusTotal 원본 보고서](https://www.virustotal.com/gui/file/4923612ab3bdf0106816befcf27350731ceb16039aa6ae3675247e2476e4e9ed) · [검사 시점 요약](reports/v0.8.1-virustotal.json)
- [버전 정보](releases/v0.8.1.json) · [APK 검사](reports/v0.8.1-apk.json) · [재빌드 상세 비교](reports/v0.8.1-rebuild.json)
- [검토·개발 검증 범위](reports/v0.8.1-review.json) · [실제 비밀값 제외 대조 범위](reports/v0.8.1-secret-exclusion.json)

빌드 소스 커밋은 `c790884f9ff0ead51ca47981c3646ee3cc75135c`이며 APK 내장 revision도 같습니다. 이후 문서·검증 워크플로 수정과 구분합니다. 로컬의 깨끗한 소스에서 만든 비서명 APK 두 개는 파일 전체가 같았지만, 배포 서명 과정에서는 ZIP 헤더·정렬도 바뀝니다. 따라서 배포 파일의 완전한 비트 단위 재현 성공으로 표시하지 않습니다.

공개 custom attestation은 배포 파일의 해시·서명·권한과 **모든 ZIP 항목 내용의 소스 대조 결과**를 명시합니다. `isBitExactReproduction: false`, `rawApkBytesExcludingSigningBlock: different`이면 포장 차이가 남아 있다는 뜻입니다. 원본 APK를 Actions가 최초 제작했다는 증명도 아닙니다.

## 이전 0.8.0 기준 자료

| 검사 | 결과와 한계 |
|---|---|
| 배포 파일 동일성 | GitHub 다운로드와 로컬 배포 파일의 SHA-256 일치 |
| APK 서명 | 전용 인증서, v2/v3 서명 유효, 디버깅 비활성화 |
| 권한 | 실제 APK의 명시·암묵 권한을 별도 기록. 0.8.0에는 카메라·마이크 선언이 있음 |
| 소스 재빌드 | 189개 ZIP 항목 중 188개 동일. 유일한 차이는 `META-INF/version-control-info.textproto` |
| 내장 소스 정보 | 배포 전 commit 시점 차이로 내장 revision과 발행 source commit이 다름. **완전한 비트 단위 재현 성공이 아님** |
| VirusTotal | 해시 조회 당시 공개 검사 기록을 찾지 못함. 미제출이며 무탐지 판정을 주장하지 않음 |
| 전문 보안 감사 | 미실시. AI 지원 소스 검토·자동 분석·기능 검사를 구분함 |

[0.8.0 기계 판독용 정보](releases/v0.8.0.json), [APK 검사 결과](reports/v0.8.0-apk.json), [재빌드 항목 비교](reports/v0.8.0-rebuild.json)를 제공합니다. 새 버전에는 해당 파일과 실제 실행 기록을 별도로 추가합니다. 알려진 0.8.0 출처 정보 차이를 덮어쓰거나 과거 APK를 바꾸지 않습니다.

## 0.8.1 준비 단계에서 실행한 의존성 검사

[실제 해석된 의존성 68개 항목](reports/v0.8.1-dependencies.cdx.json)과 [OSV 조회 결과](reports/v0.8.1-dependencies-osv.json)를 제공합니다. 중복 좌표를 합친 Maven 패키지 66개를 조회했으며, 해당 조회 시점에 알려진 취약점과 일치하는 항목은 없었습니다. 데이터베이스 범위·시점 제한이 있으며 Android OS·WebView·SDK·원격 서버까지 검사한 결과가 아닙니다. 최종 APK 비교와 CI 실행 결과는 릴리스 단계에서 별도로 추가합니다.

## 누구나 다시 확인하기

Python 3와 Android SDK Build Tools 35.0.0, Java가 준비된 환경에서 실행합니다. 이 도구는 APK를 설치하거나 실행하지 않으며 개인키를 요구하지 않습니다.

```sh
python verification/verify_apk.py --apk moa-0.9.6.apk --manifest verification/releases/v0.9.6.json --sdk "$ANDROID_HOME" --report apk-report.json
```

재현 빌드는 지정 source commit의 깨끗한 checkout에서 실행해야 합니다. 서명 블록 외의 차이를 숨기지 않습니다. 개인 빌드 로그나 추출한 임시 설정을 이슈·PR·검사 사이트에 올리지 마세요.

## 자동 검사와 서명 키

공개 Actions에는 서명 개인키·서버 개인키·관리자 비밀값을 등록하지 않습니다. 앱을 직접 서명하는 과정은 로컬에 남겨 둡니다. 공개 자동 빌드는 비서명 결과와 배포 파일을 비교하고, 출처 증명을 만들 때도 실제로 실행한 빌드·검증의 범위를 명시합니다. 다운로드 파일을 검사만 한 작업을 ‘그 APK를 만든 빌드’라고 표현하지 않습니다.

보안 경고·취약점 업데이트와 비공개 신고는 GitHub의 무료 기능을 사용합니다. 같은 저장소의 해시와 보고서를 공격자가 함께 바꿀 수 있다는 한계가 있으므로, 공개 인증서 지문·출처 증명·다른 사람의 검토 등 여러 근거를 함께 확인하는 편이 좋습니다.
