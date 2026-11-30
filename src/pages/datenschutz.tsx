import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import ObfuscatedEmail from '@site/src/components/ObfuscatedEmail';

export default function Datenschutz(): React.JSX.Element {
  return (
    <Layout
      title="Datenschutzerklärung"
      description="Datenschutzerklärung für docs.torq-app.tech, die offizielle Dokumentation von torq.">
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="torq-legal">
        <h1>Datenschutzerklärung</h1>

        <h2>1. Verantwortlicher</h2>
        <p>
          Marek Beckmann
          <br />
          Nürburgstr. 15
          <br />
          68167 Mannheim
          <br />
          Deutschland
          <br />
          E-Mail: <ObfuscatedEmail />
        </p>
        <p>Diese Datenschutzerklärung gilt für das Dokumentations-Wiki unter docs.torq-app.tech.</p>

        <h2>2. Überblick</h2>
        <p>
          Diese Website setzt keine Cookies, nutzt kein Tracking und keine Analyse-Werkzeuge und
          lädt nichts von Dritten nach: Schriften, Bilder, Suchindex und Skripte kommen alle vom
          eigenen Server. Es gibt keine Formulare und keine Benutzerkonten.
        </p>

        <h2>3. Hosting dieser Website (Cloudflare Pages)</h2>
        <p>
          Diese Website ist eine statische Website bei Cloudflare Pages. Anbieter ist die Cloudflare,
          Inc., 101 Townsend St, San Francisco, CA 94107, USA.
        </p>
        <ul>
          <li>
            <strong>Was verarbeitet wird:</strong> Beim Aufruf verarbeitet Cloudflare
            Verbindungsdaten: IP-Adresse, Zeitpunkt, aufgerufene URL und den User-Agent Ihres
            Browsers. Das ist nötig, um die Seiten auszuliefern und vor Angriffen zu schützen. Ich
            selbst sehe keine Zugriffsprotokolle und nutze keine Statistik.
          </li>
          <li>
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes
            Interesse ist eine sichere und schnelle Auslieferung der Website.
          </li>
          <li>
            <strong>Empfänger:</strong> Cloudflare als Auftragsverarbeiter. Das Data Processing
            Addendum von Cloudflare ist Teil der Nutzungsbedingungen.
          </li>
          <li>
            <strong>Drittland:</strong> Cloudflare kann Daten in den USA verarbeiten. Die
            Übermittlung stützt sich auf das EU-US Data Privacy Framework, unter dem Cloudflare
            zertifiziert ist (Angemessenheitsbeschluss, Art. 45 DSGVO).
          </li>
          <li>
            <strong>Speicherdauer:</strong> Ich speichere diese Daten nicht. Cloudflare speichert sie
            nur so lange, wie es für Auslieferung und Sicherheit nötig ist.
          </li>
        </ul>
        <p>
          Mehr dazu in der{' '}
          <a href="https://www.cloudflare.com/privacypolicy/">
            Datenschutzerklärung von Cloudflare
          </a>
          .
        </p>

        <h2>4. Lokaler Speicher im Browser</h2>
        <p>
          Diese Website setzt keine Cookies. Wenn Sie zwischen dunklem und hellem Farbschema
          umschalten, speichert Ihr Browser die gewählte Einstellung unter dem Schlüssel{' '}
          <code>theme</code> im lokalen Speicher (<code>localStorage</code>), damit die Darstellung
          beim nächsten Seitenaufruf erhalten bleibt. Ebenso kann die eingeklappte Seitenleiste
          lokal gespeichert werden. Das ist für die ausdrücklich gewünschte Darstellung erforderlich
          (§ 25 Abs. 2 Nr. 2 TDDDG); Sie können Website-Daten jederzeit in Ihrem Browser löschen.
        </p>

        <h2>5. Kontakt per E-Mail</h2>
        <p>
          Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre Adresse und den Inhalt der
          Nachricht, um Ihr Anliegen zu beantworten.
        </p>
        <ul>
          <li>
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO, wenn es um einen Vertrag
            oder dessen Anbahnung geht, sonst Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an
            der Beantwortung von Anfragen).
          </li>
          <li>
            <strong>Empfänger:</strong> E-Mails an Adressen unter torq-app.tech leitet Cloudflare
            Email Routing (siehe Abschnitt 3) an mein persönliches Postfach weiter. Cloudflare
            verarbeitet die Nachricht dabei nur zur Weiterleitung.
          </li>
          <li>
            <strong>Speicherdauer:</strong> bis Ihr Anliegen erledigt ist, sofern keine gesetzliche
            Aufbewahrungspflicht besteht.
          </li>
        </ul>

        <h2>6. Links zu externen Angeboten</h2>
        <p>
          Diese Website verlinkt unter anderem auf GitHub (GitHub, Inc., USA) sowie auf die
          Hauptwebsite (<code>www.torq-app.tech</code>) und die öffentliche Demo (
          <code>demo.torq-app.tech</code>). Es sind einfache Links; nichts von Dritten ist
          eingebettet. Erst wenn Sie einen Link anklicken, verlassen Sie diese Website. Für GitHub
          gilt die{' '}
          <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">
            Datenschutzerklärung von GitHub
          </a>
          .
        </p>

        <h2>7. Ihre Rechte</h2>
        <p>
          Sie haben gegenüber mir folgende Rechte hinsichtlich der Sie betreffenden
          personenbezogenen Daten:
        </p>
        <ul>
          <li>Auskunft (Art. 15 DSGVO)</li>
          <li>Berichtigung (Art. 16 DSGVO)</li>
          <li>Löschung (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        </ul>
        <h3>Widerspruchsrecht (Art. 21 DSGVO)</h3>
        <p>
          <strong>
            Soweit ich Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeite, können Sie
            dieser Verarbeitung jederzeit aus Gründen widersprechen, die sich aus Ihrer besonderen
            Situation ergeben. Ich verarbeite die Daten dann nicht mehr, es sei denn, ich kann
            zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und Freiheiten
            überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder
            Verteidigung von Rechtsansprüchen.
          </strong>
        </p>
        <p>Für alle Anfragen genügt eine formlose E-Mail an die oben genannte Adresse.</p>
        <h3>Beschwerderecht (Art. 77 DSGVO)</h3>
        <p>
          Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Für mich zuständig ist:
          Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg,
          Lautenschlagerstraße 20, 70173 Stuttgart,{' '}
          <a href="https://www.baden-wuerttemberg.datenschutz.de">
            www.baden-wuerttemberg.datenschutz.de
          </a>
          .
        </p>

        <h2>8. Keine automatisierte Entscheidung, keine Pflicht zur Bereitstellung</h2>
        <p>
          Es findet keine automatisierte Entscheidungsfindung einschließlich Profiling statt (Art.
          22 DSGVO). Sie sind weder gesetzlich noch vertraglich verpflichtet, mir personenbezogene
          Daten bereitzustellen. Ohne die Verbindungsdaten kann die Website allerdings nicht
          ausgeliefert werden.
        </p>

        <h2>9. Stand</h2>
        <p>November 2026</p>
      </main>
    </Layout>
  );
}
