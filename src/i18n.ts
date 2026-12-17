// UI strings for every question language, so the app chrome follows the same language as the questions.
import type { QuestionLocale } from './questions';
import { MONTHS, MONTHS_SHORT } from './theme';

export type Strings = {
  tabs: { today: string; diary: string; me: string };
  // Today
  dayN: (n: string) => string;
  dayA11y: (n: string) => string;
  seeQuestion: string;
  answerSaved: string;
  viewAnswer: string;
  // Diary
  bookmarks: string;
  chooseMonthA11y: (month: string) => string;
  show: string;
  all: string;
  bookmarked: string;
  noBookmarks: string;
  noBookmarksHint: string;
  todayTag: string;
  notWritten: string;
  comingUp: string;
  opens: (date: string) => string;
  writtenA11y: string;
  todayA11y: string;
  daysOfA11y: (month: string) => string;
  bookmarkedDaysA11y: string;
  chooseMonth: string;
  done: string;
  closeMonthPicker: string;
  // Question sheet
  close: string;
  todaysQuestion: string;
  removeBookmark: string;
  bookmarkQuestion: string;
  yourAnswer: string;
  answerPlaceholder: string;
  cancel: string;
  save: string;
  savedFor: (year: number) => string;
  edit: string;
  // Me
  me: string;
  you: string;
  editNameA11y: (name: string) => string;
  writingSince: (date: string) => string;
  language: string;
  questionLanguage: string;
  followDevice: string;
  fontLicenses: string;
  yourData: string;
  exportAnswers: string;
  deleteAll: string;
  localNote: string;
  about: string;
  sendFeedback: string;
  rate: string;
  privacy: string;
  terms: string;
  version: string;
  editDisplayName: string;
  displayName: string;
  closeNameEditor: string;
  nameError: string;
  saving: string;
  exportTitle: string;
  nothingToExport: string;
  nothingToExportBody: string;
  deleteTitle: string;
  deleteBody: (count: number) => string;
  del: string;
  deleteFailed: string;
  tryAgain: string;
  cantOpenLink: string;
  // Font licenses
  fontsIntro: string;
  systemFont: string;
  systemFontBody: string;
  monoFont: string;
  monoFontBody: string;
  fontsNotice: string;
  // Reminders
  reminders: string;
  remindersOn: string;
  lunchReminder: string;
  eveningReminder: string;
  reminderNote: string;
  notificationsOff: string;
  notificationsOffBody: string;
  openSettings: string;
  chooseTime: string;
  promptTitle: string;
  promptBody: (lunch: string, evening: string) => string;
  promptYes: string;
  promptNo: string;
  promptLater: string;
};

const en: Strings = {
  tabs: { today: 'Today', diary: 'Diary', me: 'Me' },
  dayN: n => `Day ${n}`,
  dayA11y: n => `Journaling day ${n}`,
  seeQuestion: 'See today’s question',
  answerSaved: 'Today’s answer is saved',
  viewAnswer: 'View my answer',
  bookmarks: 'Bookmarks',
  chooseMonthA11y: m => `${m}, choose month`,
  show: 'Show',
  all: 'All',
  bookmarked: 'Bookmarked',
  noBookmarks: 'No bookmarks yet',
  noBookmarksHint: 'Tap the bookmark on a question to keep it here.',
  todayTag: 'Today',
  notWritten: 'Not written',
  comingUp: 'Coming up',
  opens: d => `Opens ${d}`,
  writtenA11y: ', written',
  todayA11y: ', today',
  daysOfA11y: m => `Days of ${m}`,
  bookmarkedDaysA11y: 'Bookmarked days',
  chooseMonth: 'Choose month',
  done: 'Done',
  closeMonthPicker: 'Close month picker',
  close: 'Close',
  todaysQuestion: 'Today’s question',
  removeBookmark: 'Remove bookmark',
  bookmarkQuestion: 'Bookmark this question',
  yourAnswer: 'Your answer',
  answerPlaceholder: 'Write your answer here',
  cancel: 'Cancel',
  save: 'Save',
  savedFor: y => `Saved for ${y}`,
  edit: 'Edit',
  me: 'Me',
  you: 'You',
  editNameA11y: n => `Edit display name, ${n}`,
  writingSince: d => `Writing since ${d}`,
  language: 'Language',
  questionLanguage: 'Question language',
  followDevice: 'Follow device language',
  fontLicenses: 'Font licenses',
  yourData: 'Your data',
  exportAnswers: 'Export my answers',
  deleteAll: 'Delete all data',
  localNote: 'Your journal is stored only on this device. Deleting the app also deletes it.',
  about: 'About',
  sendFeedback: 'Send feedback',
  rate: 'Rate Beep',
  privacy: 'Privacy policy',
  terms: 'Terms of use',
  version: 'Version',
  editDisplayName: 'Edit display name',
  displayName: 'Display name',
  closeNameEditor: 'Close name editor',
  nameError: 'Couldn’t save your name. Try again.',
  saving: 'Saving…',
  exportTitle: 'My Beep answers',
  nothingToExport: 'Nothing to export yet',
  nothingToExportBody: 'Your answers will appear here once you write some.',
  deleteTitle: 'Delete all data?',
  deleteBody: n => `This permanently removes ${n === 1 ? '1 answer' : `${n} answers`}, your bookmarks and settings from this device. It can’t be undone.`,
  del: 'Delete',
  deleteFailed: 'Couldn’t delete data',
  tryAgain: 'Please try again.',
  cantOpenLink: 'Couldn’t open link',
  fontsIntro: 'Beep doesn’t bundle any font files. All text is shown in fonts built into your device.',
  systemFont: 'System font',
  systemFontBody: 'San Francisco on iOS and Roboto on Android, provided by Apple and Google as part of the operating system.',
  monoFont: 'Monospace font (watch display)',
  monoFontBody: 'Menlo on iOS and the system monospace font on Android, provided by the operating system.',
  fontsNotice: 'These fonts are used under the license of your device’s operating system.',
  reminders: 'Reminders',
  remindersOn: 'Daily reminders',
  lunchReminder: 'Lunch',
  eveningReminder: 'Evening',
  reminderNote: 'No reminders on days you’ve already answered.',
  notificationsOff: 'Notifications are off',
  notificationsOffBody: 'Allow notifications for Beep in Settings to get reminders.',
  openSettings: 'Open Settings',
  chooseTime: 'Choose time',
  promptTitle: 'Want a nudge tomorrow too?',
  promptBody: (l, e) => `We’ll tap your wrist at ${l} and ${e} with the day’s question. On days you’ve already answered, we’ll stay quiet.`,
  promptYes: 'Yes, remind me',
  promptNo: 'Not now',
  promptLater: 'You can change this anytime in Me › Reminders.',
};

const ko: Strings = {
  tabs: { today: '오늘', diary: '일기', me: '나' },
  dayN: n => `${n}일째`,
  dayA11y: n => `일기 쓴 지 ${n}일째`,
  seeQuestion: '오늘의 질문 보기',
  answerSaved: '오늘의 답변이 저장됐어요',
  viewAnswer: '내 답변 보기',
  bookmarks: '북마크',
  chooseMonthA11y: m => `${m}, 월 선택`,
  show: '보기',
  all: '전체',
  bookmarked: '북마크',
  noBookmarks: '아직 북마크가 없어요',
  noBookmarksHint: '질문의 북마크를 누르면 여기에 모여요.',
  todayTag: '오늘',
  notWritten: '작성하지 않음',
  comingUp: '곧 열려요',
  opens: d => `${d}에 열려요`,
  writtenA11y: ', 작성함',
  todayA11y: ', 오늘',
  daysOfA11y: m => `${m}의 날짜`,
  bookmarkedDaysA11y: '북마크한 날짜',
  chooseMonth: '월 선택',
  done: '완료',
  closeMonthPicker: '월 선택 닫기',
  close: '닫기',
  todaysQuestion: '오늘의 질문',
  removeBookmark: '북마크 해제',
  bookmarkQuestion: '이 질문 북마크',
  yourAnswer: '내 답변',
  answerPlaceholder: '여기에 답을 적어 보세요',
  cancel: '취소',
  save: '저장',
  savedFor: y => `${y}년의 답변으로 저장됨`,
  edit: '수정',
  me: '나',
  you: '나',
  editNameA11y: n => `표시 이름 수정, ${n}`,
  writingSince: d => `${d}부터 기록 중`,
  language: '언어',
  questionLanguage: '질문 언어',
  followDevice: '기기 언어 따르기',
  fontLicenses: '폰트 라이선스',
  yourData: '내 데이터',
  exportAnswers: '답변 내보내기',
  deleteAll: '모든 데이터 삭제',
  localNote: '일기는 이 기기에만 저장돼요. 앱을 삭제하면 기록도 함께 삭제돼요.',
  about: '정보',
  sendFeedback: '피드백 보내기',
  rate: 'Beep 평가하기',
  privacy: '개인정보처리방침',
  terms: '이용약관',
  version: '버전',
  editDisplayName: '표시 이름 수정',
  displayName: '표시 이름',
  closeNameEditor: '이름 편집 닫기',
  nameError: '이름을 저장하지 못했어요. 다시 시도해 주세요.',
  saving: '저장 중…',
  exportTitle: '내 Beep 답변',
  nothingToExport: '내보낼 답변이 없어요',
  nothingToExportBody: '답변을 쓰면 여기서 내보낼 수 있어요.',
  deleteTitle: '모든 데이터를 삭제할까요?',
  deleteBody: n => `답변 ${n}개와 북마크, 설정이 이 기기에서 영구히 삭제돼요. 되돌릴 수 없어요.`,
  del: '삭제',
  deleteFailed: '데이터를 삭제하지 못했어요',
  tryAgain: '다시 시도해 주세요.',
  cantOpenLink: '링크를 열 수 없어요',
  fontsIntro: 'Beep은 별도의 폰트 파일을 포함하지 않아요. 모든 글자는 기기에 기본으로 들어 있는 폰트로 표시돼요.',
  systemFont: '시스템 폰트',
  systemFontBody: 'iOS는 San Francisco, Android는 Roboto를 사용해요. 각각 Apple과 Google이 운영체제의 일부로 제공해요.',
  monoFont: '고정폭 폰트 (시계 화면)',
  monoFontBody: 'iOS는 Menlo, Android는 시스템 고정폭 폰트를 사용해요. 운영체제에서 제공해요.',
  fontsNotice: '이 폰트들은 기기 운영체제의 라이선스에 따라 사용돼요.',
  reminders: '알림',
  remindersOn: '매일 알림 받기',
  lunchReminder: '점심',
  eveningReminder: '저녁',
  reminderNote: '이미 답한 날에는 알림을 보내지 않아요.',
  notificationsOff: '알림이 꺼져 있어요',
  notificationsOffBody: '알림을 받으려면 설정 앱에서 Beep 알림을 허용해 주세요.',
  openSettings: '설정 열기',
  chooseTime: '시간 선택',
  promptTitle: '내일도 알려드릴까요?',
  promptBody: (l, e) => `${l}, ${e}에 그날의 질문을 들고 손목을 톡톡 두드릴게요. 이미 답한 날엔 조용히 있을게요.`,
  promptYes: '좋아요, 알려주세요',
  promptNo: '괜찮아요',
  promptLater: '언제든 나 › 알림에서 바꿀 수 있어요.',
};

const ja: Strings = {
  tabs: { today: '今日', diary: '日記', me: 'マイページ' },
  dayN: n => `${n}日目`,
  dayA11y: n => `日記 ${n}日目`,
  seeQuestion: '今日の質問を見る',
  answerSaved: '今日の回答を保存しました',
  viewAnswer: '自分の回答を見る',
  bookmarks: 'ブックマーク',
  chooseMonthA11y: m => `${m}、月を選択`,
  show: '表示',
  all: 'すべて',
  bookmarked: 'ブックマーク',
  noBookmarks: 'まだブックマークはありません',
  noBookmarksHint: '質問のブックマークをタップすると、ここに集まります。',
  todayTag: '今日',
  notWritten: '未記入',
  comingUp: 'まもなく',
  opens: d => `${d}に公開`,
  writtenA11y: '、記入済み',
  todayA11y: '、今日',
  daysOfA11y: m => `${m}の日付`,
  bookmarkedDaysA11y: 'ブックマークした日',
  chooseMonth: '月を選択',
  done: '完了',
  closeMonthPicker: '月の選択を閉じる',
  close: '閉じる',
  todaysQuestion: '今日の質問',
  removeBookmark: 'ブックマークを解除',
  bookmarkQuestion: 'この質問をブックマーク',
  yourAnswer: 'あなたの回答',
  answerPlaceholder: 'ここに回答を書いてください',
  cancel: 'キャンセル',
  save: '保存',
  savedFor: y => `${y}年の回答として保存済み`,
  edit: '編集',
  me: 'マイページ',
  you: 'あなた',
  editNameA11y: n => `表示名を編集、${n}`,
  writingSince: d => `${d}から記録中`,
  language: '言語',
  questionLanguage: '質問の言語',
  followDevice: '端末の言語に合わせる',
  fontLicenses: 'フォントライセンス',
  yourData: 'データ',
  exportAnswers: '回答を書き出す',
  deleteAll: 'すべてのデータを削除',
  localNote: '日記はこの端末にのみ保存されます。アプリを削除すると記録も削除されます。',
  about: '情報',
  sendFeedback: 'フィードバックを送る',
  rate: 'Beepを評価する',
  privacy: 'プライバシーポリシー',
  terms: '利用規約',
  version: 'バージョン',
  editDisplayName: '表示名を編集',
  displayName: '表示名',
  closeNameEditor: '名前の編集を閉じる',
  nameError: '名前を保存できませんでした。もう一度お試しください。',
  saving: '保存中…',
  exportTitle: 'Beepの回答',
  nothingToExport: '書き出す回答がありません',
  nothingToExportBody: '回答を書くと、ここから書き出せます。',
  deleteTitle: 'すべてのデータを削除しますか？',
  deleteBody: n => `${n}件の回答、ブックマーク、設定がこの端末から完全に削除されます。元に戻すことはできません。`,
  del: '削除',
  deleteFailed: 'データを削除できませんでした',
  tryAgain: 'もう一度お試しください。',
  cantOpenLink: 'リンクを開けませんでした',
  fontsIntro: 'Beepはフォントファイルを同梱していません。すべての文字は端末に内蔵されたフォントで表示されます。',
  systemFont: 'システムフォント',
  systemFontBody: 'iOSではSan Francisco、AndroidではRobotoを使用します。それぞれAppleとGoogleがOSの一部として提供しています。',
  monoFont: '等幅フォント（時計表示）',
  monoFontBody: 'iOSではMenlo、Androidではシステムの等幅フォントを使用します。OSに含まれています。',
  fontsNotice: 'これらのフォントは端末のOSのライセンスに基づいて使用されています。',
  reminders: '通知',
  remindersOn: '毎日の通知',
  lunchReminder: 'お昼',
  eveningReminder: '夜',
  reminderNote: 'すでに回答した日は通知しません。',
  notificationsOff: '通知がオフになっています',
  notificationsOffBody: '通知を受け取るには、設定アプリでBeepの通知を許可してください。',
  openSettings: '設定を開く',
  chooseTime: '時間を選択',
  promptTitle: '明日もお知らせしましょうか？',
  promptBody: (l, e) => `${l}と${e}に、その日の質問を持って手首をトントンします。回答済みの日は静かにしています。`,
  promptYes: 'はい、お願いします',
  promptNo: '今はいいです',
  promptLater: 'マイページ › 通知でいつでも変更できます。',
};

const zhCN: Strings = {
  tabs: { today: '今天', diary: '日记', me: '我的' },
  dayN: n => `第 ${n} 天`,
  dayA11y: n => `写日记第 ${n} 天`,
  seeQuestion: '查看今天的问题',
  answerSaved: '今天的回答已保存',
  viewAnswer: '查看我的回答',
  bookmarks: '书签',
  chooseMonthA11y: m => `${m}，选择月份`,
  show: '显示',
  all: '全部',
  bookmarked: '书签',
  noBookmarks: '还没有书签',
  noBookmarksHint: '点按问题上的书签，就能收藏在这里。',
  todayTag: '今天',
  notWritten: '未填写',
  comingUp: '即将开放',
  opens: d => `${d}开放`,
  writtenA11y: '，已填写',
  todayA11y: '，今天',
  daysOfA11y: m => `${m}的日期`,
  bookmarkedDaysA11y: '已加书签的日期',
  chooseMonth: '选择月份',
  done: '完成',
  closeMonthPicker: '关闭月份选择',
  close: '关闭',
  todaysQuestion: '今天的问题',
  removeBookmark: '移除书签',
  bookmarkQuestion: '为这个问题加书签',
  yourAnswer: '你的回答',
  answerPlaceholder: '在这里写下你的回答',
  cancel: '取消',
  save: '保存',
  savedFor: y => `已保存为 ${y} 年的回答`,
  edit: '编辑',
  me: '我的',
  you: '我',
  editNameA11y: n => `编辑显示名称，${n}`,
  writingSince: d => `自${d}开始记录`,
  language: '语言',
  questionLanguage: '问题语言',
  followDevice: '跟随设备语言',
  fontLicenses: '字体许可',
  yourData: '我的数据',
  exportAnswers: '导出我的回答',
  deleteAll: '删除所有数据',
  localNote: '日记只保存在这台设备上。删除应用也会一并删除记录。',
  about: '关于',
  sendFeedback: '发送反馈',
  rate: '给 Beep 评分',
  privacy: '隐私政策',
  terms: '使用条款',
  version: '版本',
  editDisplayName: '编辑显示名称',
  displayName: '显示名称',
  closeNameEditor: '关闭名称编辑',
  nameError: '无法保存名称，请重试。',
  saving: '正在保存…',
  exportTitle: '我的 Beep 回答',
  nothingToExport: '还没有可导出的回答',
  nothingToExportBody: '写下回答后即可在这里导出。',
  deleteTitle: '删除所有数据？',
  deleteBody: n => `将从这台设备上永久删除 ${n} 条回答、书签和设置。此操作无法撤销。`,
  del: '删除',
  deleteFailed: '无法删除数据',
  tryAgain: '请重试。',
  cantOpenLink: '无法打开链接',
  fontsIntro: 'Beep 未内置任何字体文件。所有文字均使用设备自带的字体显示。',
  systemFont: '系统字体',
  systemFontBody: 'iOS 使用 San Francisco，Android 使用 Roboto，分别由 Apple 和 Google 作为操作系统的一部分提供。',
  monoFont: '等宽字体（手表显示）',
  monoFontBody: 'iOS 使用 Menlo，Android 使用系统等宽字体，均由操作系统提供。',
  fontsNotice: '这些字体依据设备操作系统的许可使用。',
  reminders: '提醒',
  remindersOn: '每日提醒',
  lunchReminder: '午间',
  eveningReminder: '晚上',
  reminderNote: '已经回答过的日子不会提醒你。',
  notificationsOff: '通知已关闭',
  notificationsOffBody: '请在“设置”中允许 Beep 发送通知，才能收到提醒。',
  openSettings: '打开设置',
  chooseTime: '选择时间',
  promptTitle: '明天也提醒你吗？',
  promptBody: (l, e) => `我们会在 ${l} 和 ${e} 带着当天的问题轻敲你的手腕。已经回答过的日子，我们会保持安静。`,
  promptYes: '好的，提醒我',
  promptNo: '暂时不用',
  promptLater: '随时可以在 我的 › 提醒 中更改。',
};

const zhTW: Strings = {
  tabs: { today: '今天', diary: '日記', me: '我的' },
  dayN: n => `第 ${n} 天`,
  dayA11y: n => `寫日記第 ${n} 天`,
  seeQuestion: '查看今天的問題',
  answerSaved: '今天的回答已儲存',
  viewAnswer: '查看我的回答',
  bookmarks: '書籤',
  chooseMonthA11y: m => `${m}，選擇月份`,
  show: '顯示',
  all: '全部',
  bookmarked: '書籤',
  noBookmarks: '還沒有書籤',
  noBookmarksHint: '點一下問題上的書籤，就能收藏在這裡。',
  todayTag: '今天',
  notWritten: '未填寫',
  comingUp: '即將開放',
  opens: d => `${d}開放`,
  writtenA11y: '，已填寫',
  todayA11y: '，今天',
  daysOfA11y: m => `${m}的日期`,
  bookmarkedDaysA11y: '已加書籤的日期',
  chooseMonth: '選擇月份',
  done: '完成',
  closeMonthPicker: '關閉月份選擇',
  close: '關閉',
  todaysQuestion: '今天的問題',
  removeBookmark: '移除書籤',
  bookmarkQuestion: '將這個問題加入書籤',
  yourAnswer: '你的回答',
  answerPlaceholder: '在這裡寫下你的回答',
  cancel: '取消',
  save: '儲存',
  savedFor: y => `已儲存為 ${y} 年的回答`,
  edit: '編輯',
  me: '我的',
  you: '我',
  editNameA11y: n => `編輯顯示名稱，${n}`,
  writingSince: d => `自${d}開始記錄`,
  language: '語言',
  questionLanguage: '問題語言',
  followDevice: '跟隨裝置語言',
  fontLicenses: '字型授權',
  yourData: '我的資料',
  exportAnswers: '匯出我的回答',
  deleteAll: '刪除所有資料',
  localNote: '日記只會儲存在這台裝置上。刪除 App 也會一併刪除紀錄。',
  about: '關於',
  sendFeedback: '傳送意見回饋',
  rate: '為 Beep 評分',
  privacy: '隱私權政策',
  terms: '使用條款',
  version: '版本',
  editDisplayName: '編輯顯示名稱',
  displayName: '顯示名稱',
  closeNameEditor: '關閉名稱編輯',
  nameError: '無法儲存名稱，請再試一次。',
  saving: '儲存中…',
  exportTitle: '我的 Beep 回答',
  nothingToExport: '還沒有可匯出的回答',
  nothingToExportBody: '寫下回答後就能在這裡匯出。',
  deleteTitle: '要刪除所有資料嗎？',
  deleteBody: n => `將從這台裝置永久刪除 ${n} 則回答、書籤和設定，且無法復原。`,
  del: '刪除',
  deleteFailed: '無法刪除資料',
  tryAgain: '請再試一次。',
  cantOpenLink: '無法開啟連結',
  fontsIntro: 'Beep 沒有內建任何字型檔案，所有文字都使用裝置內建的字型顯示。',
  systemFont: '系統字型',
  systemFontBody: 'iOS 使用 San Francisco，Android 使用 Roboto，分別由 Apple 和 Google 隨作業系統提供。',
  monoFont: '等寬字型（手錶顯示）',
  monoFontBody: 'iOS 使用 Menlo，Android 使用系統等寬字型，均由作業系統提供。',
  fontsNotice: '這些字型依照裝置作業系統的授權使用。',
  reminders: '提醒',
  remindersOn: '每日提醒',
  lunchReminder: '午間',
  eveningReminder: '晚上',
  reminderNote: '已經回答過的日子不會提醒你。',
  notificationsOff: '通知已關閉',
  notificationsOffBody: '請在「設定」中允許 Beep 傳送通知，才能收到提醒。',
  openSettings: '開啟設定',
  chooseTime: '選擇時間',
  promptTitle: '明天也提醒你嗎？',
  promptBody: (l, e) => `我們會在 ${l} 和 ${e} 帶著當天的問題輕敲你的手腕。已經回答過的日子，我們會保持安靜。`,
  promptYes: '好，提醒我',
  promptNo: '先不用',
  promptLater: '隨時可以在 我的 › 提醒 中更改。',
};

const zhHK: Strings = {
  ...zhTW,
  noBookmarksHint: '按一下問題上的書籤，就可以收藏在這裡。',
  localNote: '日記只會儲存在這部裝置上。刪除應用程式亦會一併刪除紀錄。',
  sendFeedback: '傳送意見',
  deleteBody: n => `將從這部裝置永久刪除 ${n} 則回答、書籤和設定，而且無法復原。`,
};

const ptBR: Strings = {
  tabs: { today: 'Hoje', diary: 'Diário', me: 'Eu' },
  dayN: n => `Dia ${n}`,
  dayA11y: n => `Dia ${n} do diário`,
  seeQuestion: 'Ver a pergunta de hoje',
  answerSaved: 'Sua resposta de hoje foi salva',
  viewAnswer: 'Ver minha resposta',
  bookmarks: 'Favoritos',
  chooseMonthA11y: m => `${m}, escolher mês`,
  show: 'Mostrar',
  all: 'Todos',
  bookmarked: 'Favoritos',
  noBookmarks: 'Nenhum favorito ainda',
  noBookmarksHint: 'Toque no marcador de uma pergunta para guardá-la aqui.',
  todayTag: 'Hoje',
  notWritten: 'Não escrito',
  comingUp: 'Em breve',
  opens: d => `Abre em ${d}`,
  writtenA11y: ', escrito',
  todayA11y: ', hoje',
  daysOfA11y: m => `Dias de ${m}`,
  bookmarkedDaysA11y: 'Dias favoritos',
  chooseMonth: 'Escolher mês',
  done: 'OK',
  closeMonthPicker: 'Fechar seletor de mês',
  close: 'Fechar',
  todaysQuestion: 'Pergunta de hoje',
  removeBookmark: 'Remover dos favoritos',
  bookmarkQuestion: 'Favoritar esta pergunta',
  yourAnswer: 'Sua resposta',
  answerPlaceholder: 'Escreva sua resposta aqui',
  cancel: 'Cancelar',
  save: 'Salvar',
  savedFor: y => `Salva para ${y}`,
  edit: 'Editar',
  me: 'Eu',
  you: 'Você',
  editNameA11y: n => `Editar nome de exibição, ${n}`,
  writingSince: d => `Escrevendo desde ${d}`,
  language: 'Idioma',
  questionLanguage: 'Idioma das perguntas',
  followDevice: 'Usar o idioma do dispositivo',
  fontLicenses: 'Licenças de fontes',
  yourData: 'Seus dados',
  exportAnswers: 'Exportar minhas respostas',
  deleteAll: 'Apagar todos os dados',
  localNote: 'Seu diário fica salvo só neste dispositivo. Se você apagar o app, ele também será apagado.',
  about: 'Sobre',
  sendFeedback: 'Enviar feedback',
  rate: 'Avaliar o Beep',
  privacy: 'Política de privacidade',
  terms: 'Termos de uso',
  version: 'Versão',
  editDisplayName: 'Editar nome de exibição',
  displayName: 'Nome de exibição',
  closeNameEditor: 'Fechar editor de nome',
  nameError: 'Não foi possível salvar seu nome. Tente novamente.',
  saving: 'Salvando…',
  exportTitle: 'Minhas respostas no Beep',
  nothingToExport: 'Nada para exportar ainda',
  nothingToExportBody: 'Suas respostas aparecerão aqui quando você escrever algumas.',
  deleteTitle: 'Apagar todos os dados?',
  deleteBody: n => `Isso remove permanentemente ${n === 1 ? '1 resposta' : `${n} respostas`}, seus favoritos e configurações deste dispositivo. Não é possível desfazer.`,
  del: 'Apagar',
  deleteFailed: 'Não foi possível apagar os dados',
  tryAgain: 'Tente novamente.',
  cantOpenLink: 'Não foi possível abrir o link',
  fontsIntro: 'O Beep não inclui arquivos de fonte. Todo o texto usa fontes que já vêm no seu dispositivo.',
  systemFont: 'Fonte do sistema',
  systemFontBody: 'San Francisco no iOS e Roboto no Android, fornecidas pela Apple e pelo Google como parte do sistema operacional.',
  monoFont: 'Fonte monoespaçada (tela do relógio)',
  monoFontBody: 'Menlo no iOS e a fonte monoespaçada do sistema no Android, fornecidas pelo sistema operacional.',
  fontsNotice: 'Essas fontes são usadas conforme a licença do sistema operacional do seu dispositivo.',
  reminders: 'Lembretes',
  remindersOn: 'Lembretes diários',
  lunchReminder: 'Almoço',
  eveningReminder: 'Noite',
  reminderNote: 'Nada de lembrete nos dias em que você já respondeu.',
  notificationsOff: 'As notificações estão desativadas',
  notificationsOffBody: 'Permita as notificações do Beep nos Ajustes para receber lembretes.',
  openSettings: 'Abrir Ajustes',
  chooseTime: 'Escolher horário',
  promptTitle: 'Quer um toque amanhã também?',
  promptBody: (l, e) => `Vamos dar um toque no seu pulso às ${l} e às ${e} com a pergunta do dia. Nos dias em que você já respondeu, ficamos quietinhos.`,
  promptYes: 'Sim, me lembre',
  promptNo: 'Agora não',
  promptLater: 'Você pode mudar isso quando quiser em Eu › Lembretes.',
};

const es: Strings = {
  tabs: { today: 'Hoy', diary: 'Diario', me: 'Yo' },
  dayN: n => `Día ${n}`,
  dayA11y: n => `Día ${n} del diario`,
  seeQuestion: 'Ver la pregunta de hoy',
  answerSaved: 'Tu respuesta de hoy está guardada',
  viewAnswer: 'Ver mi respuesta',
  bookmarks: 'Marcadores',
  chooseMonthA11y: m => `${m}, elegir mes`,
  show: 'Mostrar',
  all: 'Todo',
  bookmarked: 'Marcadores',
  noBookmarks: 'Aún no tienes marcadores',
  noBookmarksHint: 'Toca el marcador de una pregunta para guardarla aquí.',
  todayTag: 'Hoy',
  notWritten: 'Sin escribir',
  comingUp: 'Próximamente',
  opens: d => `Se abre el ${d}`,
  writtenA11y: ', escrito',
  todayA11y: ', hoy',
  daysOfA11y: m => `Días de ${m}`,
  bookmarkedDaysA11y: 'Días marcados',
  chooseMonth: 'Elegir mes',
  done: 'Listo',
  closeMonthPicker: 'Cerrar selector de mes',
  close: 'Cerrar',
  todaysQuestion: 'Pregunta de hoy',
  removeBookmark: 'Quitar marcador',
  bookmarkQuestion: 'Marcar esta pregunta',
  yourAnswer: 'Tu respuesta',
  answerPlaceholder: 'Escribe tu respuesta aquí',
  cancel: 'Cancelar',
  save: 'Guardar',
  savedFor: y => `Guardada para ${y}`,
  edit: 'Editar',
  me: 'Yo',
  you: 'Tú',
  editNameA11y: n => `Editar nombre visible, ${n}`,
  writingSince: d => `Escribiendo desde ${d}`,
  language: 'Idioma',
  questionLanguage: 'Idioma de las preguntas',
  followDevice: 'Usar el idioma del dispositivo',
  fontLicenses: 'Licencias de fuentes',
  yourData: 'Tus datos',
  exportAnswers: 'Exportar mis respuestas',
  deleteAll: 'Borrar todos los datos',
  localNote: 'Tu diario solo se guarda en este dispositivo. Si eliminas la app, también se borrará.',
  about: 'Información',
  sendFeedback: 'Enviar comentarios',
  rate: 'Valorar Beep',
  privacy: 'Política de privacidad',
  terms: 'Términos de uso',
  version: 'Versión',
  editDisplayName: 'Editar nombre visible',
  displayName: 'Nombre visible',
  closeNameEditor: 'Cerrar editor de nombre',
  nameError: 'No se pudo guardar tu nombre. Inténtalo de nuevo.',
  saving: 'Guardando…',
  exportTitle: 'Mis respuestas de Beep',
  nothingToExport: 'Aún no hay nada que exportar',
  nothingToExportBody: 'Tus respuestas aparecerán aquí cuando escribas algunas.',
  deleteTitle: '¿Borrar todos los datos?',
  deleteBody: n => `Se eliminarán de forma permanente ${n === 1 ? '1 respuesta' : `${n} respuestas`}, tus marcadores y ajustes de este dispositivo. No se puede deshacer.`,
  del: 'Borrar',
  deleteFailed: 'No se pudieron borrar los datos',
  tryAgain: 'Inténtalo de nuevo.',
  cantOpenLink: 'No se pudo abrir el enlace',
  fontsIntro: 'Beep no incluye archivos de fuentes. Todo el texto usa las fuentes integradas en tu dispositivo.',
  systemFont: 'Fuente del sistema',
  systemFontBody: 'San Francisco en iOS y Roboto en Android, proporcionadas por Apple y Google como parte del sistema operativo.',
  monoFont: 'Fuente monoespaciada (pantalla del reloj)',
  monoFontBody: 'Menlo en iOS y la fuente monoespaciada del sistema en Android, proporcionadas por el sistema operativo.',
  fontsNotice: 'Estas fuentes se usan según la licencia del sistema operativo de tu dispositivo.',
  reminders: 'Recordatorios',
  remindersOn: 'Recordatorios diarios',
  lunchReminder: 'Mediodía',
  eveningReminder: 'Noche',
  reminderNote: 'Sin recordatorios los días que ya respondiste.',
  notificationsOff: 'Las notificaciones están desactivadas',
  notificationsOffBody: 'Permite las notificaciones de Beep en Ajustes para recibir recordatorios.',
  openSettings: 'Abrir Ajustes',
  chooseTime: 'Elegir hora',
  promptTitle: '¿Te avisamos mañana también?',
  promptBody: (l, e) => `Te daremos un toquecito en la muñeca a las ${l} y a las ${e} con la pregunta del día. Los días que ya respondiste, nos quedamos calladitos.`,
  promptYes: 'Sí, avísame',
  promptNo: 'Ahora no',
  promptLater: 'Puedes cambiarlo cuando quieras en Yo › Recordatorios.',
};

const fr: Strings = {
  tabs: { today: 'Aujourd’hui', diary: 'Journal', me: 'Moi' },
  dayN: n => `Jour ${n}`,
  dayA11y: n => `Jour ${n} du journal`,
  seeQuestion: 'Voir la question du jour',
  answerSaved: 'Votre réponse du jour est enregistrée',
  viewAnswer: 'Voir ma réponse',
  bookmarks: 'Favoris',
  chooseMonthA11y: m => `${m}, choisir le mois`,
  show: 'Afficher',
  all: 'Tout',
  bookmarked: 'Favoris',
  noBookmarks: 'Aucun favori pour l’instant',
  noBookmarksHint: 'Touchez le signet d’une question pour la retrouver ici.',
  todayTag: 'Aujourd’hui',
  notWritten: 'Non écrit',
  comingUp: 'Bientôt',
  opens: d => `Ouvre le ${d}`,
  writtenA11y: ', écrit',
  todayA11y: ', aujourd’hui',
  daysOfA11y: m => `Jours de ${m}`,
  bookmarkedDaysA11y: 'Jours favoris',
  chooseMonth: 'Choisir le mois',
  done: 'OK',
  closeMonthPicker: 'Fermer le sélecteur de mois',
  close: 'Fermer',
  todaysQuestion: 'Question du jour',
  removeBookmark: 'Retirer des favoris',
  bookmarkQuestion: 'Ajouter cette question aux favoris',
  yourAnswer: 'Votre réponse',
  answerPlaceholder: 'Écrivez votre réponse ici',
  cancel: 'Annuler',
  save: 'Enregistrer',
  savedFor: y => `Enregistrée pour ${y}`,
  edit: 'Modifier',
  me: 'Moi',
  you: 'Vous',
  editNameA11y: n => `Modifier le nom affiché, ${n}`,
  writingSince: d => `Écrit depuis ${d}`,
  language: 'Langue',
  questionLanguage: 'Langue des questions',
  followDevice: 'Utiliser la langue de l’appareil',
  fontLicenses: 'Licences des polices',
  yourData: 'Vos données',
  exportAnswers: 'Exporter mes réponses',
  deleteAll: 'Supprimer toutes les données',
  localNote: 'Votre journal est enregistré uniquement sur cet appareil. Supprimer l’app le supprime aussi.',
  about: 'À propos',
  sendFeedback: 'Envoyer un avis',
  rate: 'Noter Beep',
  privacy: 'Politique de confidentialité',
  terms: 'Conditions d’utilisation',
  version: 'Version',
  editDisplayName: 'Modifier le nom affiché',
  displayName: 'Nom affiché',
  closeNameEditor: 'Fermer l’éditeur de nom',
  nameError: 'Impossible d’enregistrer votre nom. Réessayez.',
  saving: 'Enregistrement…',
  exportTitle: 'Mes réponses Beep',
  nothingToExport: 'Rien à exporter pour l’instant',
  nothingToExportBody: 'Vos réponses apparaîtront ici une fois écrites.',
  deleteTitle: 'Supprimer toutes les données ?',
  deleteBody: n => `Cela supprime définitivement ${n <= 1 ? `${n} réponse` : `${n} réponses`}, vos favoris et vos réglages de cet appareil. Action irréversible.`,
  del: 'Supprimer',
  deleteFailed: 'Impossible de supprimer les données',
  tryAgain: 'Veuillez réessayer.',
  cantOpenLink: 'Impossible d’ouvrir le lien',
  fontsIntro: 'Beep n’intègre aucun fichier de police. Tout le texte utilise les polices fournies avec votre appareil.',
  systemFont: 'Police système',
  systemFontBody: 'San Francisco sur iOS et Roboto sur Android, fournies par Apple et Google avec le système d’exploitation.',
  monoFont: 'Police à chasse fixe (écran de la montre)',
  monoFontBody: 'Menlo sur iOS et la police à chasse fixe du système sur Android, fournies avec le système d’exploitation.',
  fontsNotice: 'Ces polices sont utilisées selon la licence du système d’exploitation de votre appareil.',
  reminders: 'Rappels',
  remindersOn: 'Rappels quotidiens',
  lunchReminder: 'Midi',
  eveningReminder: 'Soir',
  reminderNote: 'Aucun rappel les jours où vous avez déjà répondu.',
  notificationsOff: 'Les notifications sont désactivées',
  notificationsOffBody: 'Autorisez les notifications de Beep dans Réglages pour recevoir des rappels.',
  openSettings: 'Ouvrir Réglages',
  chooseTime: 'Choisir l’heure',
  promptTitle: 'On vous fait signe demain aussi ?',
  promptBody: (l, e) => `On tapotera votre poignet à ${l} et à ${e} avec la question du jour. Les jours où vous avez déjà répondu, on reste discrets.`,
  promptYes: 'Oui, rappelez-moi',
  promptNo: 'Pas maintenant',
  promptLater: 'Modifiable à tout moment dans Moi › Rappels.',
};

const STRINGS: Record<QuestionLocale, Strings> = {
  en, ko, ja, 'zh-CN': zhCN, 'zh-TW': zhTW, 'zh-HK': zhHK, 'pt-BR': ptBR, es, fr,
};

export function strings(locale: QuestionLocale): Strings {
  return STRINGS[locale];
}

// ---- Dates: month and day names come from Intl so word order and suffixes (월, 月, de…) are right per language.

const formatters = new Map<string, Intl.DateTimeFormat>();
function fmt(locale: QuestionLocale, options: Intl.DateTimeFormatOptions) {
  const key = locale + JSON.stringify(options);
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' });
    formatters.set(key, f);
  }
  return f;
}
// Fixed UTC dates, so the device time zone can never shift the day.
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d, 12));

/** Falls back to English names if the JS engine has no Intl data for the locale. */
function safe(format: () => string, fallback: string) {
  try { return format(); } catch { return fallback; }
}

/** "1:00 PM", "오후 1:00", "13:00" */
export const timeLabel = (l: QuestionLocale, hour: number, minute: number) =>
  safe(() => fmt(l, { hour: 'numeric', minute: '2-digit' }).format(new Date(Date.UTC(2024, 0, 1, hour, minute))), `${hour}:${String(minute).padStart(2, '0')}`);
/** Hour only, for the time wheel: "1 PM", "오후 1시", "13時" */
export const hourLabel = (l: QuestionLocale, hour: number) =>
  safe(() => fmt(l, { hour: 'numeric' }).format(new Date(Date.UTC(2024, 0, 1, hour))), String(hour));

// Standalone month names (titles, tiles, wheel) start with a capital: "dezembro" → "Dezembro".
const cap = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
export const monthLong = (l: QuestionLocale, m: number) =>
  safe(() => cap(fmt(l, { month: 'long' }).format(utc(2024, m, 1))), MONTHS[m]);
export const monthShort = (l: QuestionLocale, m: number) =>
  safe(() => cap(fmt(l, { month: 'short' }).format(utc(2024, m, 1))), MONTHS_SHORT[m]);
/** "December 17", "12월 17일", "17 de dezembro" */
export const monthDayLong = (l: QuestionLocale, m: number, d: number) =>
  safe(() => fmt(l, { month: 'long', day: 'numeric' }).format(utc(2024, m, d)), `${MONTHS[m]} ${d}`);
/** "Dec 17, 2027", "2027년 12월 17일" */
export const dateMedium = (l: QuestionLocale, y: number, m: number, d: number) =>
  safe(() => fmt(l, { year: 'numeric', month: 'short', day: 'numeric' }).format(utc(y, m, d)), `${MONTHS_SHORT[m]} ${d}, ${y}`);
/** "December 2026", "2026년 12월" */
export const monthYear = (l: QuestionLocale, y: number, m: number) =>
  safe(() => fmt(l, { year: 'numeric', month: 'long' }).format(utc(y, m, 1)), `${MONTHS[m]} ${y}`);
