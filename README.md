# Speak With Impact

Roy’s ₹99 communication masterclass landing page. Its section order follows the supplied webinar reference, with a centered headline, visual and session details above the fold, two proof bands, a three-step framework graphic, bonus cards, an instructor profile, transformation panels, success stories, a focused offer, a two-choice section and FAQ.

## Edit the session

`app/content.js` contains the page copy, session details, registration URL, media links, exercises and testimonials. Roy’s supplied portrait is `public/roy.webp` and appears in his instructor profile. Three generated WebP assets supply the hero, bonus mockups and illustrative scenarios. The success-story section displays those scenarios until testimonial videos are added to `testimonials`.

| Section | Fields |
| --- | --- |
| Date, countdown and schedule | `event.startAt` as an ISO timestamp with offset, `date`, `time`, `duration`, `language`, `platform` |
| Registration | `NEXT_PUBLIC_REGISTRATION_URL`, `event.confirmationDetails`, `event.replayDetails` |
| Instructor and proof | `masterclass`, `ratings`, `mediaCredits`, `organisations` |
| Curriculum and practice | `segments`, `painPoints`, `outcomes`, `framework`, `bonuses`, `practiceExamples` |
| Learner stories | Optional `testimonials` entries with a title, audience, video URL and optional poster |

The event strips display a countdown once a date is set. Set `NEXT_PUBLIC_REGISTRATION_URL` to the client’s HTTPS hosted checkout URL before building. Without a configured URL, the booking button shows “Booking opens soon” and collects no data. Configure private joining details in the provider’s post-payment confirmation.

## Run the page

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
npm run build
```

Open [http://localhost:3000](http://localhost:3000) during development. For Vercel, import the project folder with the Next.js preset.

## Ad variants

Use `?segment=presentation`, `?segment=leadership`, `?segment=growth` or `?segment=interview`. Each variant changes the hero’s supporting sentence and puts the matching audience criterion first. UTM and segment details are present on local browser events emitted as `masterclass:activity`. A production analytics integration has not been enabled.

## Masterclass pop-ups

Set `NEXT_PUBLIC_RECENT_REGISTRANTS` to a comma-separated list of approved first names from confirmed registrations. When names are configured, each ad variant shows registration notices at the bottom-left of the viewport, just above the registration bar. No notice appears when the list is empty. The first pop-up appears after 8 to 14 seconds, with later pop-ups scheduled 22 to 38 seconds apart. Each pop-up lasts seven seconds, with extra time while hovered or focused. The close button hides the pop-ups for the rest of the browser tab’s session.

For client review, open the landing page with `?review=1`. That link rotates 18 fictional first names so the client can review the placement and wording while integrating registration. Share the regular URL with visitors. Once connected, remove `reviewNames` and the review switch from `app/registration-toast.jsx`.
