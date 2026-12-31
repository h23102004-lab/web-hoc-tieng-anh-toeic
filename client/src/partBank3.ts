// Ngân hàng đợt 3 đã gắn audio: Part 1 +36, Part 2 +60, Part 3 +18 hội thoại,
// Part 4 +16 bài nói, Part 5 +50, Part 6 +13 đoạn, Part 7 +10 đoạn.
import type { PartGroup } from "./data";
import { BANK3_PART1, BANK3_PART2, BANK3_PART3, BANK3_PART4, BANK3_PART5, BANK3_PART6, BANK3_PART7, type RawGroup } from "./partBank3Data";
import p1y1 from "./assets/p1y1.mp3";
import p1y2 from "./assets/p1y2.mp3";
import p1y3 from "./assets/p1y3.mp3";
import p1y4 from "./assets/p1y4.mp3";
import p1y5 from "./assets/p1y5.mp3";
import p1y6 from "./assets/p1y6.mp3";
import p1y7 from "./assets/p1y7.mp3";
import p1y8 from "./assets/p1y8.mp3";
import p1y9 from "./assets/p1y9.mp3";
import p1y10 from "./assets/p1y10.mp3";
import p1y11 from "./assets/p1y11.mp3";
import p1y12 from "./assets/p1y12.mp3";
import p1y13 from "./assets/p1y13.mp3";
import p1y14 from "./assets/p1y14.mp3";
import p1y15 from "./assets/p1y15.mp3";
import p1y16 from "./assets/p1y16.mp3";
import p1y17 from "./assets/p1y17.mp3";
import p1y18 from "./assets/p1y18.mp3";
import p1y19 from "./assets/p1y19.mp3";
import p1y20 from "./assets/p1y20.mp3";
import p1y21 from "./assets/p1y21.mp3";
import p1y22 from "./assets/p1y22.mp3";
import p1y23 from "./assets/p1y23.mp3";
import p1y24 from "./assets/p1y24.mp3";
import p1y25 from "./assets/p1y25.mp3";
import p1y26 from "./assets/p1y26.mp3";
import p1y27 from "./assets/p1y27.mp3";
import p1y28 from "./assets/p1y28.mp3";
import p1y29 from "./assets/p1y29.mp3";
import p1y30 from "./assets/p1y30.mp3";
import p1y31 from "./assets/p1y31.mp3";
import p1y32 from "./assets/p1y32.mp3";
import p1y33 from "./assets/p1y33.mp3";
import p1y34 from "./assets/p1y34.mp3";
import p1y35 from "./assets/p1y35.mp3";
import p1y36 from "./assets/p1y36.mp3";
import p2y1 from "./assets/p2y1.mp3";
import p2y2 from "./assets/p2y2.mp3";
import p2y3 from "./assets/p2y3.mp3";
import p2y4 from "./assets/p2y4.mp3";
import p2y5 from "./assets/p2y5.mp3";
import p2y6 from "./assets/p2y6.mp3";
import p2y7 from "./assets/p2y7.mp3";
import p2y8 from "./assets/p2y8.mp3";
import p2y9 from "./assets/p2y9.mp3";
import p2y10 from "./assets/p2y10.mp3";
import p2y11 from "./assets/p2y11.mp3";
import p2y12 from "./assets/p2y12.mp3";
import p2y13 from "./assets/p2y13.mp3";
import p2y14 from "./assets/p2y14.mp3";
import p2y15 from "./assets/p2y15.mp3";
import p2y16 from "./assets/p2y16.mp3";
import p2y17 from "./assets/p2y17.mp3";
import p2y18 from "./assets/p2y18.mp3";
import p2y19 from "./assets/p2y19.mp3";
import p2y20 from "./assets/p2y20.mp3";
import p2y21 from "./assets/p2y21.mp3";
import p2y22 from "./assets/p2y22.mp3";
import p2y23 from "./assets/p2y23.mp3";
import p2y24 from "./assets/p2y24.mp3";
import p2y25 from "./assets/p2y25.mp3";
import p2y26 from "./assets/p2y26.mp3";
import p2y27 from "./assets/p2y27.mp3";
import p2y28 from "./assets/p2y28.mp3";
import p2y29 from "./assets/p2y29.mp3";
import p2y30 from "./assets/p2y30.mp3";
import p2y31 from "./assets/p2y31.mp3";
import p2y32 from "./assets/p2y32.mp3";
import p2y33 from "./assets/p2y33.mp3";
import p2y34 from "./assets/p2y34.mp3";
import p2y35 from "./assets/p2y35.mp3";
import p2y36 from "./assets/p2y36.mp3";
import p2y37 from "./assets/p2y37.mp3";
import p2y38 from "./assets/p2y38.mp3";
import p2y39 from "./assets/p2y39.mp3";
import p2y40 from "./assets/p2y40.mp3";
import p2y41 from "./assets/p2y41.mp3";
import p2y42 from "./assets/p2y42.mp3";
import p2y43 from "./assets/p2y43.mp3";
import p2y44 from "./assets/p2y44.mp3";
import p2y45 from "./assets/p2y45.mp3";
import p2y46 from "./assets/p2y46.mp3";
import p2y47 from "./assets/p2y47.mp3";
import p2y48 from "./assets/p2y48.mp3";
import p2y49 from "./assets/p2y49.mp3";
import p2y50 from "./assets/p2y50.mp3";
import p2y51 from "./assets/p2y51.mp3";
import p2y52 from "./assets/p2y52.mp3";
import p2y53 from "./assets/p2y53.mp3";
import p2y54 from "./assets/p2y54.mp3";
import p2y55 from "./assets/p2y55.mp3";
import p2y56 from "./assets/p2y56.mp3";
import p2y57 from "./assets/p2y57.mp3";
import p2y58 from "./assets/p2y58.mp3";
import p2y59 from "./assets/p2y59.mp3";
import p2y60 from "./assets/p2y60.mp3";
import p3y1 from "./assets/p3y1.mp3";
import p3y2 from "./assets/p3y2.mp3";
import p3y3 from "./assets/p3y3.mp3";
import p3y4 from "./assets/p3y4.mp3";
import p3y5 from "./assets/p3y5.mp3";
import p3y6 from "./assets/p3y6.mp3";
import p3y7 from "./assets/p3y7.mp3";
import p3y8 from "./assets/p3y8.mp3";
import p3y9 from "./assets/p3y9.mp3";
import p3y10 from "./assets/p3y10.mp3";
import p3y11 from "./assets/p3y11.mp3";
import p3y12 from "./assets/p3y12.mp3";
import p3y13 from "./assets/p3y13.mp3";
import p3y14 from "./assets/p3y14.mp3";
import p3y15 from "./assets/p3y15.mp3";
import p3y16 from "./assets/p3y16.mp3";
import p3y17 from "./assets/p3y17.mp3";
import p3y18 from "./assets/p3y18.mp3";
import p4y1 from "./assets/p4y1.mp3";
import p4y2 from "./assets/p4y2.mp3";
import p4y3 from "./assets/p4y3.mp3";
import p4y4 from "./assets/p4y4.mp3";
import p4y5 from "./assets/p4y5.mp3";
import p4y6 from "./assets/p4y6.mp3";
import p4y7 from "./assets/p4y7.mp3";
import p4y8 from "./assets/p4y8.mp3";
import p4y9 from "./assets/p4y9.mp3";
import p4y10 from "./assets/p4y10.mp3";
import p4y11 from "./assets/p4y11.mp3";
import p4y12 from "./assets/p4y12.mp3";
import p4y13 from "./assets/p4y13.mp3";
import p4y14 from "./assets/p4y14.mp3";
import p4y15 from "./assets/p4y15.mp3";
import p4y16 from "./assets/p4y16.mp3";

const AUDIO: Record<string, string> = {
  p1y1, p1y2, p1y3, p1y4, p1y5, p1y6,
  p1y7, p1y8, p1y9, p1y10, p1y11, p1y12,
  p1y13, p1y14, p1y15, p1y16, p1y17, p1y18,
  p1y19, p1y20, p1y21, p1y22, p1y23, p1y24,
  p1y25, p1y26, p1y27, p1y28, p1y29, p1y30,
  p1y31, p1y32, p1y33, p1y34, p1y35, p1y36,
  p2y1, p2y2, p2y3, p2y4, p2y5, p2y6,
  p2y7, p2y8, p2y9, p2y10, p2y11, p2y12,
  p2y13, p2y14, p2y15, p2y16, p2y17, p2y18,
  p2y19, p2y20, p2y21, p2y22, p2y23, p2y24,
  p2y25, p2y26, p2y27, p2y28, p2y29, p2y30,
  p2y31, p2y32, p2y33, p2y34, p2y35, p2y36,
  p2y37, p2y38, p2y39, p2y40, p2y41, p2y42,
  p2y43, p2y44, p2y45, p2y46, p2y47, p2y48,
  p2y49, p2y50, p2y51, p2y52, p2y53, p2y54,
  p2y55, p2y56, p2y57, p2y58, p2y59, p2y60,
  p3y1, p3y2, p3y3, p3y4, p3y5, p3y6,
  p3y7, p3y8, p3y9, p3y10, p3y11, p3y12,
  p3y13, p3y14, p3y15, p3y16, p3y17, p3y18,
  p4y1, p4y2, p4y3, p4y4, p4y5, p4y6,
  p4y7, p4y8, p4y9, p4y10, p4y11, p4y12,
  p4y13, p4y14, p4y15, p4y16,
};

function withAudio(groups: RawGroup[]): PartGroup[] {
  return groups.map(({ audioName, ...rest }) => ({
    ...rest,
    audio: audioName ? AUDIO[audioName] : undefined,
  }));
}

export const BANK3P_PART1: PartGroup[] = withAudio(BANK3_PART1);
export const BANK3P_PART2: PartGroup[] = withAudio(BANK3_PART2);
export const BANK3P_PART3: PartGroup[] = withAudio(BANK3_PART3);
export const BANK3P_PART4: PartGroup[] = withAudio(BANK3_PART4);
export const BANK3P_PART5: PartGroup[] = withAudio(BANK3_PART5);
export const BANK3P_PART6: PartGroup[] = withAudio(BANK3_PART6);
export const BANK3P_PART7: PartGroup[] = withAudio(BANK3_PART7);
