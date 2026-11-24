import { Chapter } from "./Chapter";
import { UavRoulette } from "./UavRoulette";

export const PropulsionChapter = () => <Chapter id="propulsion" />;
export const AtrexChapter = () => <Chapter id="atrex" />;
export const DronesChapter = () => <Chapter id="drones" aside={<UavRoulette />} />;
