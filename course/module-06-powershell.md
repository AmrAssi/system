<div dir="rtl" align="right">

# מודול 6 — PowerShell

> רק מה שחייבים לדעת ולזכור. בסוף — משפטי זהב לשינון.

---

## 1. הרעיון: Verb-Noun 🧩

- כל פקודה (Cmdlet) בנויה **פועל-שם**: ‏`Get-Service`, ‏`Set-ADUser`, ‏`New-Item`.
- הפעלים קבועים: ‏**Get** (הצג), ‏**Set** (שנה), ‏**New** (צור), ‏**Remove** (מחק), ‏**Start/Stop**.
- לכן גם פקודה שלא מכירים — אפשר **לנחש**.

> 🧠 **לזכור:** לא זוכר פקודה? נחש: פועל + שם. ‏`Get-` זה תמיד בטוח — רק מציג.

---

## 2. משתנים 📦

- משתנה מתחיל ב-`$`: ‏`$name = "Dana"`.
- משתנה יכול להחזיק **הכול** — טקסט, מספר, ואפילו רשימת אובייקטים שלמה.
- ‏`$users = Get-ADUser -Filter *` — עכשיו `$users` מחזיק את כל המשתמשים.

> 🧠 **לזכור:** ‏`$` = קופסה. שמים בפנים תוצאה ומשתמשים בה אחר כך.

---

## 3. ה-Pipeline — הקסם של PowerShell 🔗

- הסימן `|` מעביר את **התוצאה** של פקודה אחת לפקודה הבאה.
- לא טקסט עובר — **אובייקטים** שלמים עם כל התכונות.
- דוגמה: ‏`Get-Service | Where-Object Status -eq "Stopped"` — רק שירותים עצורים.

> 🧠 **לזכור:** ‏Pipeline = פס ייצור. כל תחנה מקבלת, מסננת ומעבירה הלאה.

---

## 4. איך לומדים לבד: Get-Help ו-Get-Member 🆘

- ‏`Get-Help Get-Service -Examples` — הסבר + דוגמאות מוכנות.
- ‏`Get-Service | Get-Member` — אילו תכונות ופעולות יש לאובייקט.

> 🧠 **לזכור:** בראיון: "אני לא משנן — יש לי ‏Get-Help ו-Get-Member." זו תשובה מנצחת.

---

## 5. פקודות שחייבים להכיר 📋

| פקודה | במשפט אחד |
|---|---|
| `Get-Service` | מציג שירותים ומצבם |
| `Get-Process` | מציג תהליכים רצים (כמו Task Manager) |
| `Get-ADUser` | שולף משתמשים מ-AD |
| `Set-ADUser` | משנה תכונות של משתמש |
| `Get-ADComputer` | שולף מחשבים מ-AD |
| `Import-Csv` | קורא קובץ CSV לאובייקטים |
| `Export-Csv` | שומר תוצאות לקובץ CSV |

> 🧠 **לזכור:** צמד הזהב לראיונות: ‏`Get-ADUser` + ‏`Export-Csv` = דוח משתמשים בשורה אחת.

---

## 6. if ו-foreach בשלוש שורות 🔀

- ‏`if ($x -gt 5) { "גדול" } else { "קטן" }` — תנאי. שימו לב: ‏`-eq`, ‏`-gt`, ‏`-lt` במקום ‏`==`.
- ‏`foreach ($u in $users) { ... }` — מריץ פעולה על כל איבר ברשימה.
- בתוך Pipeline: ‏`ForEach-Object { $_ }` — כאשר `$_` הוא "האיבר הנוכחי".

> 🧠 **לזכור:** ‏`$_` = "מה שעובר עכשיו בצינור".

---

## 7. סקריפט אמיתי: עובד עזב את הארגון 👋

</div>

```powershell
# השבתת משתמש שעזב + העברה ל-OU של מושבתים
$user = "dcohen"

Disable-ADAccount -Identity $user
Get-ADUser $user |
    Move-ADObject -TargetPath "OU=Disabled,DC=lab,DC=local"

# בונוס: דוח כל המשתמשים המושבתים ל-CSV
Get-ADUser -Filter 'Enabled -eq $false' |
    Select-Object Name, SamAccountName |
    Export-Csv C:\disabled.csv -NoTypeInformation -Encoding UTF8
```

<div dir="rtl" align="right">

> 🧠 **לזכור:** את הסקריפט הזה שואלים בראיונות! השבתה ← העברת OU ← דוח.

---

## 💬 שאלות ראיון — תשובה במשפט

<details><summary><b>1. מה המבנה של פקודת PowerShell?</b></summary>

‏Verb-Noun — פועל ושם: ‏`Get-Service`, ‏`Set-ADUser`. הפעלים סטנדרטיים, אז אפשר לנחש פקודות.
</details>

<details><summary><b>2. מה עושה ה-Pipeline (|)?</b></summary>

מעביר אובייקטים שלמים (לא טקסט) מפקודה לפקודה — כל שלב מסנן או מעבד ומעביר הלאה.
</details>

<details><summary><b>3. איך תלמד פקודה שאתה לא מכיר?</b></summary>

‏`Get-Help` עם ‏`-Examples` לדוגמאות, ו-`Get-Member` כדי לראות אילו תכונות יש לאובייקט.
</details>

<details><summary><b>4. איך משביתים משתמש ב-PowerShell?</b></summary>

‏`Disable-ADAccount -Identity username` — ובדרך כלל גם מעבירים ל-OU של מושבתים עם ‏`Move-ADObject`.
</details>

<details><summary><b>5. איך מייצאים את כל המשתמשים לקובץ CSV?</b></summary>

‏`Get-ADUser -Filter * | Select-Object Name | Export-Csv users.csv -NoTypeInformation`.
</details>

<details><summary><b>6. מה ההבדל בין == ל--eq?</b></summary>

ב-PowerShell משווים עם אופרטורים מילוליים: ‏`-eq`, ‏`-ne`, ‏`-gt`, ‏`-lt` — אין ‏`==`.
</details>

<details><summary><b>7. מה זה $_?</b></summary>

האובייקט הנוכחי שעובר ב-Pipeline — "מה שנמצא עכשיו בצינור".
</details>

<details><summary><b>8. למה PowerShell עדיף על CMD?</b></summary>

הוא עובד עם אובייקטים ולא טקסט, יש לו גישה מלאה ל-AD ולמערכת, ואפשר לאוטומט הכול בסקריפטים.
</details>

---

## ❌ 5 טעויות שאסור לעשות

1. להריץ סקריפט עם ‏`Remove-` או ‏`Set-` על כל הדומיין בלי לבדוק קודם עם ‏`Get-` מה ייפגע.
2. לשכוח ‏`-WhatIf` כשמריצים פעולה מסוכנת בפעם הראשונה.
3. להשוות עם ‏`==` במקום ‏`-eq` — שגיאה קלאסית.
4. לשכוח ‏`-NoTypeInformation` ב-`Export-Csv` — ואז השורה הראשונה בקובץ מלוכלכת.
5. לשמור סיסמאות גלויות בתוך סקריפטים.

---

## 🎯 משפטי הזהב — לשנן בעל-פה

1. כל פקודה = **Verb-Noun**. ‏`Get-` תמיד בטוח.
2. ‏`|` מעביר **אובייקטים**, לא טקסט.
3. משתנה = ‏`$`. האיבר הנוכחי בצינור = ‏`$_`.
4. לא זוכר? ‏**Get-Help -Examples** ו-**Get-Member**.
5. השוואות: ‏`-eq`, ‏`-gt`, ‏`-lt` — לא ‏`==`.
6. עובד עזב: ‏`Disable-ADAccount` ← ‏`Move-ADObject`.
7. דוחות: ‏`Get-ADUser | Export-Csv`.
8. פעולה מסוכנת? קודם ‏`-WhatIf`.

---

✅ **סיימת?** עבור ל**אזור התרגול** 🎯 — חידון, שאלות פתוחות וכרטיסיות.

</div>
