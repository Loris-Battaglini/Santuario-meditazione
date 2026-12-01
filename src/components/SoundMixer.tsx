import { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { theme } from "../style/theme";
import { FiBell, FiDroplet } from "react-icons/fi";
import { BsFire, BsCloudLightningRain, BsCloudRain } from "react-icons/bs";
import { LuTreePine } from "react-icons/lu";
import { GiStoneBlock } from "react-icons/gi";
import { PiBirdLight } from "react-icons/pi";
import { FaRegMoon } from "react-icons/fa";
import { useAudioSettings } from "../context/AudioSettingsContext";
// suoni freesound
import fuocoMp3 from "../assets/Freesound/fuoco.mp3";
import ventoForteForestaAereoMp3 from "../assets/Freesound/ventoForteForestaAereo.mp3";
import ondaMp3 from "../assets/Freesound/onda.mp3";
import ciotolaMp3 from "../assets/Freesound/ciotola.mp3";
import pioggiaCittaMp3 from "../assets/Freesound/pioggiaCitta.mp3";
import cristalloDiQuarzoMp3 from "../assets/Freesound/cristalloDiQuarzo.mp3";
import uccelliMp3 from "../assets/Freesound/uccelli.mp3";
import tuoniPioggiaMp3 from "../assets/Freesound/tuoniPioggia.mp3";
import grilliMp3 from "../assets/Freesound/grilli.mp3";

const MixerContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  width: 100%;
  max-width: 37.5rem;

  @media (max-width: 40rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
  }

  @media (min-width: 120rem) {
    max-width: min(39vw, 62.5rem);
    gap: clamp(1rem, 1.5vw, 2rem);
  }
`;

const SoundCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-width: 0;
  padding: 1rem;
  border: 0.0625rem solid ${theme.colors.border};
  border-radius: 0.75rem;
  background-color: ${theme.colors.secondary};

  @media (min-width: 120rem) {
    padding: clamp(1.1rem, 1.1vw, 1.75rem);
  }
`;

const IconWrapper = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  height: 2rem;
  font-size: 2rem;

  @media (min-width: 120rem) {
    height: clamp(2rem, 2.5vw, 3rem);
    font-size: clamp(2rem, 2vw, 2.75rem);
  }
`;

const TitleWrapper = styled.div`
  display: grid;
  width: 100%;
  height: 2.4em;
  flex-shrink: 0;
  place-items: center;
  font-family: ${theme.fonts.primary};
  font-size: 1rem;
  margin-top: 0.5rem;
  font-weight: bold;
  line-height: 1.2;
  text-align: center;

  @media (min-width: 120rem) {
    font-size: clamp(1rem, 0.85vw, 1.25rem);
  }
`;

const VolumeSlider = styled.input`
  width: 100%;
  margin-top: 0.5rem;
  cursor: pointer;
`;

const AudioError = styled.p`
  grid-column: 1 / -1;
  color: ${theme.colors.text};
  font-size: 0.9rem;
  text-align: center;
`;

const SOUNDS = [
  {
    id: "grilli",
    title: "Grilli notturni",
    icon: <FaRegMoon />,
    url: grilliMp3,
  },
  {
    id: "pioggiaCitta",
    title: "Pioggia",
    icon: <BsCloudRain />,
    url: pioggiaCittaMp3,
  },
  {
    id: "bell",
    title: "Ciotola Tibetana",
    icon: <FiBell />,
    url: ciotolaMp3,
  },
  {
    id: "wave",
    title: "Onde del mare",
    icon: <FiDroplet />,
    url: ondaMp3,
  },
  {
    id: "fire",
    title: "Crepitio del fuoco",
    icon: <BsFire />,
    url: fuocoMp3,
  },
  {
    id: "forest",
    title: "Vento tra gli alberi",
    icon: <LuTreePine />,
    url: ventoForteForestaAereoMp3,
  },
  {
    id: "quarzo",
    title: "Cristallo di Quarzo",
    icon: <GiStoneBlock />,
    url: cristalloDiQuarzoMp3,
  },
  {
    id: "birds",
    title: "Canto degli uccelli",
    icon: <PiBirdLight />,
    url: uccelliMp3,
  },
  {
    id: "thunder",
    title: "Temporale",
    icon: <BsCloudLightningRain />,
    url: tuoniPioggiaMp3,
  },
];

const DEFAULT_VOLUME = 0.7;
const INITIAL_VOLUMES: Record<string, number> = {
  grilli: 0,
  pioggiaCitta: 0,
  bell: 0,
  wave: 0,
  fire: 0,
  forest: 0,
  quarzo: 0,
  birds: 0,
  thunder: 0,
};

export function SoundMixer() {
  const { masterVolume, isMuted } = useAudioSettings();
  const audioElementsRef = useRef<{ [key: string]: HTMLAudioElement }>({});
  const masterAudioSettingsRef = useRef({ masterVolume, isMuted });

  const [volumes, setVolumes] = useState<Record<string, number>>(() =>
    SOUNDS.reduce<Record<string, number>>((initialVolumes, sound) => {
      initialVolumes[sound.id] =
        INITIAL_VOLUMES[sound.id] ?? DEFAULT_VOLUME;
      return initialVolumes;
    }, {}),
  );
  const [audioError, setAudioError] = useState<string | null>(null);
  const volumesRef = useRef(volumes);

  useEffect(() => {
    masterAudioSettingsRef.current = { masterVolume, isMuted };

    Object.entries(audioElementsRef.current).forEach(([soundId, audio]) => {
      const soundVolume = (volumesRef.current[soundId] ?? 0) / 100;
      audio.volume = soundVolume * (isMuted ? 0 : masterVolume);
    });
  }, [masterVolume, isMuted]);

  useEffect(() => {
    const audioElements = audioElementsRef.current;

    SOUNDS.forEach((sound) => {
      const audio = new Audio();
      audio.preload = "none";
      audio.loop = true;
      audio.volume =
        ((volumesRef.current[sound.id] ?? 0) / 100) *
        (masterAudioSettingsRef.current.isMuted
          ? 0
          : masterAudioSettingsRef.current.masterVolume);
      audioElements[sound.id] = audio;
    });

    return () => {
      Object.values(audioElements).forEach((audio) => {
        audio.pause();
      });
    };
  }, []);

  function handleVolumeChange(
    sound: (typeof SOUNDS)[number],
    value: number,
  ) {
    const soundId = sound.id;
    const nextVolumes = {
      ...volumesRef.current,
      [soundId]: value,
    };
    volumesRef.current = nextVolumes;
    setVolumes(nextVolumes);
    setAudioError(null);

    const audio = audioElementsRef.current[soundId];
    if (!audio) return;

    audio.volume =
      (value / 100) *
      (masterAudioSettingsRef.current.isMuted
        ? 0
        : masterAudioSettingsRef.current.masterVolume);

    if (value > 0 && audio.paused) {
      if (!audio.getAttribute("src")) audio.src = sound.url;

      void audio.play().catch((error: unknown) => {
        console.error(`Unable to play "${sound.title}"`, error);
        setAudioError(
          `Impossibile riprodurre "${sound.title}". Controlla la connessione e riprova.`,
        );
      });
    } else if (value === 0) {
      audio.pause();
    }
  }
  return (
    <MixerContainer>
      {SOUNDS.map((sound) => (
        <SoundCard key={sound.id}>
          <IconWrapper>{sound.icon}</IconWrapper>
          <TitleWrapper>{sound.title}</TitleWrapper>
          <VolumeSlider
            type="range"
            min="0"
            max="100"
            aria-label={`Volume: ${sound.title}`}
            value={volumes[sound.id]}
            onChange={(e) =>
              handleVolumeChange(sound, parseInt(e.target.value, 10))
            }
          />
        </SoundCard>
      ))}
      {audioError && <AudioError role="status">{audioError}</AudioError>}
    </MixerContainer>
  );
}
