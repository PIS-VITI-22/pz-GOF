class VideoFile { constructor(public name: string) {} }
class AudioMixer { fix() { return "Аудіо виправлено"; } }
class VideoCompressor { compress() { return "Відео стиснуто"; } }
class VedeoDecoder{ decoded() {return "Відео Декодовано"}  }

export class VideoConverterFacade {
    convert(filename: string) {
        console.log(`Facade: Початок конвертації ${filename}...`);
        console.log(new AudioMixer().fix());
        console.log(new VideoCompressor().compress());
        console.log(new VedeoDecoder().decoded());
        console.log("Facade: Конвертація завершена.");
    }
}