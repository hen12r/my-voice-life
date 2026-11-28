# App Store listing: ready to paste (App Store Connect)
**Nothing here is submitted.** Paste it when the app is ready for review: voice working, privacy policy completed, support URL. Every sentence describes a feature that works today. The voice paragraph is added only once voice is live (rule 7: no fake features).

## Screenshots
`docs/app-store/screenshots/`, iPhone 6.9" (1320 × 2868):
- `01-today`, `02-tasks`, `03-schedule`, `04-notes`;
- `05-today-dark`, `06-schedule-dark`.

They are real app screens with demo data and no personal data. Regenerate them with `npm run ios:screenshots`.

## English (primary or secondary)
| Field | Text | Limit |
|---|---|---|
| Name | My Voice Life | 30 |
| Subtitle | Notes, tasks and reminders | 30 |
| Category | Productivity (secondary: Education) | — |
| Keywords | notes,tasks,reminders,planner,to-do,organizer,agenda,memory,student,school | 100 |

**Promotional text:** Keep notes, tasks, reminders and events in one calm place. Your reminders alert you on your iPhone.

**Description:**
> My Voice Life keeps your notes, tasks, reminders and events together, so nothing slips.
>
> • Today view: what is overdue, what is due today, and your next reminders.
> • Tasks with priorities and due dates.
> • Reminders that alert you on your iPhone, including daily, weekly and monthly ones.
> • Events in your schedule, in your own time zone.
> • Notes and ideas, with search across everything you saved.
> • Light and dark mode, in English and French.
> • Your data is yours: download all of it at any time, or delete your account from the app.
>
> Your notes are stored in your account and synced securely. No ads, no tracking.

**Add only when voice is live:**
> Speak once: My Voice Life turns what you say into proposed tasks, reminders and notes. You review everything before anything is saved. Recordings are processed and then deleted; only the text is kept.

## Français
| Champ | Texte |
|---|---|
| Nom | My Voice Life |
| Sous-titre | Notes, tâches et rappels |
| Mots-clés | notes,tâches,rappels,agenda,organisation,mémoire,école,étudiant,liste,planning |

**Texte promotionnel :** Gardez vos notes, tâches, rappels et événements au même endroit. Vos rappels vous alertent sur votre iPhone.

**Description :**
> My Voice Life réunit vos notes, tâches, rappels et événements, pour ne rien oublier.
>
> • Vue « Aujourd'hui » : ce qui est en retard, ce qui est pour aujourd'hui, et vos prochains rappels.
> • Des tâches avec priorités et échéances.
> • Des rappels qui vous alertent sur votre iPhone, y compris chaque jour, semaine ou mois.
> • Les événements de votre agenda, dans votre fuseau horaire.
> • Des notes et des idées, avec une recherche dans tout ce que vous avez enregistré.
> • Mode clair et sombre, en français et en anglais.
> • Vos données vous appartiennent : téléchargez-les quand vous voulez, ou supprimez votre compte depuis l'app.
>
> Vos notes sont enregistrées dans votre compte et synchronisées de façon sécurisée. Sans publicité, sans pistage.

**À ajouter seulement quand la voix fonctionne :**
> Parlez une fois : My Voice Life transforme ce que vous dites en tâches, rappels et notes proposés. Vous relisez tout avant que quoi que ce soit soit enregistré. L'audio est traité puis supprimé ; seul le texte est conservé.

## App Privacy questionnaire
This matches `ios/App/App/PrivacyInfo.xcprivacy`.
- **Tracking:** No.
- **Data collected, linked to the user, used for App Functionality only:**
  - **Contact info → Email address** (sign-in).
  - **User content → Other user content** (notes, tasks, reminders, events, transcripts).
  - **Audio data:** only once voice is live. Audio is processed and not stored.
- **Not collected:** location, contacts, health, financial info, browsing history, identifiers for advertising, usage analytics.

## Age rating answers
- No objectionable content.
- No unrestricted web access: the app does not browse the web.
- No user-to-user communication.
- Expected result: **4+**. The owner confirms in App Store Connect.

## Notes for the App Review team (fill in the brackets)
> Test account: [email created by the owner for Apple] / [password, entered only in App Store Connect].
> The app has no in-app purchases; subscriptions are not sold in the iOS app.
> Reminders use local notifications scheduled on the device: create a reminder 2 minutes ahead in Schedule to see one.
> Account deletion: Settings → Delete my account.

## Still missing: only the owner can provide these (never invented)
1. **Legal name and contact** for the privacy policy and terms (`src/pages/Legal.tsx` placeholders).
2. **A public privacy-policy URL:** it needs a production domain. Production deployment needs approval.
3. **A support URL** (a page or email the owner chooses).
4. **Voice working** before submission. Without it, the description above stays without the voice paragraph, and the app can still be reviewed as a notes/tasks/reminders app.
5. **The App Review test account.**
