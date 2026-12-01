import styled from "styled-components";
import { SoundMixer } from "../components/SoundMixer";
import { BreathingCircle } from "../components/BreathingCircle";
import GoldTree from "../assets/svg/GoldTree.svg";
import { theme } from "../style/theme";

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
`;

const SanctuaryContainer = styled.main`
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  min-height: calc(100vh - 5rem);
  padding: 1.5rem;
  background-color: ${theme.colors.background};
  width: 100%;

  @media (max-width: 40rem) {
    min-height: calc(100vh - 7.5rem);
  }
`;

const ContentSectionCircle = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: min(100%, 37.5rem);
  text-align: center;
`;

const ContentSectionMixer = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: min(100%, 37.5rem);
  text-align: center;
  margin-top: 5rem;

  @media (min-width: 120rem) {
    width: min(39vw, 62.5rem);

    h2 {
      font-size: clamp(1.25rem, 1.5vw, 2rem);
    }
  }
`;

const AudioCredits = styled.details`
  width: 100%;
  padding: 1rem 1.25rem;
  color: ${theme.colors.text};
  text-align: left;
  background-color: ${theme.colors.secondary};
  border: 0.0625rem solid ${theme.colors.border};
  border-radius: 0.75rem;

  summary {
    color: ${theme.colors.accent};
    font-weight: 600;
    cursor: pointer;
  }

  ul {
    display: grid;
    gap: 0.65rem;
    margin: 1rem 0 0;
    padding-left: 1.25rem;
  }

  a {
    color: ${theme.colors.text};
    text-underline-offset: 0.2em;
  }

  a:hover,
  a:focus-visible {
    color: ${theme.colors.accent};
  }
`;

const ContainerGoldTree = styled.img`
  position: fixed;
  z-index: -1;
  right: -9rem;
  bottom: -21rem;
  width: min(50vw, 92rem);
  height: auto;
  opacity: 0.2;
  pointer-events: none;

  @media (min-width: 64.0625rem) and (max-width: 160rem) {
    right: -7rem;
    bottom: -10rem;
    width: min(38vw, 40rem);
  }

  @media (min-width: 47.5625rem) and (max-width: 64rem) {
    right: -2rem;
    bottom: -5rem;
    width: min(40vw, 32rem);
  }

  @media (max-width: 47.5rem) {
    right: -1rem;
    bottom: -3rem;
    width: min(36vw, 15rem);
  }

  @media (min-width: 160rem) {
    left: auto;
    right: -10rem;
    bottom: -10rem;
    width: min(38vw, 40rem);
    transform: none;
  }

  @media (max-width: 40rem) {
    display: none;
  }
`;

const ContainerGoldTreeLeft = styled.img`
  position: fixed;
  z-index: -1;
  left: -9rem;
  bottom: -21rem;
  width: min(50vw, 92rem);
  height: auto;
  opacity: 0.2;
  pointer-events: none;
  transform: scaleX(-1);

  @media (min-width: 64.0625rem) and (max-width: 159.999rem) {
    left: -7rem;
    bottom: -10rem;
    width: min(38vw, 40rem);
  }

  @media (min-width: 160rem) {
    left: -10rem;
    bottom: -10rem;
    width: min(38vw, 40rem);
  }

  @media (min-width: 47.5625rem) and (max-width: 64rem) {
    left: -2rem;
    bottom: -5rem;
    width: min(40vw, 32rem);
  }

  @media (max-width: 47.5rem) {
    left: -1rem;
    bottom: -3rem;
    width: min(36vw, 15rem);
  }

  @media (max-width: 40rem) {
    display: none;
  }
`;

export function Home() {
  return (
    <SanctuaryContainer>
      <Intro>
        <h1>Benvenuto al Santuario</h1>
        <p>
          Lascia fuori il mondo. Ascolta, rallenta e ritrova il ritmo del
          respiro
        </p>
      </Intro>
      <ContentSectionCircle>
        <BreathingCircle />
      </ContentSectionCircle>
      <ContentSectionMixer>
        <h2>Scegli i suoni che accompagnano la tua quiete</h2>
        <SoundMixer />
        <AudioCredits>
          <summary>Crediti audio</summary>
          <ul>
            <li>
              <strong>Grilli notturni</strong> — titolo originale:{" "}
              <cite>DMP010037 CRICKETS TEXAS .wav</cite>; autore:{" "}
              <a
                href="https://freesound.org/people/martypinso/sounds/22604/"
                target="_blank"
                rel="noopener noreferrer"
              >
                martypinso su Freesound
              </a>
              ; licenza non verificata (metadato non mostrato nella pagina
              consultata).
            </li>
            <li>
              <strong>Pioggia</strong> — titolo originale: <cite>rainstorm.aiff</cite>;
              autore:{" "}
              <a
                href="https://freesound.org/people/klangfabrik/sounds/194209/"
                target="_blank"
                rel="noopener noreferrer"
              >
                klangfabrik su Freesound
              </a>{" "}
              ; licenza:{" "}
              <a
                href="https://creativecommons.org/publicdomain/zero/1.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC0
              </a>
            </li>
            <li>
              <strong>Ciotola Tibetana</strong> — titolo originale:{" "}
              <cite>SingingBowl.wav</cite>; autore:{" "}
              <a
                href="https://freesound.org/people/Monkay/sounds/48325/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Monkay su Freesound
              </a>
              ; licenza:{" "}
              <a
                href="https://creativecommons.org/publicdomain/zero/1.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC0
              </a>
            </li>
            <li>
              <strong>Onde del mare</strong> — titolo originale:{" "}
              <cite>Baltic sea Tallinn 21.01 2.wav</cite>; autore:{" "}
              <a
                href="https://freesound.org/people/zavoronok/sounds/670691/"
                target="_blank"
                rel="noopener noreferrer"
              >
                zavoronok su Freesound
              </a>
              ; licenza:{" "}
              <a
                href="https://creativecommons.org/publicdomain/zero/1.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC0
              </a>
            </li>
            <li>
              <strong>Crepitio del fuoco</strong> — titolo originale:{" "}
              <cite>Fireplace.wav</cite>; autore:{" "}
              <a
                href="https://freesound.org/people/inchadney/sounds/83986/"
                target="_blank"
                rel="noopener noreferrer"
              >
                inchadney su Freesound
              </a>
              ; licenza:{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY 4.0
              </a>
            </li>
            <li>
              <strong>Vento tra gli alberi</strong> — titolo originale:{" "}
              <cite>strong wind in the forest.WAV</cite>; autore:{" "}
              <a
                href="https://freesound.org/people/inchadney/sounds/105272/"
                target="_blank"
                rel="noopener noreferrer"
              >
                inchadney su Freesound
              </a>
              ; licenza non verificata (metadato non mostrato nella pagina
              consultata).
            </li>
            <li>
              <strong>Cristallo di Quarzo</strong> — titolo originale:{" "}
              <cite>Quartz crystal singing bowl.wav</cite>; autore:{" "}
              <a
                href="https://freesound.org/people/juskiddink/sounds/129219/"
                target="_blank"
                rel="noopener noreferrer"
              >
                juskiddink su Freesound
              </a>
              ; licenza:{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY 4.0
              </a>
            </li>
            <li>
              <strong>Canto degli uccelli</strong> — titolo originale:{" "}
              <cite>Morning in the country.WAV</cite>; autore:{" "}
              <a
                href="https://freesound.org/people/inchadney/sounds/56611/"
                target="_blank"
                rel="noopener noreferrer"
              >
                inchadney su Freesound
              </a>
              ; licenza:{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY 4.0
              </a>
            </li>
            <li>
              <strong>Temporale</strong> — titolo originale: <cite>Thunder storm</cite>;
              autore:{" "}
              <a
                href="https://freesound.org/people/OroborosNZ/sounds/141251/"
                target="_blank"
                rel="noopener noreferrer"
              >
                OroborosNZ su Freesound
              </a>
              ; licenza non verificata (metadato non mostrato nella pagina
              consultata).
            </li>
            <li>
              <strong>Campana di fine timer</strong> — titolo originale:{" "}
              <cite>Tibetan Singing Bowl (Struck)</cite>; autore:{" "}
              <a
                href="https://freesound.org/people/truthiswithin/sounds/193022/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Truthiswithin su Freesound
              </a>
              ; licenza:{" "}
              <a
                href="https://creativecommons.org/publicdomain/zero/1.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC0
              </a>
            </li>
          </ul>
        </AudioCredits>
      </ContentSectionMixer>
      <ContainerGoldTree src={GoldTree} />
      <ContainerGoldTreeLeft src={GoldTree} />
    </SanctuaryContainer>
  );
}
