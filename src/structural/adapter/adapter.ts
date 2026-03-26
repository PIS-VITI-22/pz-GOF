// class OldSystem {
//     specificRequest(): string { return ".metsyS dlO"; }
// }
//
// interface NewSystem { request(): string; }
//
// export class Adapter implements NewSystem {
//     constructor(private oldSystem: OldSystem) {}
//     request(): string {
//         return this.oldSystem.specificRequest().split('').reverse().join('');
//     }
// }


interface MetricSystem{
    getWeightInKilo(): number
    }
class ImperialSystem{
    getWeightInPounds(): number{
        return 150;
        }
    }
export class WeightAdapter implements MetricSystem{
    constructor(private imperialSystem: ImperialSystem) {}
    getWeightInKilo(): number{
        const pounds = this.imperialSystem.getWeightInPounds();
        return pounds * 0.453592
        }
    }