import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ObfuscatedEmail from '@site/src/components/ObfuscatedEmail';

export default function Impressum(): React.JSX.Element {
  return (
    <Layout
      title="Impressum"
      description="Impressum für docs.torq-app.tech, die offizielle Dokumentation von torq.">
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="torq-legal">
        <h1>Impressum</h1>

        <h2>Angaben gemäß § 5 DDG und § 18 Abs. 1 MStV</h2>
        <p>
          Marek Beckmann
          <br />
          Nürburgstr. 15
          <br />
          68167 Mannheim
          <br />
          Deutschland
        </p>

        <h2>Kontakt</h2>
        <p>
          E-Mail: <ObfuscatedEmail />
        </p>

        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>Marek Beckmann, Anschrift wie oben</p>

        <h2>Geltungsbereich</h2>
        <p>
          Dieses Impressum gilt für das Dokumentations-Wiki unter{' '}
          <Link to="/">docs.torq-app.tech</Link>. Das Impressum für die Hauptwebsite und die
          öffentliche Demo finden Sie unter{' '}
          <a href="https://www.torq-app.tech/impressum">www.torq-app.tech/impressum</a>.
        </p>

        <h2>Hinweis</h2>
        <p>
          torq ist ein privates, nicht kommerzielles Open-Source-Projekt. Es gibt keine
          Gewinnerzielungsabsicht und keine Verbindung zu einem Unternehmen.
        </p>

        <h2>Haftung für Inhalte</h2>
        <p>
          Als Diensteanbieter bin ich gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach
          den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG bin ich als Diensteanbieter
          jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
          überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
          hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach
          den allgemeinen Gesetzen bleiben hiervon unberührt. Sobald mir eine konkrete
          Rechtsverletzung bekannt wird, entferne ich die betreffenden Inhalte umgehend.
        </p>

        <h2>Haftung für Links</h2>
        <p>
          Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen
          Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
          Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der
          Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren nicht
          erkennbar. Wird mir eine Rechtsverletzung bekannt, entferne ich den betreffenden Link
          umgehend.
        </p>

        <h2>Urheberrecht</h2>
        <p>
          Der Quellcode von torq und dieses Dokumentations-Wikis steht unter der{' '}
          <a href="https://github.com/app-torq/torq-wiki/blob/main/LICENSE">MIT-Lizenz</a>, der in
          torq mitgelieferte Fahrzeugkatalog unter der ODbL 1.0 (Details im{' '}
          <a href="https://github.com/app-torq/torq">torq-Repository</a>). Teile der Dokumentation
          werden mit KI-Unterstützung erstellt und gepflegt.
        </p>
      </main>
    </Layout>
  );
}
