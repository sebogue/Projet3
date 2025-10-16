export interface Robot {
    id: number;
    batteryLevel: number;
    state: string;
    position: number[];
    selected: boolean;
    // add other attributes if needed
}
