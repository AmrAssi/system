<div dir="rtl" align="right">

# מודול 20 — שאלות הראיון החשובות

> אוסף השאלות שחוזרות שוב ושוב בראיונות ג'וניור. עברו שאלה-שאלה: ענו בקול רם, ורק אז פתחו את התשובה.

---

## 🗂️ Active Directory

<details><summary><b>1. מה זה Active Directory ולמה ארגון צריך אותו?</b></summary>

מסד נתונים מרכזי של משתמשים, מחשבים וקבוצות + שירות אימות. מאפשר ניהול מרכזי, כניסה אחידה מכל מחשב ואכיפת מדיניות עם GPO.
</details>

<details><summary><b>2. מה ההבדל בין Domain, Tree ו-Forest?</b></summary>

‏Domain הוא היחידה הבסיסית; ‏Tree = דומיין עם דומיינים-ילדים באותו מרחב שמות; ‏Forest = הכול ביחד, וזה גבול האבטחה האמיתי.
</details>

<details><summary><b>3. מה ההבדל בין OU ל-Group?</b></summary>

‏OU לסדר ולהחלת GPO (אובייקט נמצא ב-OU אחד); ‏Group להרשאות על משאבים (חברות במספר קבוצות).
</details>

<details><summary><b>4. מנה את חמשת תפקידי ה-FSMO.</b></summary>

רמת יער: ‏Schema Master, ‏Domain Naming Master. רמת דומיין: ‏PDC Emulator, ‏RID Master, ‏Infrastructure Master. בדיקה: `netdom query fsmo`.
</details>

<details><summary><b>5. איזה FSMO מורגש ראשון כשהוא נופל?</b></summary>

‏PDC Emulator — הוא מקור הזמן, מקבל שינויי סיסמה מיידית ומרכז נעילות חשבון.
</details>

<details><summary><b>6. מה זה GPO ומה סדר ההחלה?</b></summary>

‏Group Policy Object — מדיניות מרכזית למשתמשים ומחשבים. סדר ההחלה: ‏**LSDOU** — ‏Local ← Site ← Domain ← OU. האחרון מנצח.
</details>

<details><summary><b>7. למה AD לא עובד בלי DNS?</b></summary>

הלקוחות מוצאים את ה-DC דרך רשומות SRV ב-DNS. בלי DNS פנימי — אין Join, אין לוגין ואין GPO.
</details>

<details><summary><b>8. מה זה Kerberos במשפט?</b></summary>

פרוטוקול האימות של הדומיין (פורט 88): מבוסס כרטיסים (Tickets), לא שולח סיסמה ברשת, ורגיש לסטיית שעון מעל 5 דקות.
</details>

---

## 🌐 רשתות ו-DNS

<details><summary><b>1. מה עושה DNS ובאיזה פורט הוא עובד?</b></summary>

מתרגם שמות לכתובות IP (וגם ההפך). פורט 53, גם TCP וגם UDP.
</details>

<details><summary><b>2. מה זה DHCP ומה תהליך DORA?</b></summary>

שרת שמחלק כתובות IP אוטומטית. התהליך: ‏**D**iscover ← **O**ffer ← **R**equest ← **A**cknowledge. פורטים 67/68.
</details>

<details><summary><b>3. מה זה כתובת APIPA ומה היא אומרת לך?</b></summary>

כתובת ‏169.254.x.x שהמחשב ממציא לעצמו — סימן שהוא לא הצליח להשיג כתובת מ-DHCP.
</details>

<details><summary><b>4. מה ההבדל בין TCP ל-UDP?</b></summary>

‏TCP אמין ומבוסס חיבור (אתרים, קבצים); ‏UDP מהיר בלי אישורים (סטרימינג, DNS). ‏TCP = טלפון, ‏UDP = גלויה.
</details>

<details><summary><b>5. מה עושה Subnet Mask?</b></summary>

מגדירה איזה חלק בכתובת הוא הרשת ואיזה המחשב — כך המחשב יודע אם היעד מקומי או שצריך ללכת ל-Default Gateway.
</details>

<details><summary><b>6. מה זה Default Gateway?</b></summary>

הכתובת (בדרך כלל הראוטר) שאליה נשלחת כל תעבורה שמיועדת מחוץ לרשת המקומית.
</details>

<details><summary><b>7. אילו פקודות רשת בסיסיות אתה מכיר לאבחון?</b></summary>

‏`ping` (קישוריות), ‏`ipconfig /all` (הגדרות), ‏`nslookup` ‏(DNS), ‏`tracert` (מסלול), ‏`netstat` (חיבורים פתוחים).
</details>

<details><summary><b>8. מה ההבדל בין רשומת A ל-CNAME ול-MX?</b></summary>

‏A = שם ← IP; ‏CNAME = שם ← שם אחר (כינוי); ‏MX = לאן להעביר מייל של הדומיין.
</details>

<details><summary><b>9. מנה כמה פורטים חשובים בעל-פה.</b></summary>

‏DNS ‏53 · DHCP ‏67/68 · HTTP ‏80 · HTTPS ‏443 · SMB ‏445 · RDP ‏3389 · SSH ‏22 · Kerberos ‏88 · LDAP ‏389.
</details>

---

## 🖥️ Windows ותקלות

<details><summary><b>1. משתמש לא מצליח להתחבר — מה תבדוק ראשון?</b></summary>

האם החשבון נעול או שהסיסמה פגה, ואז תקשורת ו-DNS מול ה-DC: ‏`ping`, ‏`nslookup`, ‏`echo %LOGONSERVER%`.
</details>

<details><summary><b>2. מה עושה gpupdate /force ומה gpresult /r?</b></summary>

‏`gpupdate /force` מרענן את כל ה-GPO עכשיו; ‏`gpresult /r` מציג אילו מדיניויות חלות בפועל ומאיפה.
</details>

<details><summary><b>3. איפה מחפשים שגיאות מערכת ב-Windows?</b></summary>

‏Event Viewer — בעיקר יומני System ו-Application, מסננים לפי Error/Warning סביב שעת התקלה.
</details>

<details><summary><b>4. מחשב איטי — איך ניגשים לזה?</b></summary>

‏Task Manager: מי חונק CPU/RAM/Disk? ואז בדיקת תהליכי אתחול, עדכונים שרצים ברקע, מקום בדיסק וסריקת וירוסים.
</details>

<details><summary><b>5. מה זה Safe Mode ומתי משתמשים בו?</b></summary>

אתחול עם מינימום דרייברים ושירותים — לאבחון כשהמערכת לא עולה או קורסת, למשל אחרי התקנת דרייבר בעייתי.
</details>

<details><summary><b>6. מה עושות הפקודות sfc /scannow ו-chkdsk?</b></summary>

‏`sfc /scannow` בודק ומתקן קובצי מערכת פגומים; ‏`chkdsk` בודק ומתקן שגיאות בדיסק ובמערכת הקבצים.
</details>

<details><summary><b>7. מה ההבדל בין הרשאות NTFS ל-Share?</b></summary>

‏NTFS חלות תמיד (גם מקומית), ‏Share רק בגישה מהרשת. בפועל חל **המגביל מבין השניים**.
</details>

<details><summary><b>8. איך מוסיפים מחשב לדומיין?</b></summary>

מוודאים שה-DNS מצביע לשרת הפנימי, ואז ‏System Properties ← Change ← Domain, עם משתמש מורשה. נדרש ריסטארט.
</details>

---

## 📦 וירטואליזציה וגיבויים

<details><summary><b>1. מה זה וירטואליזציה ומה זה Hypervisor?</b></summary>

הרצת כמה שרתים וירטואליים על שרת פיזי אחד. ה-Hypervisor הוא השכבה שמנהלת אותם — ‏Type 1 על הברזל (Hyper-V, ESXi), ‏Type 2 מעל מערכת הפעלה (VirtualBox).
</details>

<details><summary><b>2. מה זה Snapshot והאם הוא גיבוי?</b></summary>

צילום מצב של VM לרגע נתון — מעולה לפני שינוי, אבל **הוא לא גיבוי**: הוא יושב על אותו אחסון ותלוי בדיסק המקורי.
</details>

<details><summary><b>3. מה זה כלל הגיבוי 3-2-1?</b></summary>

‏3 עותקים של המידע, על 2 סוגי מדיה שונים, כשעותק 1 נמצא מחוץ לאתר (Offsite/ענן).
</details>

<details><summary><b>4. מה ההבדל בין Full, Incremental ו-Differential?</b></summary>

‏Full = הכול; ‏Incremental = מה שהשתנה מאז הגיבוי האחרון (קטן, שחזור ארוך); ‏Differential = מה שהשתנה מאז ה-Full האחרון (גדל והולך, שחזור קצר).
</details>

<details><summary><b>5. מה זה RPO ו-RTO?</b></summary>

‏RPO = כמה מידע מותר לאבד (הזמן מאז הגיבוי האחרון); ‏RTO = כמה זמן מותר שהשירות יהיה מושבת עד השחזור.
</details>

<details><summary><b>6. מה הדבר הכי חשוב לעשות עם גיבויים?</b></summary>

**לבדוק שחזור!** גיבוי שלא שוחזר אף פעם — הוא תקווה, לא גיבוי.
</details>

<details><summary><b>7. למה לא מריצים Snapshot ישן על DC?</b></summary>

החזרת DC אחורה בזמן שוברת את סנכרון הרפליקציה (USN Rollback) — משחזרים DC רק בכלי גיבוי שמודע ל-AD.
</details>

---

## ☁️ ענן ואבטחה

<details><summary><b>1. מה ההבדל בין IaaS, PaaS ו-SaaS?</b></summary>

‏IaaS = שרתים וירטואליים בענן (Azure VM); ‏PaaS = פלטפורמה מוכנה לקוד (App Service); ‏SaaS = אפליקציה מוכנה (Microsoft 365).
</details>

<details><summary><b>2. מה זה Entra ID (לשעבר Azure AD) ובמה הוא שונה מ-AD?</b></summary>

שירות זהויות בענן: אימות לאפליקציות ווב עם SSO ו-MFA. בלי GPO ובלי Kerberos מסורתי — זה לא DC בענן, וריד מקובל לסנכרן אליו עם Entra Connect.
</details>

<details><summary><b>3. מה זה MFA ולמה הוא קריטי?</b></summary>

אימות רב-שלבי — משהו שאתה יודע (סיסמה) + משהו שיש לך (טלפון/מפתח). חוסם את רוב ההשתלטויות גם כשהסיסמה דלפה.
</details>

<details><summary><b>4. מה זה עקרון Least Privilege?</b></summary>

כל משתמש ותהליך מקבלים רק את ההרשאות המינימליות הדרושות לתפקידם — לא עובדים יום-יום עם Domain Admin.
</details>

<details><summary><b>5. מה זה Phishing ואיך מתגוננים?</b></summary>

הודעות מתחזות שגונבות פרטי התחברות. הגנה: הדרכת משתמשים, ‏MFA, סינון מייל ובדיקת SPF/DKIM/DMARC.
</details>

<details><summary><b>6. מה עושים ברגע שמזהים מחשב נגוע בכופרה?</b></summary>

מנתקים אותו מהרשת מיד (בידוד), לא מכבים, מדווחים לממונה, ומשחזרים מגיבוי נקי — לא משלמים כופר.
</details>

<details><summary><b>7. מה ההבדל בין הצפנה בתעבורה להצפנה במנוחה?</b></summary>

בתעבורה = TLS/HTTPS בזמן מעבר ברשת; במנוחה = הצפנת הדיסק/קבצים בשרת, למשל BitLocker.
</details>

<details><summary><b>8. מה זה Patch Management ולמה זה חשוב?</b></summary>

תהליך מסודר של התקנת עדכוני אבטחה (למשל עם WSUS/Intune) — רוב הפריצות מנצלות חולשות שכבר יצא להן תיקון.
</details>

---

## 🤝 שאלות התנהגותיות (STAR בקצרה)

> נוסחת ‏**STAR**: ‏**S**ituation (הרקע) ← **T**ask (המשימה שלך) ← **A**ction (מה עשית) ← **R**esult (התוצאה). 30–60 שניות לתשובה.

<details><summary><b>1. ספר על עצמך.</b></summary>

דקה אחת: מי אני, מה למדתי/תרגלתי (מעבדות, קורסים), למה תשתיות מלהיבות אותי, ומה אני מחפש בתפקיד. לסיים בהווה, לא בילדות.
</details>

<details><summary><b>2. ספר על תקלה שפתרת.</b></summary>

‏STAR: תקלה מהמעבדה/מהחיים — מה קרה, איך אבחנת שלב-שלב, מה היה הפתרון ומה למדת. גם תקלה ביתית זה לגיטימי לג'וניור.
</details>

<details><summary><b>3. איך אתה מתמודד עם משתמש כועס?</b></summary>

מקשיב עד הסוף בלי להתגונן, מאשר את התסכול, מתמקד בפתרון ומעדכן בזמנים. הבעיה היא בטכנולוגיה — לא בי.
</details>

<details><summary><b>4. מה תעשה אם לא תדע את התשובה לתקלה?</b></summary>

אומר בכנות שאיני יודע, מחפש בתיעוד ובאינטרנט, משחזר במעבדה אם אפשר, ומסלים לגורם מנוסה בזמן — לא נתקע לבד שעות.
</details>

<details><summary><b>5. איך אתה מתעדף כשהכול דחוף?</b></summary>

לפי השפעה ודחיפות: תקלה שמשביתה מחלקה לפני תקלה של משתמש יחיד. מתקשר ציפיות ומעדכן את מי שממתין.
</details>

<details><summary><b>6. למה דווקא תחום ה-IT / התפקיד הזה?</b></summary>

תשובה אישית ואמיתית: אהבת פתרון בעיות, סקרנות טכנולוגית, והרצון להיות האדם שאנשים סומכים עליו כשמשהו נשבר.
</details>

<details><summary><b>7. מה החולשה שלך?</b></summary>

חולשה אמיתית אך לא קריטית + מה אתה עושה בקשר אליה. למשל: "קשה לי לשחרר תקלה לא פתורה — למדתי לתעד, להסלים ולחזור אליה מסודר".
</details>

<details><summary><b>8. איפה אתה רואה את עצמך בעוד 3 שנים?</b></summary>

צמיחה בתוך התחום: מג'וניור לאיש תשתיות עצמאי, אולי התמחות (ענן, אבטחה) — שאיפה שמראה השקעה, לא בריחה מהתפקיד.
</details>

---

## 🎯 5 טיפים לראיון עצמו

1. **חשוב בקול רם** — המראיין רוצה לשמוע את הדרך, לא רק את התשובה.
2. **אל תמציא** — "אני לא יודע, אבל ככה הייתי בודק..." שווה יותר מניחוש בטוח.
3. **שאל שאלות הבהרה** — במיוחד בתרחישים: "כל המשרד מושפע או משתמש אחד?"
4. **תן דוגמאות מהמעבדות** — "בניתי DC ב-VM ושברתי את ה-DNS בכוונה" עושה רושם אמיתי.
5. **שאל אותם שאלות בסוף** — על הצוות, הכלים והיום-יום. מראה עניין אמיתי.

---

✅ **סיימת?** עבור ל**אזור התרגול** 🎯 — ואז למודול 21: תרחישים מהחיים.

</div>
