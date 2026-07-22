<div dir="rtl" align="right">

# מודול 2 — ניהול Active Directory

> העבודה היומיומית של כל SysAdmin: משתמשים, קבוצות, הרשאות ומדיניות. רק העיקר.

---

## 1. יצירת אובייקטים — הלחם והחמאה 👤

- הכלי הגרפי: **Active Directory Users and Computers** ‏(`dsa.msc`).
- יוצרים שם: **Users** ‏(אנשים), **Groups** ‏(הרשאות), **Computers** ‏(תחנות), **OUs** ‏(תיקיות לסדר ול-GPO).
- כלל ברזל: אובייקטים חדשים שמים ב-**OU ייעודי** — לא בקונטיינרים המובנים Users/Computers ‏(עליהם אי אפשר להחיל GPO).

> 🧠 **לזכור:** קונטיינר מובנה ≠ ‏OU. ‏GPO חל רק על OU.

---

## 2. Security מול Distribution 🔐

| | ‏Security 🔐 | ‏Distribution 📧 |
|---|---|---|
| בשביל מה | **הרשאות** (יש לה SID) | רשימות תפוצה למייל בלבד |
| מופיעה ב-ACL? | כן | לא |

- ברירת המחדל בעבודה: כמעט תמיד **Security**.

> 🧠 **לזכור:** ‏Distribution לא יכולה לקבל הרשאות — אין לה SID.

---

## 3. טווחי קבוצות + חוק AGDLP 🌍

| טווח | מי חבר בה | איפה משתמשים בה |
|---|---|---|
| **Global (G)** | משתמשים מהדומיין שלה | בכל היער |
| **Domain Local (DL)** | מכל היער | רק בדומיין שלה (על משאבים) |
| **Universal (U)** | מכל היער | בכל היער (נשמרת ב-GC) |

- **AGDLP:** ‏**A**ccounts ← ‏**G**lobal ← ‏**D**omain **L**ocal ← ‏**P**ermissions.
- כלומר: משתמשים לקבוצה Global (לפי תפקיד) ← אותה מכניסים לקבוצה Domain Local (לפי משאב) ← ועליה נותנים את ההרשאה.

> 🧠 **לזכור:** לעולם לא נותנים הרשאה ישירות למשתמש — תמיד דרך קבוצה.

---

## 4. Delegation — האצלת סמכויות 🤝

- מאפשרת ל-Helpdesk לאפס סיסמאות או לנהל OU מסוים — **בלי** להיות Domain Admin.
- קליק ימני על OU ‏← **Delegate Control** ← בוחרים קבוצה ומשימות.

> 🧠 **לזכור:** עיקרון Least Privilege — כל אחד מקבל בדיוק מה שהוא צריך, ולא גרם יותר.

---

## 5. מדיניות סיסמאות 🔑

- מדיניות הסיסמאות של הדומיין מוגדרת ב-**Default Domain Policy** — אחת לכל הדומיין.
- מגדירים: אורך מינימלי, מורכבות, היסטוריה, תוקף, ונעילה (Lockout).
- צריך מדיניות שונה לקבוצה מסוימת (למשל אדמינים)? **Fine-Grained Password Policy (FGPP)** — מדיניות ממוקדת שמחילים על קבוצה, בלי דומיין נוסף.

> 🧠 **לזכור:** מדיניות סיסמאות רגילה = לכל הדומיין. חריגים = FGPP.

---

## 6. Attribute Editor 🔬

- כרטיסייה שחושפת את **כל השדות (Attributes)** של אובייקט — מעבר למה שהטפסים מציגים.
- כדי לראות אותה: ב-ADUC מפעילים **View ← Advanced Features**.

> 🧠 **לזכור:** אין Attribute Editor? שכחת להדליק Advanced Features.

---

## 7. שדות LDAP שחייבים להכיר 📋

| Attribute | במשפט אחד |
|---|---|
| **sAMAccountName** | שם הכניסה הקצר (הישן): ‏`amr` |
| **userPrincipalName** | שם כניסה מודרני: ‏`amr@corp.com` |
| **displayName** | השם המוצג ברשימות |
| **mail** | כתובת המייל הראשית |
| **proxyAddresses** | כל כתובות המייל הנוספות (Aliases) |
| **memberOf** | באילו קבוצות הוא חבר |
| **manager** | מי המנהל הישיר (לארגון ולאישורים) |
| **department** | המחלקה — שימושי לסינונים ולקבוצות דינמיות |
| **pwdLastSet** | מתי שונתה הסיסמה לאחרונה |
| **lastLogonTimestamp** | הערכת כניסה אחרונה — לאיתור חשבונות רדומים |
| **servicePrincipalName** | ‏SPN — מזהה שירות עבור Kerberos |

> 🧠 **לזכור:** ‏sAMAccountName = ישן וקצר. ‏UPN = נראה כמו מייל, בו מתחברים היום.

---

## 🧪 מעבדה קצרה

</div>

```powershell
# משתמש חדש ישר ל-OU הנכון
New-ADUser -Name "Amr Assi" -SamAccountName amr `
  -UserPrincipalName amr@lab.local -Path "OU=IT,DC=lab,DC=local" -Enabled $true

# קבוצה + צירוף משתמש
New-ADGroup -Name "IT-Team" -GroupScope Global -GroupCategory Security -Path "OU=IT,DC=lab,DC=local"
Add-ADGroupMember -Identity "IT-Team" -Members amr

# מי לא התחבר 90 יום?
Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00 -UsersOnly
```

<div dir="rtl" align="right">

---

## 💬 שאלות ראיון — תשובה במשפט

<details><summary><b>1. מה ההבדל בין Security Group ל-Distribution Group?</b></summary>

‏Security מקבלת הרשאות (יש לה SID); ‏Distribution היא רשימת תפוצה למייל בלבד.
</details>

<details><summary><b>2. הסבר את AGDLP.</b></summary>

משתמשים ← קבוצה Global (תפקיד) ← קבוצה Domain Local (משאב) ← עליה ההרשאה. אף פעם לא ישירות למשתמש.
</details>

<details><summary><b>3. מה ההבדל בין sAMAccountName ל-UPN?</b></summary>

‏sAMAccountName הוא שם הכניסה הקצר הישן; ‏UPN בפורמט מייל ‏(user@domain) — התקן המודרני.
</details>

<details><summary><b>4. איך נותנים ל-Helpdesk לאפס סיסמאות בלי Domain Admin?</b></summary>

‏Delegate Control על ה-OU הרלוונטי — מאצילים רק את המשימה הזו לקבוצת ה-Helpdesk.
</details>

<details><summary><b>5. אפשר שתי מדיניות סיסמאות שונות באותו דומיין?</b></summary>

כן — עם Fine-Grained Password Policy ‏(FGPP) שמחילים על קבוצה ספציפית.
</details>

<details><summary><b>6. איך מאתרים חשבונות שלא התחברו חודשים?</b></summary>

לפי ‏lastLogonTimestamp, או עם ‏`Search-ADAccount -AccountInactive`.
</details>

<details><summary><b>7. למה לא לשים משתמשים בקונטיינר Users המובנה?</b></summary>

כי הוא לא OU — אי אפשר להחיל עליו GPO או להאציל עליו שליטה בצורה מסודרת.
</details>

<details><summary><b>8. מה זה proxyAddresses?</b></summary>

השדה שמחזיק את כל כתובות המייל של האובייקט — הראשית וכל הכינויים (Aliases).
</details>

---

## ❌ 5 טעויות שאסור לעשות

1. לתת הרשאות ישירות למשתמש במקום דרך קבוצה.
2. להשאיר משתמשים חדשים בקונטיינר Users המובנה.
3. למחוק משתמש שעזב מיד — קודם משביתים (Disable), מוחקים אחרי תקופה.
4. לתת ל-Helpdesk הרשאות Domain Admin במקום Delegation.
5. ליצור קבוצת Distribution ולצפות שהיא תעבוד ב-ACL.

---

## 🎯 משפטי הזהב — לשנן בעל-פה

1. ‏**Security** = הרשאות. ‏**Distribution** = מייל בלבד.
2. ‏**AGDLP**: משתמש ← Global ← Domain Local ← הרשאה.
3. הרשאות — **תמיד דרך קבוצה**, אף פעם לא ישירות.
4. ‏**Delegation** על OU במקום עוד Domain Admin.
5. מדיניות סיסמאות לדומיין = ‏Default Domain Policy. חריגים = ‏**FGPP**.
6. ‏**Attribute Editor** נגלה רק עם Advanced Features.
7. ‏**UPN** = ‏user@domain — שם הכניסה המודרני.
8. חשבונות רדומים מאתרים לפי **lastLogonTimestamp**.

---

✅ **סיימת?** עבור ל**אזור התרגול** 🎯 — חידון, שאלות פתוחות וכרטיסיות.

</div>
