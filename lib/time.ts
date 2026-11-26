import { party } from "@/config/party";
export type Phase = "before" | "live" | "over";
export const START = new Date(party.start).getTime();
export const END = new Date(party.end).getTime();
export const phaseAt = (now: number): Phase => (now >= END ? "over" : now >= START ? "live" : "before");
