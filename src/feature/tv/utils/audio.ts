import { Howl } from 'howler';
import tvCall from '../../../assets/sounds/tvCall.mp3';

export const playSound = () => {
    const sound = new Howl({
        src: [tvCall],
        volume: 1.0,
    });
    sound.play();
};
