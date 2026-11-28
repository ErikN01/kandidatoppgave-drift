# Hjemmeoppgave – Driftsansvarlig, Smart Management AS

Hei, og takk for at du vil gjøre denne oppgaven før andre intervju.

Oppgaven ligner det en driftsansvarlig hos oss gjør i hverdagen: lese logger, finne ut hva som skjedde, automatisere jobben og dokumentere den. Vi er ute etter hvordan du jobber og lærer, ikke etter en perfekt løsning. Det er helt greit om noe av dette er nytt for deg.

## Rammer

- **Tid:** Bruk maks 3 timer. Blir du ikke ferdig, lever det du har og skriv hva som gjenstår.
- **Språk:** Node.js, Python, Bash eller PowerShell. Velg det du er mest komfortabel med.
- **Hjelpemidler:** Google, dokumentasjon og AI-verktøy er lov, akkurat som i jobben. I intervjuet ber vi deg forklare løsningen og gjøre en liten endring sammen med oss, så du må forstå det du leverer.
- **Levering:** Se [Levering](#levering) nederst. Fristen står i e-posten du fikk.

## Filene du får

Last ned [`kandidatoppgave-drift.zip`](kandidatoppgave-drift.zip). Den inneholder denne teksten og loggene:

- `logs/access.log` er et døgn med trafikk mot API-et vårt. Hver linje følger vanlig «combined»-format med responstid i sekunder til slutt (`rt=0.123`).
- `logs/app.log` er applikasjonsloggen fra samme døgn.

Loggene er fiktive, men realistiske. De inneholder også noen linjer som ikke følger formatet.

## Oppgaven

### 1. Loggrapport

Lag et skript som leser `access.log` og skriver ut en rapport som minst viser:

- antall forespørsler totalt, og hvor mange linjer som ikke kunne leses
- antall 4xx- og 5xx-svar per time
- de 10 mest brukte endepunktene (ID-er i URL-en, som `/api/v2/assets/4821`, bør slås sammen til ett endepunkt)
- hvilke perioder som skiller seg ut, og hvorfor

Skriptet skal ikke krasje på linjer det ikke forstår. Formatet på rapporten bestemmer du selv: tekst, Markdown, JSON eller noe annet.

### 2. Kjør det i Docker

Lag en `Dockerfile` slik at rapporten kan kjøres med én kommando, med loggfilen montert inn fra utsiden, for eksempel:

```
docker build -t loggrapport .
docker run --rm -v "$(pwd)/logs:/logs" loggrapport /logs/access.log
```

Har du ikke brukt Docker før, er det nettopp dette vi vil se hvordan du løser.

### 3. README

Skriv en kort `README.md` for løsningen din: hva den gjør, hvordan den kjøres, og hvilke valg eller begrensninger du vil at neste person skal kjenne til.

### 4. Avviksnotat

Noe gikk galt i løpet av døgnet. Bruk begge loggene og skriv et kort avviksnotat (`AVVIK.md`, maks én side) slik du ville gjort det i et ISO 27001-styrt miljø:

- hva som skjedde, med tidslinje
- konsekvens for brukerne
- sannsynlig årsak
- hvilke tiltak du foreslår for at det ikke skal skje igjen

### 5. Refleksjon

Svar kort på tre spørsmål i `REFLEKSJON.md`:

1. Hva i oppgaven var nytt for deg?
2. Hvordan gikk du fram for å lære det?
3. Hva ville du gjort annerledes eller lagt til med mer tid?

### Ekstra (frivillig)

- Ser du noe annet i loggene som en driftsansvarlig bør reagere på? Skriv det gjerne ned.
- Lag en CI-pipeline, for eksempel `.gitlab-ci.yml` eller GitHub Actions, som bygger Docker-imaget.

## Levering

Legg løsningen i ditt eget Git-repo på GitHub eller GitLab, og send oss lenken innen fristen i e-posten. Repoet må være offentlig eller delt med oss. Commit gjerne underveis. Historikken viser hvordan du har jobbet, og det er interessant for oss.

Vil du heller ikke bruke Git, kan du sende en zip-fil med løsningen.

Løsningen skal minst inneholde skriptet, `Dockerfile`, `README.md`, `AVVIK.md` og `REFLEKSJON.md`. Du trenger ikke legge ved loggfilene.

## Hva vi ser etter

At løsningen virker og er lett å forstå, at du finner det viktigste i loggene, og at du dokumenterer og forklarer valgene dine. Hvordan du har lært det du ikke kunne fra før, teller like mye som hva du kunne på forhånd.

Lykke til!
