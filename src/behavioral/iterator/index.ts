/**
 * Патерн: Iterator
 * Проблема: Потрібно послідовно обходити елементи складної колекції (дерево, граф, або просто специфічний список), не розкриваючи її внутрішню структуру клієнту.
 * Анти-приклад: Клієнт напряму бере масив `playlist.songs[i]` у циклі `for`. Якщо розробник змінить структуру даних плейлиста на Linked List, клієнтський код зламається.
 */

interface Iterator<T> {
    hasNext(): boolean;
    next(): T | null;
}

interface IterableCollection<T> {
    createIterator(): Iterator<T>;
}

class Song {
    constructor(public title: string, public artist: string) {}
}

// Колекція
class Playlist implements IterableCollection<Song> {
    private songs: Song[] = [];

    addSong(song: Song) { this.songs.push(song); }
    getSongs(): Song[] { return this.songs; } // Внутрішня структура

    createIterator(): Iterator<Song> {
        return new PlaylistIterator(this);
    }
}

// Ітератор
class PlaylistIterator implements Iterator<Song> {
    private collection: Playlist;
    private position: number = 0;

    constructor(collection: Playlist) {
        this.collection = collection;
    }

    hasNext(): boolean {
        return this.position < this.collection.getSongs().length;
    }

    next(): Song | null {
        if (this.hasNext()) {
            return this.collection.getSongs()[this.position++];
        }
        return null;
    }
}

export function testIterator() {
    console.log("--- Iterator ---");
    const rockPlaylist = new Playlist();
    rockPlaylist.addSong(new Song("Bohemian Rhapsody", "Queen"));
    rockPlaylist.addSong(new Song("Stairway to Heaven", "Led Zeppelin"));

    const iterator = rockPlaylist.createIterator();

    console.log("Відтворення плейлиста:");
    while (iterator.hasNext()) {
        const song = iterator.next();
        console.log(`▶ Грає: ${song?.artist} - ${song?.title}`);
    }
    console.log("");
}