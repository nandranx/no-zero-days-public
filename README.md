# No Zero Days public pages

This repository contains only the public website, privacy policy, and support resources for No Zero Days. The application source remains in a separate private repository.

The active app copy catalog lives in `copy/en.json`. Both apps merge this remote catalog over a complete bundled English catalog, so a missing file, network outage, malformed response, or omitted key can never leave the interface without readable copy.

`onboardingGraphics` can use an SF Symbol by setting `kind` to `sfSymbol`, or a hosted image by setting it to `remoteImage` and placing the HTTPS image URL in `value`. `onboarding.json` remains only for compatibility with earlier builds.

The site and public catalog are published through the private S3 origin at `https://nozerodays.nandran.com`. Preserve the `copy/en.json` shape and increment `version` when publishing updates.
