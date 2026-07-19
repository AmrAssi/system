<div dir="rtl" align="right">

# 🖥️ מודול 1 — יסודות Windows Server ו-Active Directory

> **רמה:** מתחילים → מתקדמים | **זמן משוער:** 6–8 שעות לימוד + מעבדה
> **דרישות קדם:** היכרות בסיסית עם Windows. זהו!

---

## 🧭 מפת המודול

| # | נושא | למה זה חשוב בראיון |
|---|------|---------------------|
| 1 | Server Roles (תפקידי שרת) | שאלת פתיחה קלאסית: "מה זה Role?" |
| 2 | Active Directory — התמונה הגדולה | הלב של כל ראיון SysAdmin |
| 3 | Domain Controller (בקר מתחם) | חייבים להבין מה הוא באמת עושה |
| 4 | המבנה הלוגי: Domain, Tree, Forest | שאלת "הסבר את ההיררכיה" |
| 5 | המבנה הפיזי: Sites & Replication | מפריד בין ג'וניור לבין מי שמבין |
| 6 | Organizational Units (OU) | שאלת מלכודת: OU מול Group |
| 7 | Trusts (יחסי אמון) | שאלות תרחיש על חברות שמתמזגות |
| 8 | FSMO Roles | שאלה כמעט מובטחת בכל ראיון |
| 9 | Global Catalog | קשור ללוגין, לחיפוש ול-Exchange |
| 10 | SYSVOL & NETLOGON | קשור ישירות ל-GPO ולסקריפטים |

---

# חלק 1 — Server Roles (תפקידי שרת) 🎭

## למה (WHY) לפני איך (HOW)

שרת Windows "נקי" אחרי התקנה הוא כמו עובד חדש שעדיין לא קיבל הגדרת תפקיד — הוא קיים, אבל לא תורם כלום.
**Role (תפקיד)** הוא חבילת שירותים שהופכת את השרת למשהו מוגדר: שרת DNS, בקר מתחם, שרת קבצים וכו'.

> 🧠 **טריק זיכרון:** שרת = שחקן. Role = התפקיד בהצגה. Feature = אביזר תומך (כלי עזר, לא הצגה בפני עצמה).

## Role מול Feature

| | Role (תפקיד) | Feature (תכונה) |
|---|---|---|
| **מהות** | הפונקציה העיקרית של השרת | כלי עזר תומך |
| **דוגמאות** | AD DS, DNS, DHCP, File Server, IIS | .NET Framework, Failover Clustering, Windows Backup |
| **מי צורך אותו** | לקוחות ברשת (Clients) | השרת עצמו או Role אחר |

## תפקידים שחובה להכיר

| Role | קיצור | מה הוא עושה | פורט/פרוטוקול מרכזי |
|---|---|---|---|
| Active Directory Domain Services | AD DS | מסד נתונים של זהויות + אימות | LDAP 389, Kerberos 88 |
| Domain Name System | DNS | תרגום שמות ↔ כתובות IP | 53 TCP/UDP |
| Dynamic Host Configuration Protocol | DHCP | חלוקת כתובות IP אוטומטית | 67/68 UDP |
| File and Storage Services | — | שיתוף קבצים, DFS, Quotas | SMB 445 |
| Web Server | IIS | אירוח אתרים ואפליקציות | 80/443 |
| Remote Desktop Services | RDS | שולחנות עבודה מרוחקים | RDP 3389 |
| Active Directory Certificate Services | AD CS | תשתית תעודות (PKI) | — |
| Windows Server Update Services | WSUS | ניהול עדכונים ארגוני | 8530/8531 |

## התקנת Role — שתי דרכים

**GUI:** Server Manager → Manage → Add Roles and Features

**PowerShell (הדרך שמרשימה בראיון):**

</div>

```powershell
# רשימת כל התפקידים הזמינים ומצבם
Get-WindowsFeature

# התקנת AD DS כולל כלי הניהול
Install-WindowsFeature AD-Domain-Services -IncludeManagementTools

# התקנת DNS
Install-WindowsFeature DNS -IncludeManagementTools
```

<div dir="rtl" align="right">

---

# חלק 2 — Active Directory: התמונה הגדולה 🗂️

## למה AD קיים בכלל?

דמיינו חברה עם 500 עובדים ו-500 מחשבים **בלי** AD (סביבת Workgroup):

- כל מחשב מנהל משתמשים **מקומיים** משלו.
- עובד חדש? יוצרים לו משתמש… על כל מחשב שהוא צריך.
- החלפת סיסמה? בכל מחשב בנפרד. 😱
- אין שליטה מרכזית על אבטחה, מדיניות או הרשאות.

**Active Directory Domain Services (AD DS)** פותר את זה: מסד נתונים מרכזי אחד של כל הזהויות (משתמשים, מחשבים, קבוצות) + שירות אימות מרכזי + מנגנון מדיניות מרכזי (GPO).

> 🏢 **אנלוגיה:** AD הוא "משרד כוח האדם + מחלקת האבטחה" של הארגון הדיגיטלי.
> הוא יודע מי כל עובד (User), איזה ציוד יש לו (Computer), לאיזו מחלקה הוא שייך (OU), ומה מותר לו לעשות (Groups + GPO).

## ממה AD בנוי — רכיבי הליבה

| רכיב | תפקיד | איפה יושב פיזית |
|---|---|---|
| **NTDS.dit** | קובץ מסד הנתונים עצמו — כל האובייקטים | `C:\Windows\NTDS\ntds.dit` על כל DC |
| **LDAP** | הפרוטוקול לקריאה/כתיבה במסד | פורט 389 (LDAPS: 636) |
| **Kerberos** | פרוטוקול האימות (מי אתה?) | פורט 88 |
| **DNS** | "ספר הטלפונים" שמאפשר למצוא DC | פורט 53 |
| **SYSVOL** | תיקייה משותפת ל-GPO וסקריפטים | `C:\Windows\SYSVOL` |

> ⚠️ **משפט זהב לראיון:** "AD לא עובד בלי DNS. הלקוח מוצא Domain Controller באמצעות רשומות SRV ב-DNS. רוב תקלות ה-Login בסביבת דומיין הן בעצם תקלות DNS."

---

# חלק 3 — Domain Controller (בקר מתחם) 🏰

**Domain Controller (DC)** הוא שרת שמריץ את תפקיד AD DS ומחזיק **עותק של מסד הנתונים** (NTDS.dit).

מה DC עושה בפועל:

1. **אימות (Authentication)** — בודק סיסמאות ומנפיק כרטיסי Kerberos.
2. **הרשאה (Authorization)** — מספק מידע על חברות בקבוצות.
3. **רפליקציה (Replication)** — מסנכרן שינויים עם שאר ה-DCs.
4. **הפצת מדיניות** — מגיש GPOs מ-SYSVOL.

## עקרון קריטי: Multi-Master

מאז Windows 2000, כל ה-DCs **שווים** — אפשר ליצור משתמש על כל DC והשינוי ירופלק לכולם.
(החריג: פעולות FSMO — ראו חלק 8.)

> 🧠 **טריק זיכרון:** "כולם שרים במקהלה (Multi-Master), אבל יש 5 סולנים (FSMO)."

## כמה DCs צריך?

**מינימום שניים. תמיד.** DC יחיד = נקודת כשל יחידה (Single Point of Failure). אם הוא נופל — אף אחד לא מתחבר, GPO לא חלים, ואם הדיסק נהרס — הדומיין כולו אבד (בלי גיבוי).

## Read-Only Domain Controller (RODC)

DC שמחזיק **עותק לקריאה בלבד**, ובברירת מחדל **לא שומר סיסמאות** (Password Caching רק לפי Policy מפורש).
**מתי:** סניף מרוחק בלי חדר שרתים מאובטח — אם גונבים את השרת, לא גנבו את כל סיסמאות הארגון.

---

# חלק 4 — המבנה הלוגי: Domain, Tree, Forest 🌳

זו ההיררכיה שכל מראיין מצפה שתדעו לצייר על לוח:

</div>

```mermaid
graph TD
    F["🌲 Forest: גבול האבטחה העליון"]
    T1["🌳 Tree 1: corp.com"]
    T2["🌳 Tree 2: shop.net (שם שונה, אותו Forest)"]
    D1["🏰 Domain: corp.com (Root)"]
    D2["🏰 Child Domain: il.corp.com"]
    D3["🏰 Child Domain: us.corp.com"]
    D4["🏰 Domain: shop.net"]
    F --> T1
    F --> T2
    T1 --> D1
    D1 --> D2
    D1 --> D3
    T2 --> D4
```

<div dir="rtl" align="right">

## הגדרות מדויקות

| מושג | הגדרה | נקודת מפתח לראיון |
|---|---|---|
| **Domain** | יחידה לוגית של אובייקטים החולקים מסד נתונים, אימות ומדיניות משותפים | גבול ניהולי ומדיניות (Password Policy ברירת־מחדל היא פר-Domain) |
| **Tree** | שרשרת דומיינים עם **מרחב שמות רציף** (corp.com → il.corp.com) | Child Domain יורש את שם האב |
| **Forest** | אוסף של Tree אחד או יותר, עם **Schema משותף** ו-Global Catalog משותף | **ה-Forest הוא גבול האבטחה האמיתי**, לא ה-Domain |
| **Schema** | "התוכנית האדריכלית" — הגדרת סוגי האובייקטים והמאפיינים האפשריים | אחד לכל ה-Forest; שינוי בו משפיע על הכול |

> ⚠️ **שאלת מלכודת נפוצה:** "מה גבול האבטחה — Domain או Forest?"
> תשובה נכונה: **Forest**. בין דומיינים באותו Forest קיים Trust דו-כיווני טרנזיטיבי אוטומטי, ומנהל מתוחכם בדומיין אחד יכול (בטכניקות תקיפה מוכרות) להשיג שליטה על כולו. לכן ארגון שרוצה בידוד אמיתי מקים Forest נפרד.

## מתי בכלל צריך יותר מדומיין אחד?

ברוב הארגונים היום: **Forest אחד, Domain אחד**. סיבות לגיטימיות לפיצול: דרישות רגולציה שונות בין מדינות, מיזוגים ורכישות, או בידוד סביבת ניסוי. "ככה עשו פעם" אינה סיבה. 😉

---

# חלק 5 — המבנה הפיזי: Sites, Subnets, Replication 🌍

המבנה הלוגי (Forest/Domain) לא יודע כלום על גיאוגרפיה. בשביל זה קיים המבנה הפיזי:

| מושג | הגדרה |
|---|---|
| **Site** | קבוצת רשתות (Subnets) עם קישוריות **מהירה ואמינה** (LAN) ביניהן |
| **Subnet** | טווח IP שממופה ל-Site — כך AD יודע "איפה" נמצא כל מחשב |
| **Site Link** | חיבור לוגי בין שני Sites, עם עלות (Cost), תדירות רפליקציה ולוח זמנים |

## למה Sites משנים? שתי סיבות:

1. **מיקום שירותים (Service Location):** מחשב בסניף חיפה יאותת מול DC בחיפה — לא מול DC בניו-יורק דרך VPN איטי. DNS מחזיר את ה-DC של ה-Site המקומי לפי ה-Subnet של הלקוח.
2. **שליטה ברפליקציה:** בתוך Site — רפליקציה מהירה (שניות). בין Sites — דחוסה ומתוזמנת (ברירת מחדל: כל 180 דקות, ניתן לשינוי).

</div>

```mermaid
graph LR
    subgraph S1["Site: TelAviv (10.1.0.0/16)"]
        DC1["DC1"] <-->|"רפליקציה תוך-אתרית: שניות"| DC2["DC2"]
    end
    subgraph S2["Site: Haifa (10.2.0.0/16)"]
        DC3["DC3"]
    end
    DC2 <-->|"Site Link: מתוזמן ודחוס"| DC3
```

<div dir="rtl" align="right">

> 🧠 **טריק זיכרון:** לוגי = "מי שייך למי" (ארגונומיה). פיזי = "מי קרוב למי" (גיאוגרפיה).

**כלי בדיקה:** `repadmin /replsummary` (מצב רפליקציה), `repadmin /syncall` (סנכרון יזום), `dcdiag` (בריאות DC).

---

# חלק 6 — Organizational Units (OU) 📁

**OU** = תיקייה בתוך הדומיין שמארגנת אובייקטים (משתמשים, מחשבים, קבוצות) לצורך **שני דברים בלבד**:

1. **החלת GPO** — מדיניות מוחלת על OU וכל מה שבתוכו.
2. **האצלת סמכויות (Delegation)** — "צוות ה-Helpdesk רשאי לאפס סיסמאות רק ב-OU של משתמשי תל-אביב".

## שאלת המלכודת מספר 1 בראיונות: OU מול Security Group

| | OU 📁 | Security Group 👥 |
|---|---|---|
| **מטרה** | ארגון + GPO + האצלה | **הרשאות** למשאבים (תיקיות, מדפסות) |
| **אובייקט יכול להיות ב...** | **OU אחד בלבד** (כמו תיקייה) | **הרבה קבוצות** בו-זמנית |
| **מופיע ב-ACL של תיקייה?** | ❌ לא | ✅ כן |
| **GPO חל עליו?** | ✅ כן | ❌ לא (רק Filtering) |

> 🧠 **טריק זיכרון:** OU = **איפה** אתה גר. Group = **למה** יש לך מפתח.

## Container מול OU

`Users` ו-`Computers` המובנים הם **Containers**, לא OUs — **אי אפשר לקשר אליהם GPO**. לכן Best Practice: ליצור מבנה OU ייעודי ולהעביר אליו אובייקטים, ולהפנות מחשבים חדשים ישירות אליו עם `redircmp` (ו-`redirusr` למשתמשים).

---

# חלק 7 — Trusts (יחסי אמון) 🤝

**Trust** מאפשר למשתמשים מדומיין אחד לקבל הרשאות למשאבים בדומיין אחר.

## שלושה מאפיינים לכל Trust

| מאפיין | אפשרויות | הסבר |
|---|---|---|
| **כיוון** | One-way / Two-way | ב-One-way: הדומיין ה**סומך** (Trusting) פותח משאבים למשתמשי הדומיין ה**נסמך** (Trusted). "החץ מצביע על מי שסומכים עליו" |
| **טרנזיטיביות** | Transitive / Non-transitive | טרנזיטיבי: אם A↔B ו-B↔C אז A↔C |
| **אופן יצירה** | אוטומטי / ידני | Parent-Child ו-Tree-Root נוצרים לבד |

## סוגי Trusts

| סוג | נוצר | טרנזיטיבי? | מתי משתמשים |
|---|---|---|---|
| **Parent-Child** | אוטומטית | ✅ | בין דומיין אב לילד באותו Tree |
| **Tree-Root** | אוטומטית | ✅ | בין Trees באותו Forest |
| **Forest Trust** | ידנית | ✅ (בתוך שני ה-Forests) | מיזוג חברות — שני ארגונים שלמים |
| **External** | ידנית | ❌ | דומיין בודד ב-Forest זר (או NT ישן) |
| **Shortcut** | ידנית | ✅ | קיצור דרך אימות ב-Forest גדול ועמוק |
| **Realm** | ידנית | לבחירה | מול Kerberos שאינו Windows (Linux/Unix) |

> 🏢 **תרחיש ראיון קלאסי:** "חברה A רכשה את חברה B. משתמשי B צריכים גישה לשרת קבצים של A. מה תקים?"
> תשובה: **Forest Trust** (או External אם צריך דומיין בודד), בכיוון שבו **A סומך על B** (One-way: A trusting, B trusted), ואז מוסיפים את קבוצות B ל-ACL בשרת של A. מוסיפים **SID Filtering** כברירת מחדל לאבטחה.

---

# חלק 8 — FSMO Roles ⭐ (שאלה כמעט מובטחת!)

AD הוא Multi-Master, אבל חמש פעולות רגישות חייבות "בעלים יחיד" כדי למנוע התנגשויות. אלה **FSMO — Flexible Single Master Operations**.

## שני תפקידים ברמת ה-Forest (אחד לכל היער)

| תפקיד | מה הוא עושה | מה קורה כשהוא נופל |
|---|---|---|
| **Schema Master** | היחיד שרשאי לשנות את ה-Schema | כלום ביום-יום; אי אפשר להרחיב Schema (למשל הכנת Exchange) |
| **Domain Naming Master** | מוסיף/מסיר דומיינים ב-Forest | אי אפשר להוסיף/להסיר דומיין |

## שלושה תפקידים ברמת ה-Domain (שלושה לכל דומיין)

| תפקיד | מה הוא עושה | מה קורה כשהוא נופל |
|---|---|---|
| **PDC Emulator** | סנכרון זמן ראשי, מקבל שינויי סיסמה מיידית, נעילות חשבון, תאימות אחורה | **מורגש מהר!** בעיות זמן ⇒ שברי Kerberos, עיכוב בעדכון סיסמאות ונעילות |
| **RID Master** | מחלק בלוקים של RIDs ל-DCs (לבניית SID ייחודי לכל אובייקט חדש) | בטווח קצר כלום; כשנגמר מלאי ה-RIDs — אי אפשר ליצור אובייקטים |
| **Infrastructure Master** | מעדכן הפניות לאובייקטים מדומיינים אחרים (חברות בקבוצות חוצות-דומיין) | בסביבת דומיין יחיד או כשכל ה-DCs הם GC — לא מורגש |

> 🧠 **טריק זיכרון (אנגלית):** **"S**ome **D**omains **P**refer **R**eal **I**nfrastructure" — Schema, Domain Naming, PDC, RID, Infrastructure.

> ⚠️ **כלל קלאסי:** Infrastructure Master לא אמור לשבת על שרת שהוא Global Catalog — **אלא אם** כל ה-DCs הם GC (המצב הנפוץ היום, ואז זה לא משנה). לדעת את הניואנס הזה = נקודות בונוס בראיון.

## פקודות שחובה לדעת בעל-פה

</div>

```powershell
# מי מחזיק את התפקידים?
netdom query fsmo

# העברה מסודרת (שני הצדדים חיים) — Transfer
Move-ADDirectoryServerOperationMasterRole -Identity "DC2" `
  -OperationMasterRole PDCEmulator, RIDMaster

# השתלטות כשהמחזיק מת ולא יחזור — Seize (עם דגל Force)
Move-ADDirectoryServerOperationMasterRole -Identity "DC2" `
  -OperationMasterRole SchemaMaster -Force
```

<div dir="rtl" align="right">

> ⚠️ **חוק ברזל:** אחרי **Seize** — השרת הישן **לעולם לא חוזר לרשת** כמו שהוא. מפרמטים/מבצעים Metadata Cleanup. שני "בעלים" לאותו תפקיד = שחיתות נתונים.

---

# חלק 9 — Global Catalog (GC) 🔍

**Global Catalog** הוא DC שמחזיק, בנוסף לעותק המלא של הדומיין שלו, **עותק חלקי (Partial Attribute Set) של כל האובייקטים בכל ה-Forest**.

**בשביל מה:**

1. **חיפוש חוצה-Forest** — למצוא משתמש מדומיין אחר בלי לפנות ל-DC שלו (פורט 3268, LDAPS: 3269).
2. **Login** — בזמן התחברות צריך לברר חברות ב-**Universal Groups** (שיכולות להכיל חברים מכל ה-Forest). בלי GC זמין — לוגין עלול להיכשל.
3. **UPN Resolution** — כשמתחברים עם `user@corp.com`, ה-GC מאתר לאיזה דומיין המשתמש שייך.
4. **אפליקציות** — Exchange, למשל, תלוי ב-GC באופן קריטי (ה-GAL).

**Best Practice מודרני:** בסביבת דומיין יחיד — **כל DC יהיה GC**. אין כמעט מחיר, ויש הרבה עמידות.

---

# חלק 10 — SYSVOL ו-NETLOGON 📂

| | SYSVOL | NETLOGON |
|---|---|---|
| **מה זה** | תיקייה משותפת על **כל DC** שמכילה את קבצי ה-GPO וסקריפטים | Share שהוא בעצם **תת-תיקייה בתוך SYSVOL** (`SYSVOL\domain\scripts`) |
| **נתיב** | `C:\Windows\SYSVOL\sysvol\<domain>` | `\\domain.com\NETLOGON` |
| **תוכן** | `Policies\{GUID}` — קבצי כל GPO | סקריפטי Logon ישנים (bat/vbs), קבצים שצריכים להיות זמינים לכולם |
| **רפליקציה** | **DFSR** (בעבר FRS — הוחלף) | מרופלק כחלק מ-SYSVOL |

> 💡 **הקשר החשוב לראיון:** ל-GPO יש שני חלקים — ההגדרות "מה להחיל" יושבות ב-AD (מסד הנתונים), אבל **הקבצים עצמם ב-SYSVOL**. אם רפליקציית SYSVOL שבורה (DFSR), משתמשים יקבלו גרסאות GPO שונות תלוי לאיזה DC פנו — תקלה קלאסית של "ה-GPO חל רק על חלק מהמשתמשים".

**בדיקה מהירה:** `dcdiag /test:sysvolcheck /test:advertising` וכן להריץ `gpotool` / להשוות `\\DC1\SYSVOL` מול `\\DC2\SYSVOL`.

---

# 🧪 מעבדה מעשית — בונים דומיין מאפס

**מה צריך:** תחנת עבודה עם 8GB+ RAM, ‏Hyper-V או VMware Workstation/VirtualBox, ‏ISO של Windows Server 2022 (Evaluation חינמי מאתר Microsoft) ו-Windows 11.

### שלב 1 — הכנת השרת

1. צרו VM: ‏2vCPU, ‏4GB RAM, ‏60GB דיסק. התקינו Windows Server 2022 (Desktop Experience).
2. הגדירו **IP סטטי** (למשל `192.168.50.10/24`), ‏DNS מצביע **לעצמו** (`192.168.50.10`).
3. שנו שם מחשב ל-`DC01` והפעילו מחדש:

</div>

```powershell
Rename-Computer -NewName "DC01" -Restart
```

<div dir="rtl" align="right">

### שלב 2 — התקנת AD DS וקידום ל-DC

</div>

```powershell
Install-WindowsFeature AD-Domain-Services -IncludeManagementTools

# יצירת Forest חדש בשם lab.local
Install-ADDSForest -DomainName "lab.local" -DomainNetbiosName "LAB" `
  -InstallDns -SafeModeAdministratorPassword (Read-Host -AsSecureString "DSRM Password")
```

<div dir="rtl" align="right">

> 💡 מה זו סיסמת **DSRM** ששאלו אתכם? ‏Directory Services Restore Mode — משתמש מקומי חירום לשחזור AD כשהדומיין לא זמין. שאלת ראיון בפני עצמה!

### שלב 3 — אימות שהכול תקין

</div>

```powershell
dcdiag                                  # בדיקת בריאות כללית — חפשו "passed"
Get-ADDomain | Select-Object DNSRoot, DomainMode
netdom query fsmo                       # כל 5 התפקידים על DC01
Resolve-DnsName _ldap._tcp.lab.local -Type SRV   # רשומת ה-SRV שמאפשרת ללקוחות למצוא DC
Get-SmbShare                            # ודאו ש-SYSVOL ו-NETLOGON קיימים
```

<div dir="rtl" align="right">

### שלב 4 — צירוף Client לדומיין

1. צרו VM של Windows 11, הגדירו לו **DNS = ‏192.168.50.10** (קריטי!).
2. System → Rename this PC (Advanced) → Domain: ‏`lab.local`.
3. התחברו עם `LAB\Administrator` — ובדקו ב-DC: ‏`Get-ADComputer -Filter *`.

### שלב 5 (רשות, מומלץ!) — DC שני

הקימו `DC02` ‏(192.168.50.11), התקינו AD DS, והפעם `Install-ADDSDomainController -DomainName lab.local`. אחר כך בדקו רפליקציה: `repadmin /replsummary`.

---

# 💬 שאלות ראיון — עם תשובות מלאות

<details><summary><b>1. מה זה Active Directory ולמה צריך אותו?</b></summary>

שירות Directory של Microsoft: מסד נתונים מרכזי של זהויות (משתמשים, מחשבים, קבוצות) המספק אימות מרכזי (Kerberos), הרשאה, ומדיניות מרכזית (GPO). בלעדיו כל מחשב מנוהל לבד (Workgroup) — בלתי אפשרי בקנה מידה ארגוני.
</details>

<details><summary><b>2. מה ההבדל בין Domain, Tree ו-Forest?</b></summary>

Domain — יחידת ניהול עם מסד נתונים ומדיניות משותפים. Tree — דומיינים עם מרחב שמות רציף (corp.com ← il.corp.com). Forest — אוסף Trees עם Schema ו-GC משותפים, והוא **גבול האבטחה** האמיתי.
</details>

<details><summary><b>3. מנה את חמשת תפקידי ה-FSMO וחלק אותם לרמות.</b></summary>

רמת Forest: ‏Schema Master, ‏Domain Naming Master. רמת Domain: ‏PDC Emulator, ‏RID Master, ‏Infrastructure Master.
</details>

<details><summary><b>4. איזה תפקיד FSMO מורגש הכי מהר כשהוא נופל, ולמה?</b></summary>

**PDC Emulator** — הוא מקור הזמן הראשי (סטיית שעון מעל 5 דקות שוברת Kerberos), מקבל עדכוני סיסמה מיידיים ומרכז נעילות חשבון. משתמשים ירגישו בעיות לוגין ונעילות תוך שעות.
</details>

<details><summary><b>5. מה ההבדל בין Transfer ל-Seize של תפקיד FSMO?</b></summary>

Transfer — העברה מסודרת כששני ה-DCs חיים ומתואמים. Seize — השתלטות חד-צדדית כשהמחזיק מת סופית. אחרי Seize, השרת הישן אסור שיחזור לרשת בלי פירמוט + Metadata Cleanup, אחרת שני בעלים לאותו תפקיד ⇒ שחיתות.
</details>

<details><summary><b>6. מה זה Global Catalog ולמה הוא קריטי ללוגין?</b></summary>

DC שמחזיק עותק חלקי של כל אובייקטי ה-Forest (פורט 3268). בזמן לוגין הוא נדרש לבירור חברות ב-Universal Groups ולפענוח UPN — בלי GC זמין, לוגין בסביבה רב-דומיינית עלול להיכשל.
</details>

<details><summary><b>7. מה ההבדל בין OU ל-Security Group?</b></summary>

OU = מיכל ארגוני להחלת GPO והאצלת סמכויות; אובייקט נמצא ב-OU אחד בלבד. Group = ישות הרשאות שמופיעה ב-ACLs; אובייקט יכול להיות בהרבה קבוצות. "OU זה איפה שאתה גר, Group זה למה יש לך מפתח."
</details>

<details><summary><b>8. למה AD תלוי ב-DNS?</b></summary>

לקוחות מאתרים DCs באמצעות רשומות **SRV** ‏(`_ldap._tcp.dc._msdcs.<domain>`) שה-DCs רושמים ב-DNS. ‏DNS שבור ⇒ הלקוח לא מוצא DC ⇒ אין לוגין, אין GPO, אין Join לדומיין.
</details>

<details><summary><b>9. מה זה SYSVOL ומה קורה כשהרפליקציה שלו נשברת?</b></summary>

תיקייה משותפת על כל DC המכילה את קבצי ה-GPO וסקריפטים, מרופלקת ב-DFSR. כשנשברת — DCs מגישים גרסאות GPO שונות: "המדיניות חלה רק על חלק מהמשתמשים", תלוי לאיזה DC פנו.
</details>

<details><summary><b>10. מה זה RODC ומתי תשתמש בו?</b></summary>

Domain Controller לקריאה בלבד שלא שומר סיסמאות כברירת מחדל. מתאים לסניף מרוחק ללא אבטחה פיזית — גניבת השרת לא חושפת את סיסמאות הארגון.
</details>

<details><summary><b>11. מה ההבדל בין Authentication ל-Authorization?</b></summary>

Authentication — "מי אתה?" (אימות זהות, Kerberos/סיסמה). Authorization — "מה מותר לך?" (בדיקת הרשאות מול ACL לפי ה-SIDs והקבוצות שלך).
</details>

<details><summary><b>12. חברה רכשה חברה אחרת — איך תיתן למשתמשי הנרכשת גישה למשאבים? </b></summary>

מקימים **Forest Trust** (ידני, טרנזיטיבי בתוך שני ה-Forests) בכיוון המתאים — הדומיין עם המשאבים סומך (Trusting) על דומיין המשתמשים (Trusted) — ואז מוסיפים קבוצות מהדומיין הנסמך ל-ACLs. שומרים על SID Filtering. בטווח ארוך: מיגרציה עם ADMT או כלי צד-שלישי.
</details>

<details><summary><b>13. מה זה Sites ולמה הם חשובים?</b></summary>

ייצוג המבנה הפיזי: קבוצת Subnets עם קישוריות מהירה. משפיעים על (1) בחירת DC קרוב ללוגין ו-(2) תזמון ודחיסת רפליקציה בין אתרים על קווי WAN.
</details>

<details><summary><b>14. איפה יושב מסד הנתונים של AD ואיך קוראים לקובץ?</b></summary>

`NTDS.dit` בנתיב `C:\Windows\NTDS\` על כל Domain Controller.
</details>

<details><summary><b>15. מה זו סיסמת DSRM?</b></summary>

Directory Services Restore Mode — חשבון Administrator **מקומי** ייעודי שמוגדר בקידום ה-DC, ומשמש לאתחול במצב שחזור כשה-AD עצמו לא זמין (שחזור מסד, תיקונים). חובה לשמור אותה מתועדת ומאובטחת.
</details>

---

# 🔧 תרחישי Troubleshooting

## תרחיש 1: "משתמשים בסניף חיפה מדווחים על לוגין איטי מאוד בבקרים"

<details><summary>פתרון מודרך — לחצו לחשיפה</summary>

1. **השערה ראשונה:** הם מאומתים מול DC מרוחק במקום המקומי. בדיקה מהלקוח: `echo %LOGONSERVER%` או `nltest /dsgetdc:corp.com`.
2. אם ה-DC המוחזר רחוק — כנראה **ה-Subnet של חיפה לא ממופה ל-Site** ב-Active Directory Sites and Services. הלקוח "לא ידוע" ולכן נופל לאיזה DC שהוא.
3. **תיקון:** מוסיפים את `10.2.0.0/16` כ-Subnet המשויך ל-Site חיפה. בדיקה חוזרת עם `nltest`.
4. אם ה-DC כן מקומי — ממשיכים ל-GPO איטיים (`gpresult /h`), ‏DNS איטי, או סקריפטי Logon כבדים.
</details>

## תרחיש 2: "יצרנו משתמש חדש על DC1 — אחרי שעה הוא עדיין לא מצליח להתחבר בסניף אחר"

<details><summary>פתרון מודרך</summary>

1. **השערה:** תקלת רפליקציה — האובייקט לא הגיע ל-DC של הסניף.
2. בדיקה: `repadmin /replsummary` — מחפשים עמודת Fails ו-largest delta חריג.
3. סיבות נפוצות: ‏Site Link עם תזמון שגוי, ‏DNS שבור בין ה-DCs, פורטים חסומים בפיירוול (135 + RPC דינמי, 389, 445, 88), או DC שהיה כבוי מעל Tombstone Lifetime.
4. תיקון נקודתי מיידי: `repadmin /syncall /AdeP` ואימות חוזר.
</details>

## תרחיש 3: "אף משתמש לא מצליח להתחבר הבוקר; אתמול הוחלף שרת ה-DNS"

<details><summary>פתרון מודרך</summary>

1. הקשר זמנים מובהק — הלקוחות כנראה מצביעים ל-DNS שלא מכיל את רשומות ה-SRV של הדומיין.
2. בדיקה מלקוח: `nslookup -type=SRV _ldap._tcp.dc._msdcs.corp.com` — אם נכשל, ‏DNS הלקוח לא מכיר את הדומיין.
3. תיקון: להחזיר את הלקוחות (דרך DHCP Option 006!) ל-DNS הפנימי שמארח את אזור הדומיין, או להגדיר בשרת החדש Conditional Forwarder / העברת האזור.
4. **לקח לראיון:** "לקוחות בדומיין חייבים להצביע אך ורק ל-DNS הפנימי — לעולם לא ל-8.8.8.8 כ-Primary."
</details>

---

# ❌ טעויות נפוצות של מתחילים

| טעות | למה זה רע | מה נכון |
|---|---|---|
| DC יחיד בארגון | נקודת כשל יחידה לכל הארגון | מינימום 2 DCs, רצוי באתרים שונים |
| ‏DNS של לקוחות מצביע ל-ISP/8.8.8.8 | הלקוח לא מוצא את הדומיין | רק DNS פנימי; חיצוני כ-Forwarder בשרת |
| התקנת תוכנות ושירותים נוספים על DC | מגדיל שטח תקיפה ופוגע ביציבות | DC הוא DC (ו-DNS). נקודה. |
| שימוש בחשבון Domain Admin לעבודה יומיומית | פרצת אבטחה עצומה (Credential Theft) | חשבון רגיל + חשבון Admin נפרד (Tiering) |
| כיבוי DC "זמנית" לחודשים | עבר Tombstone ⇒ אסור להחזירו | מעל 60 יום כבוי? פירמוט ו-Metadata Cleanup |
| החזרת DC ישן לרשת אחרי Seize | שני בעלי FSMO ⇒ שחיתות מסד | תמיד פירמוט + ‏cleanup לפני |
| Snapshot/שחזור ישן ל-DC וירטואלי בלי הבנה | USN Rollback — רפליקציה נשברת | גיבוי מודע-AD ‏(System State); ב-2012+‏ יש הגנת VM-Generation ID אבל לא סומכים עליה בעיניים עצומות |

---

# ✅ Best Practices — סיכום מהשטח

1. **שני DCs לפחות**, כל אחד גם DNS וגם GC (בדומיין יחיד).
2. **IP סטטי לכל DC**; ‏DNS ראשי של כל DC מצביע ל-DC אחר, והמשני לעצמו (127.0.0.1) — כך אתחול נקי.
3. **גיבוי System State יומי** ובדיקת שחזור תקופתית — גיבוי שלא שוחזר מעולם אינו גיבוי.
4. ניטור קבוע: ‏`dcdiag` ‏+ ‏`repadmin /replsummary` (אפשר במשימה מתוזמנת ששולחת מייל).
5. תיעוד: מי מחזיק FSMO, סיסמת DSRM בכספת, מפת Sites/Subnets.
6. **מבנה OU לפי ניהול ו-GPO**, לא לפי העתקת התרשים הארגוני בכל מחיר.
7. הרחקת משתמשים מ-Domain Admins — הקבוצה צריכה להיות כמעט ריקה.

---

# 📝 סיכום המודול ב-10 שורות

1. ‏**Role** הופך שרת גנרי לבעל תפקיד; מתקינים גם ב-PowerShell ‏(`Install-WindowsFeature`).
2. ‏**AD DS** = מסד זהויות מרכזי + אימות (Kerberos) + מדיניות (GPO), שוכן ב-**NTDS.dit**.
3. ‏**DC** מאמת, מרפלק ומגיש GPO; לעולם לא נשארים עם אחד.
4. היררכיה לוגית: ‏**Domain ⊂ Tree ⊂ Forest**; ה-Forest הוא גבול האבטחה.
5. ‏**Sites/Subnets** = המבנה הפיזי; שולט בבחירת DC וברפליקציה בין אתרים.
6. ‏**OU** לארגון/GPO/האצלה; ‏**Group** להרשאות. לא מתבלבלים.
7. ‏**Trusts** מחברים דומיינים; מיזוג חברות = ‏Forest Trust.
8. ‏**FSMO** = ‏5 סולנים: ‏Schema, ‏Domain Naming (יער) + ‏PDC, ‏RID, ‏Infrastructure (דומיין). ‏PDC מורגש ראשון.
9. ‏**GC** (פורט 3268) נחוץ ללוגין (Universal Groups, ‏UPN) ולחיפוש חוצה-Forest.
10. ‏**SYSVOL** (ב-DFSR) מחזיק את קבצי ה-GPO; ‏AD לא נושם בלי **DNS** ‏(רשומות SRV).

---

# 🎯 חידון סיום — 10 שאלות

ענו לעצמכם ואז פתחו את התשובה. ‏80%+ = מוכנים למודול 2.

<details><summary><b>ש-1.</b> איזה קובץ הוא מסד הנתונים של AD ומה הנתיב שלו?</summary>

‏`NTDS.dit`, בנתיב `C:\Windows\NTDS\`.
</details>

<details><summary><b>ש-2.</b> כמה תפקידי FSMO יהיו ב-Forest עם 3 דומיינים?</summary>

‏**11**: ‏2 ברמת ה-Forest + ‏3×3 ברמת הדומיין.
</details>

<details><summary><b>ש-3.</b> לקוח לא מוצא Domain Controller. איזו רשומת DNS תבדוק ובאיזו פקודה?</summary>

רשומת **SRV**: ‏`nslookup -type=SRV _ldap._tcp.dc._msdcs.corp.com`.
</details>

<details><summary><b>ש-4.</b> באיזה פורט מאזין ה-Global Catalog?</summary>

‏**3268** ‏(LDAP GC), ‏3269 מוצפן (LDAPS GC).
</details>

<details><summary><b>ש-5.</b> משתמש יכול להיות בכמה OUs בו-זמנית? ובכמה קבוצות?</summary>

‏OU **אחד** בלבד; קבוצות — **רבות** ללא הגבלה מעשית.
</details>

<details><summary><b>ש-6.</b> ‏DC ראשי נשרף ולא ישוחזר. איך מעבירים ממנו את תפקידי ה-FSMO?</summary>

‏**Seize** ‏(`Move-ADDirectoryServerOperationMasterRole ... -Force`), ואז Metadata Cleanup לשרת המת. הוא לא חוזר לרשת לעולם ללא פירמוט.
</details>

<details><summary><b>ש-7.</b> שעון של תחנה סוטה ב-7 דקות מה-DC. מה יישבר ולמה?</summary>

‏**Kerberos** — סובלנות ברירת המחדל היא 5 דקות; מעבר לכך כרטיסים נדחים ⇒ כשלי אימות. מקור הזמן: ‏PDC Emulator.
</details>

<details><summary><b>ש-8.</b> מה ההבדל בין External Trust ל-Forest Trust?</summary>

‏External — לדומיין בודד, לא טרנזיטיבי. ‏Forest — בין שני Forests שלמים, טרנזיטיבי בתוכם.
</details>

<details><summary><b>ש-9.</b> למה אי אפשר לקשר GPO ל-Container ‏(כמו CN=Computers)?</summary>

‏Containers מובנים אינם OUs — ‏GPO נקשר רק ל-Site/Domain/OU. לכן מפנים מחשבים חדשים ל-OU עם `redircmp`.
</details>

<details><summary><b>ש-10.</b> אילו שני shares חייבים להופיע על כל DC תקין?</summary>

‏**SYSVOL** ו-**NETLOGON**. היעדרם = תקלת רפליקציה/DFSR או קידום שלא הושלם.
</details>

---

# 🏠 שיעורי בית + תרחיש ארגוני

## שיעורי בית (לפני מודול 2)

1. ✅ להשלים את המעבדה: ‏Forest ‏`lab.local` עם ‏DC01 + לקוח Windows 11 מצורף. **בונוס:** ‏DC02 ורפליקציה ירוקה ב-`repadmin /replsummary`.
2. ✅ להריץ ולשמור צילומי מסך: ‏`dcdiag`, ‏`netdom query fsmo`, רשומת ה-SRV.
3. ✅ לדקלם בעל-פה: ‏5 תפקידי FSMO ומה קורה בנפילת כל אחד.
4. ✅ לצייר על דף (בלי להציץ!) את היררכיית Forest→Tree→Domain ואת ההבדל OU/Group.

## 🏢 תרחיש אמיתי לפתרון (כתבו תשובה מסודרת!)

> אתם מצטרפים כ-SysAdmin לחברת "נועם ייבוא" — ‏120 עובדים, משרד ראשי בראשון-לציון וסניף בבאר-שבע (קו VPN איטי). מצאתם: ‏**DC יחיד** (גם DNS, גם DHCP, גם שרת קבצים, גם מצלמות אבטחה 😱) במשרד הראשי; עובדי באר-שבע מתלוננים על "כניסה איטית בבקרים"; אין גיבוי ל-AD; כל אנשי ה-IT עובדים יום-יום עם Domain Admin.
>
> **המשימה:** כתבו תוכנית פעולה מסודרת ב-5–8 צעדים לפי סדר עדיפויות: מה מסוכן ביותר? מה תתקנו קודם? איזה שרת תוסיפו ואיפה? איך תפתרו את איטיות הבוקר בבאר-שבע? ‏(רמזים: ‏DC שני, ‏Sites & Subnets, הפרדת תפקידים, גיבוי System State, ‏Tiering של חשבונות.)

כשסיימתם — כתבו לי את התשובה ואתן עליה משוב, ואז נמשיך ל**מודול 2: ניהול Active Directory לעומק** ‏(משתמשים, קבוצות, האצלה, ‏Attribute Editor וכל ה-LDAP Attributes החשובים).

</div>
