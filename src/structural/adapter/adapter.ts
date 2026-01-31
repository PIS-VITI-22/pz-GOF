/**
 * Adapter Pattern
 * 
 * Проблема: Несумісні інтерфейси двох класів не дозволяють їм працювати разом
 * Рішення: Адаптер перетворює інтерфейс одного класу в інтерфейс іншого
 */

// Старий інтерфейс (Legacy code)
export class OldMediaPlayer {
  playMP3(fileName: string): void {
    console.log(`🎵 Відтворення MP3: ${fileName}`);
  }
}

// Новий інтерфейс
export interface ModernMediaPlayer {
  play(format: string, fileName: string): void;
}

// Модерні плеєри
export class AdvancedMediaPlayer implements ModernMediaPlayer {
  playMP4(fileName: string): void {
    console.log(`🎬 Відтворення MP4: ${fileName}`);
  }

  playVLC(fileName: string): void {
    console.log(`📹 Відтворення VLC: ${fileName}`);
  }

  play(format: string, fileName: string): void {
    if (format === "mp4") {
      this.playMP4(fileName);
    } else if (format === "vlc") {
      this.playVLC(fileName);
    }
  }
}

// Адаптер
export class MediaPlayerAdapter implements ModernMediaPlayer {
  private oldPlayer: OldMediaPlayer;

  constructor() {
    this.oldPlayer = new OldMediaPlayer();
  }

  play(format: string, fileName: string): void {
    if (format === "mp3") {
      this.oldPlayer.playMP3(fileName);
    } else if (format === "mp4" || format === "vlc") {
      const advancedPlayer = new AdvancedMediaPlayer();
      advancedPlayer.play(format, fileName);
    } else {
      console.log(`❌ Формат ${format} не підтримується`);
    }
  }
}

// Client - універсальний плеєр
export class UniversalMediaPlayer {
  private player: ModernMediaPlayer;

  constructor() {
    this.player = new MediaPlayerAdapter();
  }

  playMedia(format: string, fileName: string): void {
    console.log(`🎧 Універсальний плеєр запущений`);
    this.player.play(format, fileName);
  }
}
