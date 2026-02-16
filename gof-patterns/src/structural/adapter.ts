// Adapter Pattern
// Дозволяє об'єктам з несумісними інтерфейсами працювати разом

// Цільовий інтерфейс (те, що очікує клієнт)
interface MediaPlayer {
  play(fileName: string): void;
}

// Адаптований клас (старий MP3 плеєр)
class Mp3Player {
  playMp3(fileName: string): void {
    console.log(`🎵 Playing MP3 file: ${fileName}`);
  }
}

// Адаптовані класи (нові формати)
class Mp4Player {
  playMp4(fileName: string): void {
    console.log(`🎬 Playing MP4 file: ${fileName}`);
  }
}

class VlcPlayer {
  playVlc(fileName: string): void {
    console.log(`📹 Playing VLC file: ${fileName}`);
  }
}

// Адаптер для MP4
class Mp4Adapter implements MediaPlayer {
  private mp4Player: Mp4Player;

  constructor() {
    this.mp4Player = new Mp4Player();
  }

  play(fileName: string): void {
    this.mp4Player.playMp4(fileName);
  }
}

// Адаптер для VLC
class VlcAdapter implements MediaPlayer {
  private vlcPlayer: VlcPlayer;

  constructor() {
    this.vlcPlayer = new VlcPlayer();
  }

  play(fileName: string): void {
    this.vlcPlayer.playVlc(fileName);
  }
}

// Універсальний аудіо плеєр, що використовує адаптери
class UniversalMediaPlayer implements MediaPlayer {
  play(fileName: string): void {
    const extension = fileName.split(".").pop()?.toLowerCase();

    switch (extension) {
      case "mp3":
        const mp3Player = new Mp3Player();
        mp3Player.playMp3(fileName);
        break;
      case "mp4":
        const mp4Adapter = new Mp4Adapter();
        mp4Adapter.play(fileName);
        break;
      case "vlc":
        const vlcAdapter = new VlcAdapter();
        vlcAdapter.play(fileName);
        break;
      default:
        console.log(`❌ Unsupported format: ${extension}`);
    }
  }
}

// Демонстрація
export function demoAdapter() {
  console.log("\n=== ADAPTER PATTERN ===");
  console.log("Проблема: Потрібно використовувати класи з несумісними інтерфейсами\n");

  const player = new UniversalMediaPlayer();

  console.log("Playing different media formats:");
  player.play("song.mp3");
  player.play("video.mp4");
  player.play("movie.vlc");
  player.play("file.avi");

  console.log("\n✅ Adapter дозволяє різним класам працювати через єдиний інтерфейс");
}