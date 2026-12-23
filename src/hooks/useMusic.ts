import { type RefObject, useEffect, useRef, useState } from "react";
import { MUSIC_VOLUME } from "../constants";

interface IMusicExports {
	audioRef: RefObject<HTMLAudioElement | null>;
	isMusicPlaying: boolean;
	onStartMusic: () => void;
	onToggleMusic: () => void;
	onMusicPlay: () => void;
	onMusicPause: () => void;
}

export const useMusic = (): IMusicExports => {
	const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
	const audioRef = useRef<HTMLAudioElement>(null);

	useEffect(() => {
		const audio: HTMLAudioElement | null = audioRef.current;
		return () => audio?.pause();
	}, []);

	const onMusicPlay = (): void => setIsMusicPlaying(true);
	const onMusicPause = (): void => setIsMusicPlaying(false);

	const onStartMusic = (): void => {
		const audio: HTMLAudioElement | null = audioRef.current;
		if (!audio || !audio.paused) return;
		audio.volume = MUSIC_VOLUME;
		void audio.play().catch(() => {
			if (audio.paused) onMusicPause();
		});
	};

	const onToggleMusic = (): void => {
		const audio: HTMLAudioElement | null = audioRef.current;
		if (!audio) return;
		if (audio.paused) {
			onStartMusic();
		} else {
			audio.pause();
		}
	};

	return { audioRef, isMusicPlaying, onStartMusic, onToggleMusic, onMusicPlay, onMusicPause };
};
