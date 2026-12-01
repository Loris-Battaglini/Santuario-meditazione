<div align="center">
  <h1>🌿 Santuario</h1>
  <p><strong>Lascia fuori il mondo. Ascolta, rallenta e ritrova il ritmo del respiro.</strong></p>
  <p>Uno spazio digitale dedicato alla meditazione, al respiro e al movimento consapevole.</p>
  <p><a href="https://loris-battaglini.github.io/Santuario-meditazione/"><strong>Visita il sito online →</strong></a></p>
  <p><sub>Pubblicato su GitHub Pages con GitHub Actions</sub></p>
  <p><code>React 19</code> · <code>TypeScript</code> · <code>Vite</code> · <code>React Router</code> · <code>styled-components</code> · <code>React Icons</code></p>
</div>

---

## Un luogo per ritrovare la calma

**Santuario** raccoglie strumenti semplici per concedersi una pausa: un mixer di suoni ambientali, un esercizio visivo di respirazione, un timer per la meditazione e pratiche di movimento con indicazioni e video dimostrativi.

## Anteprima

<table>
  <thead>
    <tr>
      <th align="center">Casa</th>
      <th align="center">Esercizi</th>
      <th align="center">Contatti</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">
        <a href="src/assets/img/readme/casa.png">
          <img src="src/assets/img/readme/casa.png" alt="Schermata della Home con il mixer dei suoni" width="100%" />
        </a>
      </td>
      <td align="center">
        <a href="src/assets/img/readme/esercizi.png">
          <img src="src/assets/img/readme/esercizi.png" alt="Schermata degli esercizi con timer e pratiche" width="100%" />
        </a>
      </td>
      <td align="center">
        <a href="src/assets/img/readme/contatti.png">
          <img src="src/assets/img/readme/contatti.png" alt="Schermata della pagina Contatti" width="100%" />
        </a>
      </td>
    </tr>
  </tbody>
</table>

## Funzionalità

- **Respirazione:** un cerchio animato accompagna visivamente il respiro.
- **Mixer audio:** nove suoni con slider indipendenti, volume generale e controllo mute. I suoni attivati continuano durante la navigazione interna.
- **Timer per la meditazione:** imposta minuti e secondi (da 00:01 fino a 180:59), avvia, metti in pausa, riprendi o azzera la sessione. Il conto alla rovescia usa l'orario reale e il timer continua anche cambiando pagina; lo stato non viene salvato dopo una ricarica.
- **Segnale di fine sessione:** al termine viene riprodotta `campanaTimer.mp3`, con dissolvenza in uscita e durata massima di 7 secondi. Rispetta il volume generale, ma non viene silenziata dal mute del mixer.
- **Pratiche di movimento:** esplora le posizioni con le relative indicazioni e video dimostrativi.
- **Contatti:** il modulo è solo front-end; dopo l'invio mostra l'indirizzo email per scrivere direttamente, senza inviare i dati del modulo.

## Crediti audio

I nove suoni del mixer e il segnale di fine timer provengono da Freesound:

- [Grilli notturni](https://freesound.org/people/martypinso/sounds/22604/) — martypinso
- [Pioggia](https://freesound.org/people/klangfabrik/sounds/194209/) — klangfabrik
- [Ciotola Tibetana](https://freesound.org/people/Monkay/sounds/48325/) — Monkay
- [Onde del mare](https://freesound.org/people/zavoronok/sounds/670691/) — zavoronok
- [Crepitio del fuoco](https://freesound.org/people/inchadney/sounds/83986/) — inchadney
- [Vento tra gli alberi](https://freesound.org/people/inchadney/sounds/105272/) — inchadney
- [Cristallo di Quarzo](https://freesound.org/people/juskiddink/sounds/129219/) — juskiddink
- [Canto degli uccelli](https://freesound.org/people/inchadney/sounds/56611/) — inchadney
- [Temporale](https://freesound.org/people/OroborosNZ/sounds/141251/) — OroborosNZ
- [Campana di fine timer](https://freesound.org/people/truthiswithin/sounds/193022/) — truthiswithin

## Tecnologie

React 19 · TypeScript · Vite · React Router · styled-components · React Icons

## Avvio in locale

Installa le dipendenze e avvia il server di sviluppo:

```bash
npm install
npm run dev
```

Per creare e visualizzare la build di produzione:

```bash
npm run build
npm run preview
```

La build viene generata in `dist/`. La configurazione imposta il percorso base per GitHub Pages e crea `dist/404.html` per supportare le rotte dell'applicazione.
