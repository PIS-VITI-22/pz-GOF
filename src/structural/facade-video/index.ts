/**
 * Патерн: Facade
 * Проблема: Робота з бібліотекою обробки відео (на кшталт FFmpeg) вимагає глибокого розуміння кодеків, аудіодоріжок, бітрейтів та мультиплексування.
 * Анти-приклад: Клієнтський код вручну витягує аудіо, перекодовує відеокадри і зшиває їх назад, стаючи "прибитим" до складної сторонньої бібліотеки.
 */

// Складні класи сторонньої бібліотеки
class VideoFile { constructor(public name: string) {} }
class AudioExtractor { extract(file: VideoFile) { console.log("Витягування аудіодоріжки..."); } }
class VideoCodec { compress(file: VideoFile) { console.log("Стиснення відеоданих (H.264)..."); } }
class Muxer { combine(video: any, audio: any) { console.log("Зшивання відео та аудіо в MP4..."); } }

// Наш зручний Фасад
class VideoConverterFacade {
    public convertToMP4(filename: string): void {
        console.log(`[Фасад] Початок конвертації файлу ${filename}:`);
        const file = new VideoFile(filename);
        const audioExt = new AudioExtractor();
        const codec = new VideoCodec();
        const muxer = new Muxer();

        audioExt.extract(file);
        codec.compress(file);
        muxer.combine(file, "audio_stream");
        console.log(`[Фасад] Конвертацію завершено: ${filename.split('.')[0]}.mp4`);
    }
}

export function testFacadeVideo() {
    console.log("--- Facade (Video Processing) ---");
    const converter = new VideoConverterFacade();
    converter.convertToMP4("holiday_video.avi");
    console.log("");
}