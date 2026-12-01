# 휴대폰 권한

0.9.4 소스의 Manifest에는 `INTERNET`과 Android 8~9용 `WRITE_EXTERNAL_STORAGE`(최대 API 28)를 명시합니다. 최종 서명 APK에서 이 두 권한과 구형 Android의 암묵적 읽기 권한까지 총 3개를 확인했습니다. [0.9.4 권한 선언](https://github.com/masudaayano156/moa-theme-viewer/blob/ff3e1a6d73346209bd8a95016d819d714399eeb4/app/src/main/AndroidManifest.xml) · [버전별 APK 검사 결과](verification/README.md)

## 사용자가 허용하는 권한

| 권한 | 적용 버전 | 용도 | 거절하면 |
|---|---|---|---|
| `WRITE_EXTERNAL_STORAGE` | Android 8~9, 최대 API 28 | 사용자가 선택한 이미지를 `Pictures/Moa`에 저장 | 갤러리 직접 저장을 사용할 수 없습니다. 읽기·글쓰기는 가능합니다. |
| `READ_EXTERNAL_STORAGE` | Android 8~9, 최대 API 28 | 쓰기 권한에 따르는 구형 Android의 암묵적 호환 권한 | 구형 OS에서는 저장 권한 범위에 읽기까지 포함될 수 있습니다. 앱은 새 파일 저장에 사용하며 기존 사진 전체를 수집하지 않습니다. |

Android 10 이상에서는 전체 사진 접근 권한 없이 앱이 만든 이미지만 MediaStore에 추가합니다. 사진·파일 첨부와 편집은 시스템 선택기에서 사용자가 고른 항목을 읽습니다. 0.9.3은 Android 13 이상에서 여러 장을 받는 이미지 첨부란에 시스템 사진 선택기를 제공합니다.

## 별도 허용 창이 없는 권한

| 권한 | 용도 |
|---|---|
| `INTERNET` | 디시 웹, 이미지·첨부파일, 사용자가 선택한 링크와 직접 통신 |

0.9.0부터 Firebase SDK·푸시 서비스를 제거했습니다. `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK`, Google FCM 수신 권한을 요구하지 않습니다. 앱 안 팝업은 Android 시스템 알림이 아니므로 알림 권한 요청이 없습니다. 별도 상시 실행 서비스나 예약 작업도 없습니다.

카메라·마이크·위치·연락처·SMS·통화 기록·접근성 서비스·전체 파일 접근 권한은 선언하지 않습니다. 카메라·마이크 권한은 0.8.1에서 제거했으며 사진 첨부·편집과 음성 파일 재생은 유지합니다.

0.8.2 이하 APK에는 푸시 관련 권한·구성 요소가 있었습니다. 과거 검사 보고서는 해당 버전의 기록이며 최신 버전의 권한 목록으로 해석하면 안 됩니다.
