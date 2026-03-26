import { VideoConverterFacade } from '../structural/facade/facade';

console.log("=== FACADE ===");
const converter = new VideoConverterFacade();
converter.convert("movie.mp4");