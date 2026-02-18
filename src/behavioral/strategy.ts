export class RoadRoute { buildRoute(a: string, b: string) { console.log(`Маршрут по дорозі від ${a} до ${b}`); } }
export class PublicTransportRoute { buildRoute(a: string, b: string) { console.log(`Маршрут автобусом від ${a} до ${b}`); } }
export class Navigator {
    constructor(private strategy: any) {}
    setStrategy(s: any) { this.strategy = s; }
    build(a: string, b: string) { this.strategy.buildRoute(a, b); }
}