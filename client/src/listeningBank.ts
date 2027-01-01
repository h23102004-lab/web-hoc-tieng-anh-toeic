// Bài nghe luyện gốc tự biên soạn (Short Stories/Kids/News/TED-style/IELTS/TOEFL/
// Medical/Random Videos/Numbers/Spelling Names + bổ sung A1/C1/C2 cho Conversations,
// Random Sentences, TOEIC). Nội dung gốc, không chép web mẫu; audio TTS thu sẵn từng part.
// File sinh tự động từ scripts/listening-content*.json bằng scripts/gen-listening-bank.py.
import type { DictationItem } from "./data";
import ln_kids_a1_1_0 from "./assets/ln-kids-a1-1-0.mp3";
import ln_kids_a1_1_1 from "./assets/ln-kids-a1-1-1.mp3";
import ln_kids_a1_1_2 from "./assets/ln-kids-a1-1-2.mp3";
import ln_kids_a1_1_3 from "./assets/ln-kids-a1-1-3.mp3";
import ln_kids_a1_1_4 from "./assets/ln-kids-a1-1-4.mp3";
import ln_kids_a1_1_5 from "./assets/ln-kids-a1-1-5.mp3";
import ln_kids_a1_1_6 from "./assets/ln-kids-a1-1-6.mp3";
import ln_kids_a1_1_7 from "./assets/ln-kids-a1-1-7.mp3";
import ln_kids_a1_2_0 from "./assets/ln-kids-a1-2-0.mp3";
import ln_kids_a1_2_1 from "./assets/ln-kids-a1-2-1.mp3";
import ln_kids_a1_2_2 from "./assets/ln-kids-a1-2-2.mp3";
import ln_kids_a1_2_3 from "./assets/ln-kids-a1-2-3.mp3";
import ln_kids_a1_2_4 from "./assets/ln-kids-a1-2-4.mp3";
import ln_kids_a1_2_5 from "./assets/ln-kids-a1-2-5.mp3";
import ln_kids_a1_2_6 from "./assets/ln-kids-a1-2-6.mp3";
import ln_kids_a1_2_7 from "./assets/ln-kids-a1-2-7.mp3";
import ln_kids_a1_3_0 from "./assets/ln-kids-a1-3-0.mp3";
import ln_kids_a1_3_1 from "./assets/ln-kids-a1-3-1.mp3";
import ln_kids_a1_3_2 from "./assets/ln-kids-a1-3-2.mp3";
import ln_kids_a1_3_3 from "./assets/ln-kids-a1-3-3.mp3";
import ln_kids_a1_3_4 from "./assets/ln-kids-a1-3-4.mp3";
import ln_kids_a1_3_5 from "./assets/ln-kids-a1-3-5.mp3";
import ln_kids_a1_3_6 from "./assets/ln-kids-a1-3-6.mp3";
import ln_kids_a1_3_7 from "./assets/ln-kids-a1-3-7.mp3";
import ln_kids_a2_1_0 from "./assets/ln-kids-a2-1-0.mp3";
import ln_kids_a2_1_1 from "./assets/ln-kids-a2-1-1.mp3";
import ln_kids_a2_1_2 from "./assets/ln-kids-a2-1-2.mp3";
import ln_kids_a2_1_3 from "./assets/ln-kids-a2-1-3.mp3";
import ln_kids_a2_1_4 from "./assets/ln-kids-a2-1-4.mp3";
import ln_kids_a2_1_5 from "./assets/ln-kids-a2-1-5.mp3";
import ln_kids_a2_1_6 from "./assets/ln-kids-a2-1-6.mp3";
import ln_kids_a2_1_7 from "./assets/ln-kids-a2-1-7.mp3";
import ln_kids_a2_2_0 from "./assets/ln-kids-a2-2-0.mp3";
import ln_kids_a2_2_1 from "./assets/ln-kids-a2-2-1.mp3";
import ln_kids_a2_2_2 from "./assets/ln-kids-a2-2-2.mp3";
import ln_kids_a2_2_3 from "./assets/ln-kids-a2-2-3.mp3";
import ln_kids_a2_2_4 from "./assets/ln-kids-a2-2-4.mp3";
import ln_kids_a2_2_5 from "./assets/ln-kids-a2-2-5.mp3";
import ln_kids_a2_2_6 from "./assets/ln-kids-a2-2-6.mp3";
import ln_kids_a2_2_7 from "./assets/ln-kids-a2-2-7.mp3";
import ln_kids_b1_1_0 from "./assets/ln-kids-b1-1-0.mp3";
import ln_kids_b1_1_1 from "./assets/ln-kids-b1-1-1.mp3";
import ln_kids_b1_1_2 from "./assets/ln-kids-b1-1-2.mp3";
import ln_kids_b1_1_3 from "./assets/ln-kids-b1-1-3.mp3";
import ln_kids_b1_1_4 from "./assets/ln-kids-b1-1-4.mp3";
import ln_kids_b1_1_5 from "./assets/ln-kids-b1-1-5.mp3";
import ln_kids_b1_1_6 from "./assets/ln-kids-b1-1-6.mp3";
import ln_kids_b1_1_7 from "./assets/ln-kids-b1-1-7.mp3";
import ln_kids_b2_1_0 from "./assets/ln-kids-b2-1-0.mp3";
import ln_kids_b2_1_1 from "./assets/ln-kids-b2-1-1.mp3";
import ln_kids_b2_1_2 from "./assets/ln-kids-b2-1-2.mp3";
import ln_kids_b2_1_3 from "./assets/ln-kids-b2-1-3.mp3";
import ln_kids_b2_1_4 from "./assets/ln-kids-b2-1-4.mp3";
import ln_kids_b2_1_5 from "./assets/ln-kids-b2-1-5.mp3";
import ln_kids_b2_1_6 from "./assets/ln-kids-b2-1-6.mp3";
import ln_kids_b2_1_7 from "./assets/ln-kids-b2-1-7.mp3";
import ln_kids_c1_1_0 from "./assets/ln-kids-c1-1-0.mp3";
import ln_kids_c1_1_1 from "./assets/ln-kids-c1-1-1.mp3";
import ln_kids_c1_1_2 from "./assets/ln-kids-c1-1-2.mp3";
import ln_kids_c1_1_3 from "./assets/ln-kids-c1-1-3.mp3";
import ln_kids_c1_1_4 from "./assets/ln-kids-c1-1-4.mp3";
import ln_kids_c1_1_5 from "./assets/ln-kids-c1-1-5.mp3";
import ln_kids_c1_1_6 from "./assets/ln-kids-c1-1-6.mp3";
import ln_kids_c1_1_7 from "./assets/ln-kids-c1-1-7.mp3";
import ln_news_a1_1_0 from "./assets/ln-news-a1-1-0.mp3";
import ln_news_a1_1_1 from "./assets/ln-news-a1-1-1.mp3";
import ln_news_a1_1_2 from "./assets/ln-news-a1-1-2.mp3";
import ln_news_a1_1_3 from "./assets/ln-news-a1-1-3.mp3";
import ln_news_a1_1_4 from "./assets/ln-news-a1-1-4.mp3";
import ln_news_a1_1_5 from "./assets/ln-news-a1-1-5.mp3";
import ln_news_a1_1_6 from "./assets/ln-news-a1-1-6.mp3";
import ln_news_a1_1_7 from "./assets/ln-news-a1-1-7.mp3";
import ln_news_a2_1_0 from "./assets/ln-news-a2-1-0.mp3";
import ln_news_a2_1_1 from "./assets/ln-news-a2-1-1.mp3";
import ln_news_a2_1_2 from "./assets/ln-news-a2-1-2.mp3";
import ln_news_a2_1_3 from "./assets/ln-news-a2-1-3.mp3";
import ln_news_a2_1_4 from "./assets/ln-news-a2-1-4.mp3";
import ln_news_a2_1_5 from "./assets/ln-news-a2-1-5.mp3";
import ln_news_a2_1_6 from "./assets/ln-news-a2-1-6.mp3";
import ln_news_a2_1_7 from "./assets/ln-news-a2-1-7.mp3";
import ln_news_b1_1_0 from "./assets/ln-news-b1-1-0.mp3";
import ln_news_b1_1_1 from "./assets/ln-news-b1-1-1.mp3";
import ln_news_b1_1_2 from "./assets/ln-news-b1-1-2.mp3";
import ln_news_b1_1_3 from "./assets/ln-news-b1-1-3.mp3";
import ln_news_b1_1_4 from "./assets/ln-news-b1-1-4.mp3";
import ln_news_b1_1_5 from "./assets/ln-news-b1-1-5.mp3";
import ln_news_b1_1_6 from "./assets/ln-news-b1-1-6.mp3";
import ln_news_b1_1_7 from "./assets/ln-news-b1-1-7.mp3";
import ln_news_b1_2_0 from "./assets/ln-news-b1-2-0.mp3";
import ln_news_b1_2_1 from "./assets/ln-news-b1-2-1.mp3";
import ln_news_b1_2_2 from "./assets/ln-news-b1-2-2.mp3";
import ln_news_b1_2_3 from "./assets/ln-news-b1-2-3.mp3";
import ln_news_b1_2_4 from "./assets/ln-news-b1-2-4.mp3";
import ln_news_b1_2_5 from "./assets/ln-news-b1-2-5.mp3";
import ln_news_b1_2_6 from "./assets/ln-news-b1-2-6.mp3";
import ln_news_b1_2_7 from "./assets/ln-news-b1-2-7.mp3";
import ln_news_b2_1_0 from "./assets/ln-news-b2-1-0.mp3";
import ln_news_b2_1_1 from "./assets/ln-news-b2-1-1.mp3";
import ln_news_b2_1_2 from "./assets/ln-news-b2-1-2.mp3";
import ln_news_b2_1_3 from "./assets/ln-news-b2-1-3.mp3";
import ln_news_b2_1_4 from "./assets/ln-news-b2-1-4.mp3";
import ln_news_b2_1_5 from "./assets/ln-news-b2-1-5.mp3";
import ln_news_b2_1_6 from "./assets/ln-news-b2-1-6.mp3";
import ln_news_b2_1_7 from "./assets/ln-news-b2-1-7.mp3";
import ln_news_b2_2_0 from "./assets/ln-news-b2-2-0.mp3";
import ln_news_b2_2_1 from "./assets/ln-news-b2-2-1.mp3";
import ln_news_b2_2_2 from "./assets/ln-news-b2-2-2.mp3";
import ln_news_b2_2_3 from "./assets/ln-news-b2-2-3.mp3";
import ln_news_b2_2_4 from "./assets/ln-news-b2-2-4.mp3";
import ln_news_b2_2_5 from "./assets/ln-news-b2-2-5.mp3";
import ln_news_b2_2_6 from "./assets/ln-news-b2-2-6.mp3";
import ln_news_b2_2_7 from "./assets/ln-news-b2-2-7.mp3";
import ln_news_c1_1_0 from "./assets/ln-news-c1-1-0.mp3";
import ln_news_c1_1_1 from "./assets/ln-news-c1-1-1.mp3";
import ln_news_c1_1_2 from "./assets/ln-news-c1-1-2.mp3";
import ln_news_c1_1_3 from "./assets/ln-news-c1-1-3.mp3";
import ln_news_c1_1_4 from "./assets/ln-news-c1-1-4.mp3";
import ln_news_c1_1_5 from "./assets/ln-news-c1-1-5.mp3";
import ln_news_c1_1_6 from "./assets/ln-news-c1-1-6.mp3";
import ln_news_c1_1_7 from "./assets/ln-news-c1-1-7.mp3";
import ln_news_c2_1_0 from "./assets/ln-news-c2-1-0.mp3";
import ln_news_c2_1_1 from "./assets/ln-news-c2-1-1.mp3";
import ln_news_c2_1_2 from "./assets/ln-news-c2-1-2.mp3";
import ln_news_c2_1_3 from "./assets/ln-news-c2-1-3.mp3";
import ln_news_c2_1_4 from "./assets/ln-news-c2-1-4.mp3";
import ln_news_c2_1_5 from "./assets/ln-news-c2-1-5.mp3";
import ln_news_c2_1_6 from "./assets/ln-news-c2-1-6.mp3";
import ln_news_c2_1_7 from "./assets/ln-news-c2-1-7.mp3";
import ln_ted_a2_1_0 from "./assets/ln-ted-a2-1-0.mp3";
import ln_ted_a2_1_1 from "./assets/ln-ted-a2-1-1.mp3";
import ln_ted_a2_1_2 from "./assets/ln-ted-a2-1-2.mp3";
import ln_ted_a2_1_3 from "./assets/ln-ted-a2-1-3.mp3";
import ln_ted_a2_1_4 from "./assets/ln-ted-a2-1-4.mp3";
import ln_ted_a2_1_5 from "./assets/ln-ted-a2-1-5.mp3";
import ln_ted_a2_1_6 from "./assets/ln-ted-a2-1-6.mp3";
import ln_ted_a2_1_7 from "./assets/ln-ted-a2-1-7.mp3";
import ln_ted_b1_1_0 from "./assets/ln-ted-b1-1-0.mp3";
import ln_ted_b1_1_1 from "./assets/ln-ted-b1-1-1.mp3";
import ln_ted_b1_1_2 from "./assets/ln-ted-b1-1-2.mp3";
import ln_ted_b1_1_3 from "./assets/ln-ted-b1-1-3.mp3";
import ln_ted_b1_1_4 from "./assets/ln-ted-b1-1-4.mp3";
import ln_ted_b1_1_5 from "./assets/ln-ted-b1-1-5.mp3";
import ln_ted_b1_1_6 from "./assets/ln-ted-b1-1-6.mp3";
import ln_ted_b1_1_7 from "./assets/ln-ted-b1-1-7.mp3";
import ln_ted_b1_2_0 from "./assets/ln-ted-b1-2-0.mp3";
import ln_ted_b1_2_1 from "./assets/ln-ted-b1-2-1.mp3";
import ln_ted_b1_2_2 from "./assets/ln-ted-b1-2-2.mp3";
import ln_ted_b1_2_3 from "./assets/ln-ted-b1-2-3.mp3";
import ln_ted_b1_2_4 from "./assets/ln-ted-b1-2-4.mp3";
import ln_ted_b1_2_5 from "./assets/ln-ted-b1-2-5.mp3";
import ln_ted_b1_2_6 from "./assets/ln-ted-b1-2-6.mp3";
import ln_ted_b1_2_7 from "./assets/ln-ted-b1-2-7.mp3";
import ln_ted_b2_1_0 from "./assets/ln-ted-b2-1-0.mp3";
import ln_ted_b2_1_1 from "./assets/ln-ted-b2-1-1.mp3";
import ln_ted_b2_1_2 from "./assets/ln-ted-b2-1-2.mp3";
import ln_ted_b2_1_3 from "./assets/ln-ted-b2-1-3.mp3";
import ln_ted_b2_1_4 from "./assets/ln-ted-b2-1-4.mp3";
import ln_ted_b2_1_5 from "./assets/ln-ted-b2-1-5.mp3";
import ln_ted_b2_1_6 from "./assets/ln-ted-b2-1-6.mp3";
import ln_ted_b2_1_7 from "./assets/ln-ted-b2-1-7.mp3";
import ln_ted_b2_2_0 from "./assets/ln-ted-b2-2-0.mp3";
import ln_ted_b2_2_1 from "./assets/ln-ted-b2-2-1.mp3";
import ln_ted_b2_2_2 from "./assets/ln-ted-b2-2-2.mp3";
import ln_ted_b2_2_3 from "./assets/ln-ted-b2-2-3.mp3";
import ln_ted_b2_2_4 from "./assets/ln-ted-b2-2-4.mp3";
import ln_ted_b2_2_5 from "./assets/ln-ted-b2-2-5.mp3";
import ln_ted_b2_2_6 from "./assets/ln-ted-b2-2-6.mp3";
import ln_ted_b2_2_7 from "./assets/ln-ted-b2-2-7.mp3";
import ln_ted_c1_1_0 from "./assets/ln-ted-c1-1-0.mp3";
import ln_ted_c1_1_1 from "./assets/ln-ted-c1-1-1.mp3";
import ln_ted_c1_1_2 from "./assets/ln-ted-c1-1-2.mp3";
import ln_ted_c1_1_3 from "./assets/ln-ted-c1-1-3.mp3";
import ln_ted_c1_1_4 from "./assets/ln-ted-c1-1-4.mp3";
import ln_ted_c1_1_5 from "./assets/ln-ted-c1-1-5.mp3";
import ln_ted_c1_1_6 from "./assets/ln-ted-c1-1-6.mp3";
import ln_ted_c1_1_7 from "./assets/ln-ted-c1-1-7.mp3";
import ln_ted_c1_2_0 from "./assets/ln-ted-c1-2-0.mp3";
import ln_ted_c1_2_1 from "./assets/ln-ted-c1-2-1.mp3";
import ln_ted_c1_2_2 from "./assets/ln-ted-c1-2-2.mp3";
import ln_ted_c1_2_3 from "./assets/ln-ted-c1-2-3.mp3";
import ln_ted_c1_2_4 from "./assets/ln-ted-c1-2-4.mp3";
import ln_ted_c1_2_5 from "./assets/ln-ted-c1-2-5.mp3";
import ln_ted_c1_2_6 from "./assets/ln-ted-c1-2-6.mp3";
import ln_ted_c1_2_7 from "./assets/ln-ted-c1-2-7.mp3";
import ln_ted_c2_1_0 from "./assets/ln-ted-c2-1-0.mp3";
import ln_ted_c2_1_1 from "./assets/ln-ted-c2-1-1.mp3";
import ln_ted_c2_1_2 from "./assets/ln-ted-c2-1-2.mp3";
import ln_ted_c2_1_3 from "./assets/ln-ted-c2-1-3.mp3";
import ln_ted_c2_1_4 from "./assets/ln-ted-c2-1-4.mp3";
import ln_ted_c2_1_5 from "./assets/ln-ted-c2-1-5.mp3";
import ln_ted_c2_1_6 from "./assets/ln-ted-c2-1-6.mp3";
import ln_ted_c2_1_7 from "./assets/ln-ted-c2-1-7.mp3";
import ln_ielts_a2_1_0 from "./assets/ln-ielts-a2-1-0.mp3";
import ln_ielts_a2_1_1 from "./assets/ln-ielts-a2-1-1.mp3";
import ln_ielts_a2_1_2 from "./assets/ln-ielts-a2-1-2.mp3";
import ln_ielts_a2_1_3 from "./assets/ln-ielts-a2-1-3.mp3";
import ln_ielts_a2_1_4 from "./assets/ln-ielts-a2-1-4.mp3";
import ln_ielts_a2_1_5 from "./assets/ln-ielts-a2-1-5.mp3";
import ln_ielts_a2_1_6 from "./assets/ln-ielts-a2-1-6.mp3";
import ln_ielts_a2_1_7 from "./assets/ln-ielts-a2-1-7.mp3";
import ln_ielts_a2_1_8 from "./assets/ln-ielts-a2-1-8.mp3";
import ln_ielts_a2_1_9 from "./assets/ln-ielts-a2-1-9.mp3";
import ln_ielts_b1_1_0 from "./assets/ln-ielts-b1-1-0.mp3";
import ln_ielts_b1_1_1 from "./assets/ln-ielts-b1-1-1.mp3";
import ln_ielts_b1_1_2 from "./assets/ln-ielts-b1-1-2.mp3";
import ln_ielts_b1_1_3 from "./assets/ln-ielts-b1-1-3.mp3";
import ln_ielts_b1_1_4 from "./assets/ln-ielts-b1-1-4.mp3";
import ln_ielts_b1_1_5 from "./assets/ln-ielts-b1-1-5.mp3";
import ln_ielts_b1_1_6 from "./assets/ln-ielts-b1-1-6.mp3";
import ln_ielts_b1_1_7 from "./assets/ln-ielts-b1-1-7.mp3";
import ln_ielts_b1_1_8 from "./assets/ln-ielts-b1-1-8.mp3";
import ln_ielts_b1_1_9 from "./assets/ln-ielts-b1-1-9.mp3";
import ln_ielts_b1_2_0 from "./assets/ln-ielts-b1-2-0.mp3";
import ln_ielts_b1_2_1 from "./assets/ln-ielts-b1-2-1.mp3";
import ln_ielts_b1_2_2 from "./assets/ln-ielts-b1-2-2.mp3";
import ln_ielts_b1_2_3 from "./assets/ln-ielts-b1-2-3.mp3";
import ln_ielts_b1_2_4 from "./assets/ln-ielts-b1-2-4.mp3";
import ln_ielts_b1_2_5 from "./assets/ln-ielts-b1-2-5.mp3";
import ln_ielts_b1_2_6 from "./assets/ln-ielts-b1-2-6.mp3";
import ln_ielts_b1_2_7 from "./assets/ln-ielts-b1-2-7.mp3";
import ln_ielts_b1_2_8 from "./assets/ln-ielts-b1-2-8.mp3";
import ln_ielts_b1_2_9 from "./assets/ln-ielts-b1-2-9.mp3";
import ln_ielts_b2_1_0 from "./assets/ln-ielts-b2-1-0.mp3";
import ln_ielts_b2_1_1 from "./assets/ln-ielts-b2-1-1.mp3";
import ln_ielts_b2_1_2 from "./assets/ln-ielts-b2-1-2.mp3";
import ln_ielts_b2_1_3 from "./assets/ln-ielts-b2-1-3.mp3";
import ln_ielts_b2_1_4 from "./assets/ln-ielts-b2-1-4.mp3";
import ln_ielts_b2_1_5 from "./assets/ln-ielts-b2-1-5.mp3";
import ln_ielts_b2_1_6 from "./assets/ln-ielts-b2-1-6.mp3";
import ln_ielts_b2_1_7 from "./assets/ln-ielts-b2-1-7.mp3";
import ln_ielts_b2_1_8 from "./assets/ln-ielts-b2-1-8.mp3";
import ln_ielts_b2_1_9 from "./assets/ln-ielts-b2-1-9.mp3";
import ln_ielts_b2_2_0 from "./assets/ln-ielts-b2-2-0.mp3";
import ln_ielts_b2_2_1 from "./assets/ln-ielts-b2-2-1.mp3";
import ln_ielts_b2_2_2 from "./assets/ln-ielts-b2-2-2.mp3";
import ln_ielts_b2_2_3 from "./assets/ln-ielts-b2-2-3.mp3";
import ln_ielts_b2_2_4 from "./assets/ln-ielts-b2-2-4.mp3";
import ln_ielts_b2_2_5 from "./assets/ln-ielts-b2-2-5.mp3";
import ln_ielts_b2_2_6 from "./assets/ln-ielts-b2-2-6.mp3";
import ln_ielts_b2_2_7 from "./assets/ln-ielts-b2-2-7.mp3";
import ln_ielts_b2_2_8 from "./assets/ln-ielts-b2-2-8.mp3";
import ln_ielts_b2_2_9 from "./assets/ln-ielts-b2-2-9.mp3";
import ln_ielts_c1_1_0 from "./assets/ln-ielts-c1-1-0.mp3";
import ln_ielts_c1_1_1 from "./assets/ln-ielts-c1-1-1.mp3";
import ln_ielts_c1_1_2 from "./assets/ln-ielts-c1-1-2.mp3";
import ln_ielts_c1_1_3 from "./assets/ln-ielts-c1-1-3.mp3";
import ln_ielts_c1_1_4 from "./assets/ln-ielts-c1-1-4.mp3";
import ln_ielts_c1_1_5 from "./assets/ln-ielts-c1-1-5.mp3";
import ln_ielts_c1_1_6 from "./assets/ln-ielts-c1-1-6.mp3";
import ln_ielts_c1_1_7 from "./assets/ln-ielts-c1-1-7.mp3";
import ln_ielts_c1_1_8 from "./assets/ln-ielts-c1-1-8.mp3";
import ln_ielts_c1_1_9 from "./assets/ln-ielts-c1-1-9.mp3";
import ln_ielts_c1_2_0 from "./assets/ln-ielts-c1-2-0.mp3";
import ln_ielts_c1_2_1 from "./assets/ln-ielts-c1-2-1.mp3";
import ln_ielts_c1_2_2 from "./assets/ln-ielts-c1-2-2.mp3";
import ln_ielts_c1_2_3 from "./assets/ln-ielts-c1-2-3.mp3";
import ln_ielts_c1_2_4 from "./assets/ln-ielts-c1-2-4.mp3";
import ln_ielts_c1_2_5 from "./assets/ln-ielts-c1-2-5.mp3";
import ln_ielts_c1_2_6 from "./assets/ln-ielts-c1-2-6.mp3";
import ln_ielts_c1_2_7 from "./assets/ln-ielts-c1-2-7.mp3";
import ln_ielts_c1_2_8 from "./assets/ln-ielts-c1-2-8.mp3";
import ln_ielts_c1_2_9 from "./assets/ln-ielts-c1-2-9.mp3";
import ln_ielts_c2_1_0 from "./assets/ln-ielts-c2-1-0.mp3";
import ln_ielts_c2_1_1 from "./assets/ln-ielts-c2-1-1.mp3";
import ln_ielts_c2_1_2 from "./assets/ln-ielts-c2-1-2.mp3";
import ln_ielts_c2_1_3 from "./assets/ln-ielts-c2-1-3.mp3";
import ln_ielts_c2_1_4 from "./assets/ln-ielts-c2-1-4.mp3";
import ln_ielts_c2_1_5 from "./assets/ln-ielts-c2-1-5.mp3";
import ln_ielts_c2_1_6 from "./assets/ln-ielts-c2-1-6.mp3";
import ln_ielts_c2_1_7 from "./assets/ln-ielts-c2-1-7.mp3";
import ln_ielts_c2_1_8 from "./assets/ln-ielts-c2-1-8.mp3";
import ln_ielts_c2_1_9 from "./assets/ln-ielts-c2-1-9.mp3";
import ln_toefl_a2_1_0 from "./assets/ln-toefl-a2-1-0.mp3";
import ln_toefl_a2_1_1 from "./assets/ln-toefl-a2-1-1.mp3";
import ln_toefl_a2_1_2 from "./assets/ln-toefl-a2-1-2.mp3";
import ln_toefl_a2_1_3 from "./assets/ln-toefl-a2-1-3.mp3";
import ln_toefl_a2_1_4 from "./assets/ln-toefl-a2-1-4.mp3";
import ln_toefl_a2_1_5 from "./assets/ln-toefl-a2-1-5.mp3";
import ln_toefl_a2_1_6 from "./assets/ln-toefl-a2-1-6.mp3";
import ln_toefl_a2_1_7 from "./assets/ln-toefl-a2-1-7.mp3";
import ln_toefl_a2_1_8 from "./assets/ln-toefl-a2-1-8.mp3";
import ln_toefl_a2_1_9 from "./assets/ln-toefl-a2-1-9.mp3";
import ln_toefl_b1_1_0 from "./assets/ln-toefl-b1-1-0.mp3";
import ln_toefl_b1_1_1 from "./assets/ln-toefl-b1-1-1.mp3";
import ln_toefl_b1_1_2 from "./assets/ln-toefl-b1-1-2.mp3";
import ln_toefl_b1_1_3 from "./assets/ln-toefl-b1-1-3.mp3";
import ln_toefl_b1_1_4 from "./assets/ln-toefl-b1-1-4.mp3";
import ln_toefl_b1_1_5 from "./assets/ln-toefl-b1-1-5.mp3";
import ln_toefl_b1_1_6 from "./assets/ln-toefl-b1-1-6.mp3";
import ln_toefl_b1_1_7 from "./assets/ln-toefl-b1-1-7.mp3";
import ln_toefl_b1_1_8 from "./assets/ln-toefl-b1-1-8.mp3";
import ln_toefl_b1_1_9 from "./assets/ln-toefl-b1-1-9.mp3";
import ln_toefl_b1_2_0 from "./assets/ln-toefl-b1-2-0.mp3";
import ln_toefl_b1_2_1 from "./assets/ln-toefl-b1-2-1.mp3";
import ln_toefl_b1_2_2 from "./assets/ln-toefl-b1-2-2.mp3";
import ln_toefl_b1_2_3 from "./assets/ln-toefl-b1-2-3.mp3";
import ln_toefl_b1_2_4 from "./assets/ln-toefl-b1-2-4.mp3";
import ln_toefl_b1_2_5 from "./assets/ln-toefl-b1-2-5.mp3";
import ln_toefl_b1_2_6 from "./assets/ln-toefl-b1-2-6.mp3";
import ln_toefl_b1_2_7 from "./assets/ln-toefl-b1-2-7.mp3";
import ln_toefl_b1_2_8 from "./assets/ln-toefl-b1-2-8.mp3";
import ln_toefl_b1_2_9 from "./assets/ln-toefl-b1-2-9.mp3";
import ln_toefl_b2_1_0 from "./assets/ln-toefl-b2-1-0.mp3";
import ln_toefl_b2_1_1 from "./assets/ln-toefl-b2-1-1.mp3";
import ln_toefl_b2_1_2 from "./assets/ln-toefl-b2-1-2.mp3";
import ln_toefl_b2_1_3 from "./assets/ln-toefl-b2-1-3.mp3";
import ln_toefl_b2_1_4 from "./assets/ln-toefl-b2-1-4.mp3";
import ln_toefl_b2_1_5 from "./assets/ln-toefl-b2-1-5.mp3";
import ln_toefl_b2_1_6 from "./assets/ln-toefl-b2-1-6.mp3";
import ln_toefl_b2_1_7 from "./assets/ln-toefl-b2-1-7.mp3";
import ln_toefl_b2_1_8 from "./assets/ln-toefl-b2-1-8.mp3";
import ln_toefl_b2_1_9 from "./assets/ln-toefl-b2-1-9.mp3";
import ln_toefl_b2_2_0 from "./assets/ln-toefl-b2-2-0.mp3";
import ln_toefl_b2_2_1 from "./assets/ln-toefl-b2-2-1.mp3";
import ln_toefl_b2_2_2 from "./assets/ln-toefl-b2-2-2.mp3";
import ln_toefl_b2_2_3 from "./assets/ln-toefl-b2-2-3.mp3";
import ln_toefl_b2_2_4 from "./assets/ln-toefl-b2-2-4.mp3";
import ln_toefl_b2_2_5 from "./assets/ln-toefl-b2-2-5.mp3";
import ln_toefl_b2_2_6 from "./assets/ln-toefl-b2-2-6.mp3";
import ln_toefl_b2_2_7 from "./assets/ln-toefl-b2-2-7.mp3";
import ln_toefl_b2_2_8 from "./assets/ln-toefl-b2-2-8.mp3";
import ln_toefl_b2_2_9 from "./assets/ln-toefl-b2-2-9.mp3";
import ln_toefl_c1_1_0 from "./assets/ln-toefl-c1-1-0.mp3";
import ln_toefl_c1_1_1 from "./assets/ln-toefl-c1-1-1.mp3";
import ln_toefl_c1_1_2 from "./assets/ln-toefl-c1-1-2.mp3";
import ln_toefl_c1_1_3 from "./assets/ln-toefl-c1-1-3.mp3";
import ln_toefl_c1_1_4 from "./assets/ln-toefl-c1-1-4.mp3";
import ln_toefl_c1_1_5 from "./assets/ln-toefl-c1-1-5.mp3";
import ln_toefl_c1_1_6 from "./assets/ln-toefl-c1-1-6.mp3";
import ln_toefl_c1_1_7 from "./assets/ln-toefl-c1-1-7.mp3";
import ln_toefl_c1_1_8 from "./assets/ln-toefl-c1-1-8.mp3";
import ln_toefl_c1_1_9 from "./assets/ln-toefl-c1-1-9.mp3";
import ln_toefl_c1_2_0 from "./assets/ln-toefl-c1-2-0.mp3";
import ln_toefl_c1_2_1 from "./assets/ln-toefl-c1-2-1.mp3";
import ln_toefl_c1_2_2 from "./assets/ln-toefl-c1-2-2.mp3";
import ln_toefl_c1_2_3 from "./assets/ln-toefl-c1-2-3.mp3";
import ln_toefl_c1_2_4 from "./assets/ln-toefl-c1-2-4.mp3";
import ln_toefl_c1_2_5 from "./assets/ln-toefl-c1-2-5.mp3";
import ln_toefl_c1_2_6 from "./assets/ln-toefl-c1-2-6.mp3";
import ln_toefl_c1_2_7 from "./assets/ln-toefl-c1-2-7.mp3";
import ln_toefl_c1_2_8 from "./assets/ln-toefl-c1-2-8.mp3";
import ln_toefl_c1_2_9 from "./assets/ln-toefl-c1-2-9.mp3";
import ln_toefl_c2_1_0 from "./assets/ln-toefl-c2-1-0.mp3";
import ln_toefl_c2_1_1 from "./assets/ln-toefl-c2-1-1.mp3";
import ln_toefl_c2_1_2 from "./assets/ln-toefl-c2-1-2.mp3";
import ln_toefl_c2_1_3 from "./assets/ln-toefl-c2-1-3.mp3";
import ln_toefl_c2_1_4 from "./assets/ln-toefl-c2-1-4.mp3";
import ln_toefl_c2_1_5 from "./assets/ln-toefl-c2-1-5.mp3";
import ln_toefl_c2_1_6 from "./assets/ln-toefl-c2-1-6.mp3";
import ln_toefl_c2_1_7 from "./assets/ln-toefl-c2-1-7.mp3";
import ln_toefl_c2_1_8 from "./assets/ln-toefl-c2-1-8.mp3";
import ln_toefl_c2_1_9 from "./assets/ln-toefl-c2-1-9.mp3";
import ln_med_a1_1_0 from "./assets/ln-med-a1-1-0.mp3";
import ln_med_a1_1_1 from "./assets/ln-med-a1-1-1.mp3";
import ln_med_a1_1_2 from "./assets/ln-med-a1-1-2.mp3";
import ln_med_a1_1_3 from "./assets/ln-med-a1-1-3.mp3";
import ln_med_a1_1_4 from "./assets/ln-med-a1-1-4.mp3";
import ln_med_a1_1_5 from "./assets/ln-med-a1-1-5.mp3";
import ln_med_a1_1_6 from "./assets/ln-med-a1-1-6.mp3";
import ln_med_a1_1_7 from "./assets/ln-med-a1-1-7.mp3";
import ln_med_a2_1_0 from "./assets/ln-med-a2-1-0.mp3";
import ln_med_a2_1_1 from "./assets/ln-med-a2-1-1.mp3";
import ln_med_a2_1_2 from "./assets/ln-med-a2-1-2.mp3";
import ln_med_a2_1_3 from "./assets/ln-med-a2-1-3.mp3";
import ln_med_a2_1_4 from "./assets/ln-med-a2-1-4.mp3";
import ln_med_a2_1_5 from "./assets/ln-med-a2-1-5.mp3";
import ln_med_a2_1_6 from "./assets/ln-med-a2-1-6.mp3";
import ln_med_a2_1_7 from "./assets/ln-med-a2-1-7.mp3";
import ln_med_b1_1_0 from "./assets/ln-med-b1-1-0.mp3";
import ln_med_b1_1_1 from "./assets/ln-med-b1-1-1.mp3";
import ln_med_b1_1_2 from "./assets/ln-med-b1-1-2.mp3";
import ln_med_b1_1_3 from "./assets/ln-med-b1-1-3.mp3";
import ln_med_b1_1_4 from "./assets/ln-med-b1-1-4.mp3";
import ln_med_b1_1_5 from "./assets/ln-med-b1-1-5.mp3";
import ln_med_b1_1_6 from "./assets/ln-med-b1-1-6.mp3";
import ln_med_b1_1_7 from "./assets/ln-med-b1-1-7.mp3";
import ln_med_b1_2_0 from "./assets/ln-med-b1-2-0.mp3";
import ln_med_b1_2_1 from "./assets/ln-med-b1-2-1.mp3";
import ln_med_b1_2_2 from "./assets/ln-med-b1-2-2.mp3";
import ln_med_b1_2_3 from "./assets/ln-med-b1-2-3.mp3";
import ln_med_b1_2_4 from "./assets/ln-med-b1-2-4.mp3";
import ln_med_b1_2_5 from "./assets/ln-med-b1-2-5.mp3";
import ln_med_b1_2_6 from "./assets/ln-med-b1-2-6.mp3";
import ln_med_b1_2_7 from "./assets/ln-med-b1-2-7.mp3";
import ln_med_b2_1_0 from "./assets/ln-med-b2-1-0.mp3";
import ln_med_b2_1_1 from "./assets/ln-med-b2-1-1.mp3";
import ln_med_b2_1_2 from "./assets/ln-med-b2-1-2.mp3";
import ln_med_b2_1_3 from "./assets/ln-med-b2-1-3.mp3";
import ln_med_b2_1_4 from "./assets/ln-med-b2-1-4.mp3";
import ln_med_b2_1_5 from "./assets/ln-med-b2-1-5.mp3";
import ln_med_b2_1_6 from "./assets/ln-med-b2-1-6.mp3";
import ln_med_b2_1_7 from "./assets/ln-med-b2-1-7.mp3";
import ln_med_b2_2_0 from "./assets/ln-med-b2-2-0.mp3";
import ln_med_b2_2_1 from "./assets/ln-med-b2-2-1.mp3";
import ln_med_b2_2_2 from "./assets/ln-med-b2-2-2.mp3";
import ln_med_b2_2_3 from "./assets/ln-med-b2-2-3.mp3";
import ln_med_b2_2_4 from "./assets/ln-med-b2-2-4.mp3";
import ln_med_b2_2_5 from "./assets/ln-med-b2-2-5.mp3";
import ln_med_b2_2_6 from "./assets/ln-med-b2-2-6.mp3";
import ln_med_b2_2_7 from "./assets/ln-med-b2-2-7.mp3";
import ln_med_c1_1_0 from "./assets/ln-med-c1-1-0.mp3";
import ln_med_c1_1_1 from "./assets/ln-med-c1-1-1.mp3";
import ln_med_c1_1_2 from "./assets/ln-med-c1-1-2.mp3";
import ln_med_c1_1_3 from "./assets/ln-med-c1-1-3.mp3";
import ln_med_c1_1_4 from "./assets/ln-med-c1-1-4.mp3";
import ln_med_c1_1_5 from "./assets/ln-med-c1-1-5.mp3";
import ln_med_c1_1_6 from "./assets/ln-med-c1-1-6.mp3";
import ln_med_c1_1_7 from "./assets/ln-med-c1-1-7.mp3";
import ln_med_c2_1_0 from "./assets/ln-med-c2-1-0.mp3";
import ln_med_c2_1_1 from "./assets/ln-med-c2-1-1.mp3";
import ln_med_c2_1_2 from "./assets/ln-med-c2-1-2.mp3";
import ln_med_c2_1_3 from "./assets/ln-med-c2-1-3.mp3";
import ln_med_c2_1_4 from "./assets/ln-med-c2-1-4.mp3";
import ln_med_c2_1_5 from "./assets/ln-med-c2-1-5.mp3";
import ln_med_c2_1_6 from "./assets/ln-med-c2-1-6.mp3";
import ln_med_c2_1_7 from "./assets/ln-med-c2-1-7.mp3";
import ln_video_a1_1_0 from "./assets/ln-video-a1-1-0.mp3";
import ln_video_a1_1_1 from "./assets/ln-video-a1-1-1.mp3";
import ln_video_a1_1_2 from "./assets/ln-video-a1-1-2.mp3";
import ln_video_a1_1_3 from "./assets/ln-video-a1-1-3.mp3";
import ln_video_a1_1_4 from "./assets/ln-video-a1-1-4.mp3";
import ln_video_a1_1_5 from "./assets/ln-video-a1-1-5.mp3";
import ln_video_a1_1_6 from "./assets/ln-video-a1-1-6.mp3";
import ln_video_a1_1_7 from "./assets/ln-video-a1-1-7.mp3";
import ln_video_a2_1_0 from "./assets/ln-video-a2-1-0.mp3";
import ln_video_a2_1_1 from "./assets/ln-video-a2-1-1.mp3";
import ln_video_a2_1_2 from "./assets/ln-video-a2-1-2.mp3";
import ln_video_a2_1_3 from "./assets/ln-video-a2-1-3.mp3";
import ln_video_a2_1_4 from "./assets/ln-video-a2-1-4.mp3";
import ln_video_a2_1_5 from "./assets/ln-video-a2-1-5.mp3";
import ln_video_a2_1_6 from "./assets/ln-video-a2-1-6.mp3";
import ln_video_a2_1_7 from "./assets/ln-video-a2-1-7.mp3";
import ln_video_b1_1_0 from "./assets/ln-video-b1-1-0.mp3";
import ln_video_b1_1_1 from "./assets/ln-video-b1-1-1.mp3";
import ln_video_b1_1_2 from "./assets/ln-video-b1-1-2.mp3";
import ln_video_b1_1_3 from "./assets/ln-video-b1-1-3.mp3";
import ln_video_b1_1_4 from "./assets/ln-video-b1-1-4.mp3";
import ln_video_b1_1_5 from "./assets/ln-video-b1-1-5.mp3";
import ln_video_b1_1_6 from "./assets/ln-video-b1-1-6.mp3";
import ln_video_b1_1_7 from "./assets/ln-video-b1-1-7.mp3";
import ln_video_b1_2_0 from "./assets/ln-video-b1-2-0.mp3";
import ln_video_b1_2_1 from "./assets/ln-video-b1-2-1.mp3";
import ln_video_b1_2_2 from "./assets/ln-video-b1-2-2.mp3";
import ln_video_b1_2_3 from "./assets/ln-video-b1-2-3.mp3";
import ln_video_b1_2_4 from "./assets/ln-video-b1-2-4.mp3";
import ln_video_b1_2_5 from "./assets/ln-video-b1-2-5.mp3";
import ln_video_b1_2_6 from "./assets/ln-video-b1-2-6.mp3";
import ln_video_b1_2_7 from "./assets/ln-video-b1-2-7.mp3";
import ln_video_b2_1_0 from "./assets/ln-video-b2-1-0.mp3";
import ln_video_b2_1_1 from "./assets/ln-video-b2-1-1.mp3";
import ln_video_b2_1_2 from "./assets/ln-video-b2-1-2.mp3";
import ln_video_b2_1_3 from "./assets/ln-video-b2-1-3.mp3";
import ln_video_b2_1_4 from "./assets/ln-video-b2-1-4.mp3";
import ln_video_b2_1_5 from "./assets/ln-video-b2-1-5.mp3";
import ln_video_b2_1_6 from "./assets/ln-video-b2-1-6.mp3";
import ln_video_b2_1_7 from "./assets/ln-video-b2-1-7.mp3";
import ln_video_b2_2_0 from "./assets/ln-video-b2-2-0.mp3";
import ln_video_b2_2_1 from "./assets/ln-video-b2-2-1.mp3";
import ln_video_b2_2_2 from "./assets/ln-video-b2-2-2.mp3";
import ln_video_b2_2_3 from "./assets/ln-video-b2-2-3.mp3";
import ln_video_b2_2_4 from "./assets/ln-video-b2-2-4.mp3";
import ln_video_b2_2_5 from "./assets/ln-video-b2-2-5.mp3";
import ln_video_b2_2_6 from "./assets/ln-video-b2-2-6.mp3";
import ln_video_b2_2_7 from "./assets/ln-video-b2-2-7.mp3";
import ln_video_c1_1_0 from "./assets/ln-video-c1-1-0.mp3";
import ln_video_c1_1_1 from "./assets/ln-video-c1-1-1.mp3";
import ln_video_c1_1_2 from "./assets/ln-video-c1-1-2.mp3";
import ln_video_c1_1_3 from "./assets/ln-video-c1-1-3.mp3";
import ln_video_c1_1_4 from "./assets/ln-video-c1-1-4.mp3";
import ln_video_c1_1_5 from "./assets/ln-video-c1-1-5.mp3";
import ln_video_c1_1_6 from "./assets/ln-video-c1-1-6.mp3";
import ln_video_c1_1_7 from "./assets/ln-video-c1-1-7.mp3";
import ln_video_c2_1_0 from "./assets/ln-video-c2-1-0.mp3";
import ln_video_c2_1_1 from "./assets/ln-video-c2-1-1.mp3";
import ln_video_c2_1_2 from "./assets/ln-video-c2-1-2.mp3";
import ln_video_c2_1_3 from "./assets/ln-video-c2-1-3.mp3";
import ln_video_c2_1_4 from "./assets/ln-video-c2-1-4.mp3";
import ln_video_c2_1_5 from "./assets/ln-video-c2-1-5.mp3";
import ln_video_c2_1_6 from "./assets/ln-video-c2-1-6.mp3";
import ln_video_c2_1_7 from "./assets/ln-video-c2-1-7.mp3";
import ln_num_a1_1_0 from "./assets/ln-num-a1-1-0.mp3";
import ln_num_a1_1_1 from "./assets/ln-num-a1-1-1.mp3";
import ln_num_a1_1_2 from "./assets/ln-num-a1-1-2.mp3";
import ln_num_a1_1_3 from "./assets/ln-num-a1-1-3.mp3";
import ln_num_a1_1_4 from "./assets/ln-num-a1-1-4.mp3";
import ln_num_a1_1_5 from "./assets/ln-num-a1-1-5.mp3";
import ln_num_a1_1_6 from "./assets/ln-num-a1-1-6.mp3";
import ln_num_a1_1_7 from "./assets/ln-num-a1-1-7.mp3";
import ln_num_a1_1_8 from "./assets/ln-num-a1-1-8.mp3";
import ln_num_a1_1_9 from "./assets/ln-num-a1-1-9.mp3";
import ln_num_a1_2_0 from "./assets/ln-num-a1-2-0.mp3";
import ln_num_a1_2_1 from "./assets/ln-num-a1-2-1.mp3";
import ln_num_a1_2_2 from "./assets/ln-num-a1-2-2.mp3";
import ln_num_a1_2_3 from "./assets/ln-num-a1-2-3.mp3";
import ln_num_a1_2_4 from "./assets/ln-num-a1-2-4.mp3";
import ln_num_a1_2_5 from "./assets/ln-num-a1-2-5.mp3";
import ln_num_a1_2_6 from "./assets/ln-num-a1-2-6.mp3";
import ln_num_a1_2_7 from "./assets/ln-num-a1-2-7.mp3";
import ln_num_a1_2_8 from "./assets/ln-num-a1-2-8.mp3";
import ln_num_a1_2_9 from "./assets/ln-num-a1-2-9.mp3";
import ln_num_a1_3_0 from "./assets/ln-num-a1-3-0.mp3";
import ln_num_a1_3_1 from "./assets/ln-num-a1-3-1.mp3";
import ln_num_a1_3_2 from "./assets/ln-num-a1-3-2.mp3";
import ln_num_a1_3_3 from "./assets/ln-num-a1-3-3.mp3";
import ln_num_a1_3_4 from "./assets/ln-num-a1-3-4.mp3";
import ln_num_a1_3_5 from "./assets/ln-num-a1-3-5.mp3";
import ln_num_a1_3_6 from "./assets/ln-num-a1-3-6.mp3";
import ln_num_a1_3_7 from "./assets/ln-num-a1-3-7.mp3";
import ln_num_a1_3_8 from "./assets/ln-num-a1-3-8.mp3";
import ln_num_a1_3_9 from "./assets/ln-num-a1-3-9.mp3";
import ln_num_a1_4_0 from "./assets/ln-num-a1-4-0.mp3";
import ln_num_a1_4_1 from "./assets/ln-num-a1-4-1.mp3";
import ln_num_a1_4_2 from "./assets/ln-num-a1-4-2.mp3";
import ln_num_a1_4_3 from "./assets/ln-num-a1-4-3.mp3";
import ln_num_a1_4_4 from "./assets/ln-num-a1-4-4.mp3";
import ln_num_a1_4_5 from "./assets/ln-num-a1-4-5.mp3";
import ln_num_a1_4_6 from "./assets/ln-num-a1-4-6.mp3";
import ln_num_a1_4_7 from "./assets/ln-num-a1-4-7.mp3";
import ln_num_a1_4_8 from "./assets/ln-num-a1-4-8.mp3";
import ln_num_a1_4_9 from "./assets/ln-num-a1-4-9.mp3";
import ln_num_a2_1_0 from "./assets/ln-num-a2-1-0.mp3";
import ln_num_a2_1_1 from "./assets/ln-num-a2-1-1.mp3";
import ln_num_a2_1_2 from "./assets/ln-num-a2-1-2.mp3";
import ln_num_a2_1_3 from "./assets/ln-num-a2-1-3.mp3";
import ln_num_a2_1_4 from "./assets/ln-num-a2-1-4.mp3";
import ln_num_a2_1_5 from "./assets/ln-num-a2-1-5.mp3";
import ln_num_a2_1_6 from "./assets/ln-num-a2-1-6.mp3";
import ln_num_a2_1_7 from "./assets/ln-num-a2-1-7.mp3";
import ln_num_a2_1_8 from "./assets/ln-num-a2-1-8.mp3";
import ln_num_a2_1_9 from "./assets/ln-num-a2-1-9.mp3";
import ln_num_a2_2_0 from "./assets/ln-num-a2-2-0.mp3";
import ln_num_a2_2_1 from "./assets/ln-num-a2-2-1.mp3";
import ln_num_a2_2_2 from "./assets/ln-num-a2-2-2.mp3";
import ln_num_a2_2_3 from "./assets/ln-num-a2-2-3.mp3";
import ln_num_a2_2_4 from "./assets/ln-num-a2-2-4.mp3";
import ln_num_a2_2_5 from "./assets/ln-num-a2-2-5.mp3";
import ln_num_a2_2_6 from "./assets/ln-num-a2-2-6.mp3";
import ln_num_a2_2_7 from "./assets/ln-num-a2-2-7.mp3";
import ln_num_a2_2_8 from "./assets/ln-num-a2-2-8.mp3";
import ln_num_a2_2_9 from "./assets/ln-num-a2-2-9.mp3";
import ln_spell_a1_1_0 from "./assets/ln-spell-a1-1-0.mp3";
import ln_spell_a1_1_1 from "./assets/ln-spell-a1-1-1.mp3";
import ln_spell_a1_1_2 from "./assets/ln-spell-a1-1-2.mp3";
import ln_spell_a1_1_3 from "./assets/ln-spell-a1-1-3.mp3";
import ln_spell_a1_1_4 from "./assets/ln-spell-a1-1-4.mp3";
import ln_spell_a1_1_5 from "./assets/ln-spell-a1-1-5.mp3";
import ln_spell_a1_1_6 from "./assets/ln-spell-a1-1-6.mp3";
import ln_spell_a1_1_7 from "./assets/ln-spell-a1-1-7.mp3";
import ln_spell_a1_2_0 from "./assets/ln-spell-a1-2-0.mp3";
import ln_spell_a1_2_1 from "./assets/ln-spell-a1-2-1.mp3";
import ln_spell_a1_2_2 from "./assets/ln-spell-a1-2-2.mp3";
import ln_spell_a1_2_3 from "./assets/ln-spell-a1-2-3.mp3";
import ln_spell_a1_2_4 from "./assets/ln-spell-a1-2-4.mp3";
import ln_spell_a1_2_5 from "./assets/ln-spell-a1-2-5.mp3";
import ln_spell_a1_2_6 from "./assets/ln-spell-a1-2-6.mp3";
import ln_spell_a1_2_7 from "./assets/ln-spell-a1-2-7.mp3";
import ln_spell_a1_3_0 from "./assets/ln-spell-a1-3-0.mp3";
import ln_spell_a1_3_1 from "./assets/ln-spell-a1-3-1.mp3";
import ln_spell_a1_3_2 from "./assets/ln-spell-a1-3-2.mp3";
import ln_spell_a1_3_3 from "./assets/ln-spell-a1-3-3.mp3";
import ln_spell_a1_3_4 from "./assets/ln-spell-a1-3-4.mp3";
import ln_spell_a1_3_5 from "./assets/ln-spell-a1-3-5.mp3";
import ln_spell_a1_3_6 from "./assets/ln-spell-a1-3-6.mp3";
import ln_spell_a1_3_7 from "./assets/ln-spell-a1-3-7.mp3";
import ln_spell_a1_4_0 from "./assets/ln-spell-a1-4-0.mp3";
import ln_spell_a1_4_1 from "./assets/ln-spell-a1-4-1.mp3";
import ln_spell_a1_4_2 from "./assets/ln-spell-a1-4-2.mp3";
import ln_spell_a1_4_3 from "./assets/ln-spell-a1-4-3.mp3";
import ln_spell_a1_4_4 from "./assets/ln-spell-a1-4-4.mp3";
import ln_spell_a1_4_5 from "./assets/ln-spell-a1-4-5.mp3";
import ln_spell_a1_4_6 from "./assets/ln-spell-a1-4-6.mp3";
import ln_spell_a1_4_7 from "./assets/ln-spell-a1-4-7.mp3";
import ln_spell_a2_1_0 from "./assets/ln-spell-a2-1-0.mp3";
import ln_spell_a2_1_1 from "./assets/ln-spell-a2-1-1.mp3";
import ln_spell_a2_1_2 from "./assets/ln-spell-a2-1-2.mp3";
import ln_spell_a2_1_3 from "./assets/ln-spell-a2-1-3.mp3";
import ln_spell_a2_1_4 from "./assets/ln-spell-a2-1-4.mp3";
import ln_spell_a2_1_5 from "./assets/ln-spell-a2-1-5.mp3";
import ln_spell_a2_1_6 from "./assets/ln-spell-a2-1-6.mp3";
import ln_spell_a2_1_7 from "./assets/ln-spell-a2-1-7.mp3";
import ln_spell_a2_2_0 from "./assets/ln-spell-a2-2-0.mp3";
import ln_spell_a2_2_1 from "./assets/ln-spell-a2-2-1.mp3";
import ln_spell_a2_2_2 from "./assets/ln-spell-a2-2-2.mp3";
import ln_spell_a2_2_3 from "./assets/ln-spell-a2-2-3.mp3";
import ln_spell_a2_2_4 from "./assets/ln-spell-a2-2-4.mp3";
import ln_spell_a2_2_5 from "./assets/ln-spell-a2-2-5.mp3";
import ln_spell_a2_2_6 from "./assets/ln-spell-a2-2-6.mp3";
import ln_spell_a2_2_7 from "./assets/ln-spell-a2-2-7.mp3";
import ln_conv_a1_1_0 from "./assets/ln-conv-a1-1-0.mp3";
import ln_conv_a1_1_1 from "./assets/ln-conv-a1-1-1.mp3";
import ln_conv_a1_1_2 from "./assets/ln-conv-a1-1-2.mp3";
import ln_conv_a1_1_3 from "./assets/ln-conv-a1-1-3.mp3";
import ln_conv_a1_1_4 from "./assets/ln-conv-a1-1-4.mp3";
import ln_conv_a1_1_5 from "./assets/ln-conv-a1-1-5.mp3";
import ln_conv_a1_1_6 from "./assets/ln-conv-a1-1-6.mp3";
import ln_conv_a1_1_7 from "./assets/ln-conv-a1-1-7.mp3";
import ln_conv_a1_1_8 from "./assets/ln-conv-a1-1-8.mp3";
import ln_conv_a1_1_9 from "./assets/ln-conv-a1-1-9.mp3";
import ln_conv_a1_2_0 from "./assets/ln-conv-a1-2-0.mp3";
import ln_conv_a1_2_1 from "./assets/ln-conv-a1-2-1.mp3";
import ln_conv_a1_2_2 from "./assets/ln-conv-a1-2-2.mp3";
import ln_conv_a1_2_3 from "./assets/ln-conv-a1-2-3.mp3";
import ln_conv_a1_2_4 from "./assets/ln-conv-a1-2-4.mp3";
import ln_conv_a1_2_5 from "./assets/ln-conv-a1-2-5.mp3";
import ln_conv_a1_2_6 from "./assets/ln-conv-a1-2-6.mp3";
import ln_conv_a1_2_7 from "./assets/ln-conv-a1-2-7.mp3";
import ln_conv_a1_2_8 from "./assets/ln-conv-a1-2-8.mp3";
import ln_conv_a1_2_9 from "./assets/ln-conv-a1-2-9.mp3";
import ln_conv_c1_1_0 from "./assets/ln-conv-c1-1-0.mp3";
import ln_conv_c1_1_1 from "./assets/ln-conv-c1-1-1.mp3";
import ln_conv_c1_1_2 from "./assets/ln-conv-c1-1-2.mp3";
import ln_conv_c1_1_3 from "./assets/ln-conv-c1-1-3.mp3";
import ln_conv_c1_1_4 from "./assets/ln-conv-c1-1-4.mp3";
import ln_conv_c1_1_5 from "./assets/ln-conv-c1-1-5.mp3";
import ln_conv_c1_1_6 from "./assets/ln-conv-c1-1-6.mp3";
import ln_conv_c1_1_7 from "./assets/ln-conv-c1-1-7.mp3";
import ln_conv_c1_1_8 from "./assets/ln-conv-c1-1-8.mp3";
import ln_conv_c1_1_9 from "./assets/ln-conv-c1-1-9.mp3";
import ln_conv_c1_2_0 from "./assets/ln-conv-c1-2-0.mp3";
import ln_conv_c1_2_1 from "./assets/ln-conv-c1-2-1.mp3";
import ln_conv_c1_2_2 from "./assets/ln-conv-c1-2-2.mp3";
import ln_conv_c1_2_3 from "./assets/ln-conv-c1-2-3.mp3";
import ln_conv_c1_2_4 from "./assets/ln-conv-c1-2-4.mp3";
import ln_conv_c1_2_5 from "./assets/ln-conv-c1-2-5.mp3";
import ln_conv_c1_2_6 from "./assets/ln-conv-c1-2-6.mp3";
import ln_conv_c1_2_7 from "./assets/ln-conv-c1-2-7.mp3";
import ln_conv_c1_2_8 from "./assets/ln-conv-c1-2-8.mp3";
import ln_conv_c1_2_9 from "./assets/ln-conv-c1-2-9.mp3";
import ln_conv_c2_1_0 from "./assets/ln-conv-c2-1-0.mp3";
import ln_conv_c2_1_1 from "./assets/ln-conv-c2-1-1.mp3";
import ln_conv_c2_1_2 from "./assets/ln-conv-c2-1-2.mp3";
import ln_conv_c2_1_3 from "./assets/ln-conv-c2-1-3.mp3";
import ln_conv_c2_1_4 from "./assets/ln-conv-c2-1-4.mp3";
import ln_conv_c2_1_5 from "./assets/ln-conv-c2-1-5.mp3";
import ln_conv_c2_1_6 from "./assets/ln-conv-c2-1-6.mp3";
import ln_conv_c2_1_7 from "./assets/ln-conv-c2-1-7.mp3";
import ln_conv_c2_1_8 from "./assets/ln-conv-c2-1-8.mp3";
import ln_conv_c2_1_9 from "./assets/ln-conv-c2-1-9.mp3";
import ln_conv_c2_2_0 from "./assets/ln-conv-c2-2-0.mp3";
import ln_conv_c2_2_1 from "./assets/ln-conv-c2-2-1.mp3";
import ln_conv_c2_2_2 from "./assets/ln-conv-c2-2-2.mp3";
import ln_conv_c2_2_3 from "./assets/ln-conv-c2-2-3.mp3";
import ln_conv_c2_2_4 from "./assets/ln-conv-c2-2-4.mp3";
import ln_conv_c2_2_5 from "./assets/ln-conv-c2-2-5.mp3";
import ln_conv_c2_2_6 from "./assets/ln-conv-c2-2-6.mp3";
import ln_conv_c2_2_7 from "./assets/ln-conv-c2-2-7.mp3";
import ln_conv_c2_2_8 from "./assets/ln-conv-c2-2-8.mp3";
import ln_conv_c2_2_9 from "./assets/ln-conv-c2-2-9.mp3";
import ln_rand_a1_1_0 from "./assets/ln-rand-a1-1-0.mp3";
import ln_rand_a1_1_1 from "./assets/ln-rand-a1-1-1.mp3";
import ln_rand_a1_1_2 from "./assets/ln-rand-a1-1-2.mp3";
import ln_rand_a1_1_3 from "./assets/ln-rand-a1-1-3.mp3";
import ln_rand_a1_1_4 from "./assets/ln-rand-a1-1-4.mp3";
import ln_rand_a1_1_5 from "./assets/ln-rand-a1-1-5.mp3";
import ln_rand_a1_1_6 from "./assets/ln-rand-a1-1-6.mp3";
import ln_rand_a1_1_7 from "./assets/ln-rand-a1-1-7.mp3";
import ln_rand_a1_1_8 from "./assets/ln-rand-a1-1-8.mp3";
import ln_rand_a1_1_9 from "./assets/ln-rand-a1-1-9.mp3";
import ln_rand_a1_1_10 from "./assets/ln-rand-a1-1-10.mp3";
import ln_rand_a1_1_11 from "./assets/ln-rand-a1-1-11.mp3";
import ln_rand_a1_2_0 from "./assets/ln-rand-a1-2-0.mp3";
import ln_rand_a1_2_1 from "./assets/ln-rand-a1-2-1.mp3";
import ln_rand_a1_2_2 from "./assets/ln-rand-a1-2-2.mp3";
import ln_rand_a1_2_3 from "./assets/ln-rand-a1-2-3.mp3";
import ln_rand_a1_2_4 from "./assets/ln-rand-a1-2-4.mp3";
import ln_rand_a1_2_5 from "./assets/ln-rand-a1-2-5.mp3";
import ln_rand_a1_2_6 from "./assets/ln-rand-a1-2-6.mp3";
import ln_rand_a1_2_7 from "./assets/ln-rand-a1-2-7.mp3";
import ln_rand_a1_2_8 from "./assets/ln-rand-a1-2-8.mp3";
import ln_rand_a1_2_9 from "./assets/ln-rand-a1-2-9.mp3";
import ln_rand_a1_2_10 from "./assets/ln-rand-a1-2-10.mp3";
import ln_rand_a1_2_11 from "./assets/ln-rand-a1-2-11.mp3";
import ln_rand_c1_1_0 from "./assets/ln-rand-c1-1-0.mp3";
import ln_rand_c1_1_1 from "./assets/ln-rand-c1-1-1.mp3";
import ln_rand_c1_1_2 from "./assets/ln-rand-c1-1-2.mp3";
import ln_rand_c1_1_3 from "./assets/ln-rand-c1-1-3.mp3";
import ln_rand_c1_1_4 from "./assets/ln-rand-c1-1-4.mp3";
import ln_rand_c1_1_5 from "./assets/ln-rand-c1-1-5.mp3";
import ln_rand_c1_1_6 from "./assets/ln-rand-c1-1-6.mp3";
import ln_rand_c1_1_7 from "./assets/ln-rand-c1-1-7.mp3";
import ln_rand_c1_1_8 from "./assets/ln-rand-c1-1-8.mp3";
import ln_rand_c1_1_9 from "./assets/ln-rand-c1-1-9.mp3";
import ln_rand_c1_1_10 from "./assets/ln-rand-c1-1-10.mp3";
import ln_rand_c1_1_11 from "./assets/ln-rand-c1-1-11.mp3";
import ln_rand_c1_2_0 from "./assets/ln-rand-c1-2-0.mp3";
import ln_rand_c1_2_1 from "./assets/ln-rand-c1-2-1.mp3";
import ln_rand_c1_2_2 from "./assets/ln-rand-c1-2-2.mp3";
import ln_rand_c1_2_3 from "./assets/ln-rand-c1-2-3.mp3";
import ln_rand_c1_2_4 from "./assets/ln-rand-c1-2-4.mp3";
import ln_rand_c1_2_5 from "./assets/ln-rand-c1-2-5.mp3";
import ln_rand_c1_2_6 from "./assets/ln-rand-c1-2-6.mp3";
import ln_rand_c1_2_7 from "./assets/ln-rand-c1-2-7.mp3";
import ln_rand_c1_2_8 from "./assets/ln-rand-c1-2-8.mp3";
import ln_rand_c1_2_9 from "./assets/ln-rand-c1-2-9.mp3";
import ln_rand_c1_2_10 from "./assets/ln-rand-c1-2-10.mp3";
import ln_rand_c1_2_11 from "./assets/ln-rand-c1-2-11.mp3";
import ln_rand_c2_1_0 from "./assets/ln-rand-c2-1-0.mp3";
import ln_rand_c2_1_1 from "./assets/ln-rand-c2-1-1.mp3";
import ln_rand_c2_1_2 from "./assets/ln-rand-c2-1-2.mp3";
import ln_rand_c2_1_3 from "./assets/ln-rand-c2-1-3.mp3";
import ln_rand_c2_1_4 from "./assets/ln-rand-c2-1-4.mp3";
import ln_rand_c2_1_5 from "./assets/ln-rand-c2-1-5.mp3";
import ln_rand_c2_1_6 from "./assets/ln-rand-c2-1-6.mp3";
import ln_rand_c2_1_7 from "./assets/ln-rand-c2-1-7.mp3";
import ln_rand_c2_1_8 from "./assets/ln-rand-c2-1-8.mp3";
import ln_rand_c2_1_9 from "./assets/ln-rand-c2-1-9.mp3";
import ln_rand_c2_1_10 from "./assets/ln-rand-c2-1-10.mp3";
import ln_rand_c2_1_11 from "./assets/ln-rand-c2-1-11.mp3";
import ln_rand_c2_2_0 from "./assets/ln-rand-c2-2-0.mp3";
import ln_rand_c2_2_1 from "./assets/ln-rand-c2-2-1.mp3";
import ln_rand_c2_2_2 from "./assets/ln-rand-c2-2-2.mp3";
import ln_rand_c2_2_3 from "./assets/ln-rand-c2-2-3.mp3";
import ln_rand_c2_2_4 from "./assets/ln-rand-c2-2-4.mp3";
import ln_rand_c2_2_5 from "./assets/ln-rand-c2-2-5.mp3";
import ln_rand_c2_2_6 from "./assets/ln-rand-c2-2-6.mp3";
import ln_rand_c2_2_7 from "./assets/ln-rand-c2-2-7.mp3";
import ln_rand_c2_2_8 from "./assets/ln-rand-c2-2-8.mp3";
import ln_rand_c2_2_9 from "./assets/ln-rand-c2-2-9.mp3";
import ln_rand_c2_2_10 from "./assets/ln-rand-c2-2-10.mp3";
import ln_rand_c2_2_11 from "./assets/ln-rand-c2-2-11.mp3";
import ln_toeic_a1_1_0 from "./assets/ln-toeic-a1-1-0.mp3";
import ln_toeic_a1_1_1 from "./assets/ln-toeic-a1-1-1.mp3";
import ln_toeic_a1_1_2 from "./assets/ln-toeic-a1-1-2.mp3";
import ln_toeic_a1_1_3 from "./assets/ln-toeic-a1-1-3.mp3";
import ln_toeic_a1_1_4 from "./assets/ln-toeic-a1-1-4.mp3";
import ln_toeic_a1_1_5 from "./assets/ln-toeic-a1-1-5.mp3";
import ln_toeic_a1_1_6 from "./assets/ln-toeic-a1-1-6.mp3";
import ln_toeic_a1_1_7 from "./assets/ln-toeic-a1-1-7.mp3";
import ln_toeic_a1_1_8 from "./assets/ln-toeic-a1-1-8.mp3";
import ln_toeic_a1_1_9 from "./assets/ln-toeic-a1-1-9.mp3";
import ln_toeic_c1_1_0 from "./assets/ln-toeic-c1-1-0.mp3";
import ln_toeic_c1_1_1 from "./assets/ln-toeic-c1-1-1.mp3";
import ln_toeic_c1_1_2 from "./assets/ln-toeic-c1-1-2.mp3";
import ln_toeic_c1_1_3 from "./assets/ln-toeic-c1-1-3.mp3";
import ln_toeic_c1_1_4 from "./assets/ln-toeic-c1-1-4.mp3";
import ln_toeic_c1_1_5 from "./assets/ln-toeic-c1-1-5.mp3";
import ln_toeic_c1_1_6 from "./assets/ln-toeic-c1-1-6.mp3";
import ln_toeic_c1_1_7 from "./assets/ln-toeic-c1-1-7.mp3";
import ln_toeic_c1_1_8 from "./assets/ln-toeic-c1-1-8.mp3";
import ln_toeic_c1_1_9 from "./assets/ln-toeic-c1-1-9.mp3";
import ln_toeic_c2_1_0 from "./assets/ln-toeic-c2-1-0.mp3";
import ln_toeic_c2_1_1 from "./assets/ln-toeic-c2-1-1.mp3";
import ln_toeic_c2_1_2 from "./assets/ln-toeic-c2-1-2.mp3";
import ln_toeic_c2_1_3 from "./assets/ln-toeic-c2-1-3.mp3";
import ln_toeic_c2_1_4 from "./assets/ln-toeic-c2-1-4.mp3";
import ln_toeic_c2_1_5 from "./assets/ln-toeic-c2-1-5.mp3";
import ln_toeic_c2_1_6 from "./assets/ln-toeic-c2-1-6.mp3";
import ln_toeic_c2_1_7 from "./assets/ln-toeic-c2-1-7.mp3";
import ln_toeic_c2_1_8 from "./assets/ln-toeic-c2-1-8.mp3";
import ln_toeic_c2_1_9 from "./assets/ln-toeic-c2-1-9.mp3";
import ln_story_a1_1_0 from "./assets/ln-story-a1-1-0.mp3";
import ln_story_a1_1_1 from "./assets/ln-story-a1-1-1.mp3";
import ln_story_a1_1_2 from "./assets/ln-story-a1-1-2.mp3";
import ln_story_a1_1_3 from "./assets/ln-story-a1-1-3.mp3";
import ln_story_a1_1_4 from "./assets/ln-story-a1-1-4.mp3";
import ln_story_a1_1_5 from "./assets/ln-story-a1-1-5.mp3";
import ln_story_a1_1_6 from "./assets/ln-story-a1-1-6.mp3";
import ln_story_a1_1_7 from "./assets/ln-story-a1-1-7.mp3";
import ln_story_a1_1_8 from "./assets/ln-story-a1-1-8.mp3";
import ln_story_a1_1_9 from "./assets/ln-story-a1-1-9.mp3";
import ln_story_a1_2_0 from "./assets/ln-story-a1-2-0.mp3";
import ln_story_a1_2_1 from "./assets/ln-story-a1-2-1.mp3";
import ln_story_a1_2_2 from "./assets/ln-story-a1-2-2.mp3";
import ln_story_a1_2_3 from "./assets/ln-story-a1-2-3.mp3";
import ln_story_a1_2_4 from "./assets/ln-story-a1-2-4.mp3";
import ln_story_a1_2_5 from "./assets/ln-story-a1-2-5.mp3";
import ln_story_a1_2_6 from "./assets/ln-story-a1-2-6.mp3";
import ln_story_a1_2_7 from "./assets/ln-story-a1-2-7.mp3";
import ln_story_a1_2_8 from "./assets/ln-story-a1-2-8.mp3";
import ln_story_a1_2_9 from "./assets/ln-story-a1-2-9.mp3";
import ln_story_a2_1_0 from "./assets/ln-story-a2-1-0.mp3";
import ln_story_a2_1_1 from "./assets/ln-story-a2-1-1.mp3";
import ln_story_a2_1_2 from "./assets/ln-story-a2-1-2.mp3";
import ln_story_a2_1_3 from "./assets/ln-story-a2-1-3.mp3";
import ln_story_a2_1_4 from "./assets/ln-story-a2-1-4.mp3";
import ln_story_a2_1_5 from "./assets/ln-story-a2-1-5.mp3";
import ln_story_a2_1_6 from "./assets/ln-story-a2-1-6.mp3";
import ln_story_a2_1_7 from "./assets/ln-story-a2-1-7.mp3";
import ln_story_a2_1_8 from "./assets/ln-story-a2-1-8.mp3";
import ln_story_a2_1_9 from "./assets/ln-story-a2-1-9.mp3";
import ln_story_a2_2_0 from "./assets/ln-story-a2-2-0.mp3";
import ln_story_a2_2_1 from "./assets/ln-story-a2-2-1.mp3";
import ln_story_a2_2_2 from "./assets/ln-story-a2-2-2.mp3";
import ln_story_a2_2_3 from "./assets/ln-story-a2-2-3.mp3";
import ln_story_a2_2_4 from "./assets/ln-story-a2-2-4.mp3";
import ln_story_a2_2_5 from "./assets/ln-story-a2-2-5.mp3";
import ln_story_a2_2_6 from "./assets/ln-story-a2-2-6.mp3";
import ln_story_a2_2_7 from "./assets/ln-story-a2-2-7.mp3";
import ln_story_a2_2_8 from "./assets/ln-story-a2-2-8.mp3";
import ln_story_a2_2_9 from "./assets/ln-story-a2-2-9.mp3";
import ln_story_b1_1_0 from "./assets/ln-story-b1-1-0.mp3";
import ln_story_b1_1_1 from "./assets/ln-story-b1-1-1.mp3";
import ln_story_b1_1_2 from "./assets/ln-story-b1-1-2.mp3";
import ln_story_b1_1_3 from "./assets/ln-story-b1-1-3.mp3";
import ln_story_b1_1_4 from "./assets/ln-story-b1-1-4.mp3";
import ln_story_b1_1_5 from "./assets/ln-story-b1-1-5.mp3";
import ln_story_b1_1_6 from "./assets/ln-story-b1-1-6.mp3";
import ln_story_b1_1_7 from "./assets/ln-story-b1-1-7.mp3";
import ln_story_b1_1_8 from "./assets/ln-story-b1-1-8.mp3";
import ln_story_b1_1_9 from "./assets/ln-story-b1-1-9.mp3";
import ln_story_b1_2_0 from "./assets/ln-story-b1-2-0.mp3";
import ln_story_b1_2_1 from "./assets/ln-story-b1-2-1.mp3";
import ln_story_b1_2_2 from "./assets/ln-story-b1-2-2.mp3";
import ln_story_b1_2_3 from "./assets/ln-story-b1-2-3.mp3";
import ln_story_b1_2_4 from "./assets/ln-story-b1-2-4.mp3";
import ln_story_b1_2_5 from "./assets/ln-story-b1-2-5.mp3";
import ln_story_b1_2_6 from "./assets/ln-story-b1-2-6.mp3";
import ln_story_b1_2_7 from "./assets/ln-story-b1-2-7.mp3";
import ln_story_b1_2_8 from "./assets/ln-story-b1-2-8.mp3";
import ln_story_b1_2_9 from "./assets/ln-story-b1-2-9.mp3";
import ln_story_b2_1_0 from "./assets/ln-story-b2-1-0.mp3";
import ln_story_b2_1_1 from "./assets/ln-story-b2-1-1.mp3";
import ln_story_b2_1_2 from "./assets/ln-story-b2-1-2.mp3";
import ln_story_b2_1_3 from "./assets/ln-story-b2-1-3.mp3";
import ln_story_b2_1_4 from "./assets/ln-story-b2-1-4.mp3";
import ln_story_b2_1_5 from "./assets/ln-story-b2-1-5.mp3";
import ln_story_b2_1_6 from "./assets/ln-story-b2-1-6.mp3";
import ln_story_b2_1_7 from "./assets/ln-story-b2-1-7.mp3";
import ln_story_b2_1_8 from "./assets/ln-story-b2-1-8.mp3";
import ln_story_b2_1_9 from "./assets/ln-story-b2-1-9.mp3";
import ln_story_b2_2_0 from "./assets/ln-story-b2-2-0.mp3";
import ln_story_b2_2_1 from "./assets/ln-story-b2-2-1.mp3";
import ln_story_b2_2_2 from "./assets/ln-story-b2-2-2.mp3";
import ln_story_b2_2_3 from "./assets/ln-story-b2-2-3.mp3";
import ln_story_b2_2_4 from "./assets/ln-story-b2-2-4.mp3";
import ln_story_b2_2_5 from "./assets/ln-story-b2-2-5.mp3";
import ln_story_b2_2_6 from "./assets/ln-story-b2-2-6.mp3";
import ln_story_b2_2_7 from "./assets/ln-story-b2-2-7.mp3";
import ln_story_b2_2_8 from "./assets/ln-story-b2-2-8.mp3";
import ln_story_b2_2_9 from "./assets/ln-story-b2-2-9.mp3";
import ln_story_c1_1_0 from "./assets/ln-story-c1-1-0.mp3";
import ln_story_c1_1_1 from "./assets/ln-story-c1-1-1.mp3";
import ln_story_c1_1_2 from "./assets/ln-story-c1-1-2.mp3";
import ln_story_c1_1_3 from "./assets/ln-story-c1-1-3.mp3";
import ln_story_c1_1_4 from "./assets/ln-story-c1-1-4.mp3";
import ln_story_c1_1_5 from "./assets/ln-story-c1-1-5.mp3";
import ln_story_c1_1_6 from "./assets/ln-story-c1-1-6.mp3";
import ln_story_c1_1_7 from "./assets/ln-story-c1-1-7.mp3";
import ln_story_c1_1_8 from "./assets/ln-story-c1-1-8.mp3";
import ln_story_c1_1_9 from "./assets/ln-story-c1-1-9.mp3";
import ln_story_c1_2_0 from "./assets/ln-story-c1-2-0.mp3";
import ln_story_c1_2_1 from "./assets/ln-story-c1-2-1.mp3";
import ln_story_c1_2_2 from "./assets/ln-story-c1-2-2.mp3";
import ln_story_c1_2_3 from "./assets/ln-story-c1-2-3.mp3";
import ln_story_c1_2_4 from "./assets/ln-story-c1-2-4.mp3";
import ln_story_c1_2_5 from "./assets/ln-story-c1-2-5.mp3";
import ln_story_c1_2_6 from "./assets/ln-story-c1-2-6.mp3";
import ln_story_c1_2_7 from "./assets/ln-story-c1-2-7.mp3";
import ln_story_c1_2_8 from "./assets/ln-story-c1-2-8.mp3";
import ln_story_c1_2_9 from "./assets/ln-story-c1-2-9.mp3";
import ln_story_c2_1_0 from "./assets/ln-story-c2-1-0.mp3";
import ln_story_c2_1_1 from "./assets/ln-story-c2-1-1.mp3";
import ln_story_c2_1_2 from "./assets/ln-story-c2-1-2.mp3";
import ln_story_c2_1_3 from "./assets/ln-story-c2-1-3.mp3";
import ln_story_c2_1_4 from "./assets/ln-story-c2-1-4.mp3";
import ln_story_c2_1_5 from "./assets/ln-story-c2-1-5.mp3";
import ln_story_c2_1_6 from "./assets/ln-story-c2-1-6.mp3";
import ln_story_c2_1_7 from "./assets/ln-story-c2-1-7.mp3";
import ln_story_c2_1_8 from "./assets/ln-story-c2-1-8.mp3";
import ln_story_c2_1_9 from "./assets/ln-story-c2-1-9.mp3";
import ln_story_c2_2_0 from "./assets/ln-story-c2-2-0.mp3";
import ln_story_c2_2_1 from "./assets/ln-story-c2-2-1.mp3";
import ln_story_c2_2_2 from "./assets/ln-story-c2-2-2.mp3";
import ln_story_c2_2_3 from "./assets/ln-story-c2-2-3.mp3";
import ln_story_c2_2_4 from "./assets/ln-story-c2-2-4.mp3";
import ln_story_c2_2_5 from "./assets/ln-story-c2-2-5.mp3";
import ln_story_c2_2_6 from "./assets/ln-story-c2-2-6.mp3";
import ln_story_c2_2_7 from "./assets/ln-story-c2-2-7.mp3";
import ln_story_c2_2_8 from "./assets/ln-story-c2-2-8.mp3";
import ln_story_c2_2_9 from "./assets/ln-story-c2-2-9.mp3";

export interface ListeningLessonData {
  id: string;
  cat: string;
  title: string;
  level: string;
  focus: string;
  items: DictationItem[];
}

export const NEW_LISTENING_LESSONS: ListeningLessonData[] = [
  {
    id: "new-kids-a1-1",
    cat: "stories-kids",
    title: "Pip the Little Bird",
    level: "A1",
    focus: "Động vật và màu sắc",
    items: [
      { id: "ln-kids-a1-1-0", audio: ln_kids_a1_1_0, text: "Pip is a little blue bird.", meaning: "Pip là một chú chim nhỏ màu xanh.", focus: "Động vật và màu sắc", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-1-1", audio: ln_kids_a1_1_1, text: "Pip lives in a tall green tree.", meaning: "Pip sống trên một cây xanh cao.", focus: "Động vật và màu sắc", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-1-2", audio: ln_kids_a1_1_2, text: "Every morning, Pip sings a happy song.", meaning: "Mỗi buổi sáng, Pip hát một bài hát vui.", focus: "Động vật và màu sắc", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-1-3", audio: ln_kids_a1_1_3, text: "One day, Pip sees a red apple.", meaning: "Một ngày, Pip nhìn thấy một quả táo đỏ.", focus: "Động vật và màu sắc", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-1-4", audio: ln_kids_a1_1_4, text: "The apple is big and sweet.", meaning: "Quả táo to và ngọt.", focus: "Động vật và màu sắc", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-1-5", audio: ln_kids_a1_1_5, text: "Pip calls his friends to share it.", meaning: "Pip gọi bạn bè đến chia sẻ.", focus: "Động vật và màu sắc", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-1-6", audio: ln_kids_a1_1_6, text: "They eat and laugh together.", meaning: "Chúng ăn và cười cùng nhau.", focus: "Động vật và màu sắc", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-1-7", audio: ln_kids_a1_1_7, text: "Pip is happy with his friends.", meaning: "Pip hạnh phúc bên bạn bè.", focus: "Động vật và màu sắc", topic: "Stories for Kids", level: "A1" },
    ],
  },
  {
    id: "new-kids-a1-2",
    cat: "stories-kids",
    title: "Nora's Yellow Boots",
    level: "A1",
    focus: "Thời tiết và quần áo",
    items: [
      { id: "ln-kids-a1-2-0", audio: ln_kids_a1_2_0, text: "Nora has yellow boots.", meaning: "Nora có đôi ủng màu vàng.", focus: "Thời tiết và quần áo", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-2-1", audio: ln_kids_a1_2_1, text: "Today, rain falls on the street.", meaning: "Hôm nay, mưa rơi trên phố.", focus: "Thời tiết và quần áo", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-2-2", audio: ln_kids_a1_2_2, text: "Nora jumps in a small puddle.", meaning: "Nora nhảy vào một vũng nước nhỏ.", focus: "Thời tiết và quần áo", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-2-3", audio: ln_kids_a1_2_3, text: "Splash! Water goes up high.", meaning: "Tóe! Nước bắn lên cao.", focus: "Thời tiết và quần áo", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-2-4", audio: ln_kids_a1_2_4, text: "Her dog runs beside her.", meaning: "Chú chó của cô bé chạy bên cạnh.", focus: "Thời tiết và quần áo", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-2-5", audio: ln_kids_a1_2_5, text: "They play near the park gate.", meaning: "Chúng chơi gần cổng công viên.", focus: "Thời tiết và quần áo", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-2-6", audio: ln_kids_a1_2_6, text: "Mother calls them for hot soup.", meaning: "Mẹ gọi chúng về ăn súp nóng.", focus: "Thời tiết và quần áo", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-2-7", audio: ln_kids_a1_2_7, text: "Nora puts her boots by the door.", meaning: "Nora đặt ủng cạnh cửa.", focus: "Thời tiết và quần áo", topic: "Stories for Kids", level: "A1" },
    ],
  },
  {
    id: "new-kids-a1-3",
    cat: "stories-kids",
    title: "The Sleepy Moon",
    level: "A1",
    focus: "Ban đêm và giấc ngủ",
    items: [
      { id: "ln-kids-a1-3-0", audio: ln_kids_a1_3_0, text: "The moon is round and bright.", meaning: "Mặt trăng tròn và sáng.", focus: "Ban đêm và giấc ngủ", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-3-1", audio: ln_kids_a1_3_1, text: "Stars shine in the dark sky.", meaning: "Các ngôi sao tỏa sáng trên bầu trời tối.", focus: "Ban đêm và giấc ngủ", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-3-2", audio: ln_kids_a1_3_2, text: "A little owl opens its eyes.", meaning: "Một chú cú nhỏ mở mắt.", focus: "Ban đêm và giấc ngủ", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-3-3", audio: ln_kids_a1_3_3, text: "The owl flies over quiet houses.", meaning: "Chú cú bay qua những ngôi nhà yên tĩnh.", focus: "Ban đêm và giấc ngủ", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-3-4", audio: ln_kids_a1_3_4, text: "Children sleep in warm beds.", meaning: "Trẻ em ngủ trên giường ấm.", focus: "Ban đêm và giấc ngủ", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-3-5", audio: ln_kids_a1_3_5, text: "A cat dreams near the window.", meaning: "Một chú mèo mơ gần cửa sổ.", focus: "Ban đêm và giấc ngủ", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-3-6", audio: ln_kids_a1_3_6, text: "The moon watches over the town.", meaning: "Mặt trăng trông nom thị trấn.", focus: "Ban đêm và giấc ngủ", topic: "Stories for Kids", level: "A1" },
      { id: "ln-kids-a1-3-7", audio: ln_kids_a1_3_7, text: "Good night, little town.", meaning: "Chúc ngủ ngon, thị trấn nhỏ.", focus: "Ban đêm và giấc ngủ", topic: "Stories for Kids", level: "A1" },
    ],
  },
  {
    id: "new-kids-a2-1",
    cat: "stories-kids",
    title: "The Kite Festival",
    level: "A2",
    focus: "Lễ hội và gió",
    items: [
      { id: "ln-kids-a2-1-0", audio: ln_kids_a2_1_0, text: "Every spring, children in the village make colourful kites.", meaning: "Mỗi mùa xuân, trẻ em trong làng làm diều nhiều màu.", focus: "Lễ hội và gió", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-1-1", audio: ln_kids_a2_1_1, text: "Leo painted a dragon on his kite.", meaning: "Leo vẽ một con rồng lên diều của mình.", focus: "Lễ hội và gió", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-1-2", audio: ln_kids_a2_1_2, text: "His sister chose bright stars and a silver moon.", meaning: "Em gái cậu chọn những ngôi sao sáng và mặt trăng bạc.", focus: "Lễ hội và gió", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-1-3", audio: ln_kids_a2_1_3, text: "On the festival day, the wind was strong and friendly.", meaning: "Vào ngày lễ hội, gió mạnh và dễ chịu.", focus: "Lễ hội và gió", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-1-4", audio: ln_kids_a2_1_4, text: "Hundreds of kites rose above the river.", meaning: "Hàng trăm chiếc diều bay lên trên sông.", focus: "Lễ hội và gió", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-1-5", audio: ln_kids_a2_1_5, text: "Leo's dragon danced higher than all the others.", meaning: "Con rồng của Leo nhảy múa cao hơn tất cả.", focus: "Lễ hội và gió", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-1-6", audio: ln_kids_a2_1_6, text: "Suddenly, its string broke and it flew toward the hills.", meaning: "Đột nhiên, dây đứt và diều bay về phía đồi.", focus: "Lễ hội và gió", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-1-7", audio: ln_kids_a2_1_7, text: "Leo laughed and said the dragon wanted an adventure.", meaning: "Leo cười và nói con rồng muốn một cuộc phiêu lưu.", focus: "Lễ hội và gió", topic: "Stories for Kids", level: "A2" },
    ],
  },
  {
    id: "new-kids-a2-2",
    cat: "stories-kids",
    title: "Grandma's Garden Club",
    level: "A2",
    focus: "Cây cối và làm việc nhóm",
    items: [
      { id: "ln-kids-a2-2-0", audio: ln_kids_a2_2_0, text: "Grandma Rosa invited the neighbourhood children to her garden.", meaning: "Bà Rosa mời trẻ em trong khu đến vườn của bà.", focus: "Cây cối và làm việc nhóm", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-2-1", audio: ln_kids_a2_2_1, text: "Each child planted a seed in a small pot.", meaning: "Mỗi em trồng một hạt giống vào chậu nhỏ.", focus: "Cây cối và làm việc nhóm", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-2-2", audio: ln_kids_a2_2_2, text: "They watered the pots every morning before school.", meaning: "Chúng tưới chậu mỗi sáng trước giờ học.", focus: "Cây cối và làm việc nhóm", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-2-3", audio: ln_kids_a2_2_3, text: "Some seeds grew quickly, but others needed more time.", meaning: "Một số hạt nảy mầm nhanh, số khác cần nhiều thời gian hơn.", focus: "Cây cối và làm việc nhóm", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-2-4", audio: ln_kids_a2_2_4, text: "Grandma taught them to be patient and gentle.", meaning: "Bà dạy chúng kiên nhẫn và nhẹ nhàng.", focus: "Cây cối và làm việc nhóm", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-2-5", audio: ln_kids_a2_2_5, text: "By summer, tomatoes, beans, and sunflowers filled the garden.", meaning: "Đến mùa hè, cà chua, đậu và hoa hướng dương đầy vườn.", focus: "Cây cối và làm việc nhóm", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-2-6", audio: ln_kids_a2_2_6, text: "The children cooked a big salad together.", meaning: "Trẻ em cùng nấu một món salad lớn.", focus: "Cây cối và làm việc nhóm", topic: "Stories for Kids", level: "A2" },
      { id: "ln-kids-a2-2-7", audio: ln_kids_a2_2_7, text: "Grandma said gardens grow best with many hands.", meaning: "Bà nói vườn phát triển tốt nhất với nhiều bàn tay.", focus: "Cây cối và làm việc nhóm", topic: "Stories for Kids", level: "A2" },
    ],
  },
  {
    id: "new-kids-b1-1",
    cat: "stories-kids",
    title: "The Lighthouse Cat",
    level: "B1",
    focus: "Kể chuyện và lòng dũng cảm",
    items: [
      { id: "ln-kids-b1-1-0", audio: ln_kids_b1_1_0, text: "Milo the cat lived in a lighthouse at the edge of the harbour.", meaning: "Mèo Milo sống trong ngọn hải đăng ở rìa bến cảng.", focus: "Kể chuyện và lòng dũng cảm", topic: "Stories for Kids", level: "B1" },
      { id: "ln-kids-b1-1-1", audio: ln_kids_b1_1_1, text: "Every evening, he watched the keeper light the great lamp.", meaning: "Mỗi tối, nó nhìn người giữ hải đăng thắp ngọn đèn lớn.", focus: "Kể chuyện và lòng dũng cảm", topic: "Stories for Kids", level: "B1" },
      { id: "ln-kids-b1-1-2", audio: ln_kids_b1_1_2, text: "One stormy night, the keeper slipped on the stairs and hurt his leg.", meaning: "Một đêm bão, người giữ hải đăng trượt cầu thang và đau chân.", focus: "Kể chuyện và lòng dũng cảm", topic: "Stories for Kids", level: "B1" },
      { id: "ln-kids-b1-1-3", audio: ln_kids_b1_1_3, text: "Milo ran to the village and scratched at the doctor's door.", meaning: "Milo chạy đến làng và cào cửa nhà bác sĩ.", focus: "Kể chuyện và lòng dũng cảm", topic: "Stories for Kids", level: "B1" },
      { id: "ln-kids-b1-1-4", audio: ln_kids_b1_1_4, text: "The doctor followed him through the rain to the lighthouse.", meaning: "Bác sĩ theo nó qua mưa đến hải đăng.", focus: "Kể chuyện và lòng dũng cảm", topic: "Stories for Kids", level: "B1" },
      { id: "ln-kids-b1-1-5", audio: ln_kids_b1_1_5, text: "Together, they climbed the stairs and lit the lamp just in time.", meaning: "Cùng nhau, họ leo cầu thang và thắp đèn vừa kịp lúc.", focus: "Kể chuyện và lòng dũng cảm", topic: "Stories for Kids", level: "B1" },
      { id: "ln-kids-b1-1-6", audio: ln_kids_b1_1_6, text: "A fishing boat saw the light and turned safely toward home.", meaning: "Một thuyền cá nhìn thấy ánh sáng và quay về nhà an toàn.", focus: "Kể chuyện và lòng dũng cảm", topic: "Stories for Kids", level: "B1" },
      { id: "ln-kids-b1-1-7", audio: ln_kids_b1_1_7, text: "From that night, Milo received a warm bowl of fish every evening.", meaning: "Từ đêm đó, Milo nhận một bát cá ấm mỗi tối.", focus: "Kể chuyện và lòng dũng cảm", topic: "Stories for Kids", level: "B1" },
    ],
  },
  {
    id: "new-kids-b2-1",
    cat: "stories-kids",
    title: "The Map in the Attic",
    level: "B2",
    focus: "Phiêu lưu và suy luận",
    items: [
      { id: "ln-kids-b2-1-0", audio: ln_kids_b2_1_0, text: "While cleaning her grandmother's attic, Sofia discovered a map drawn on the back of a theatre poster.", meaning: "Khi dọn gác xép của bà, Sofia phát hiện bản đồ vẽ sau tấm áp phích nhà hát.", focus: "Phiêu lưu và suy luận", topic: "Stories for Kids", level: "B2" },
      { id: "ln-kids-b2-1-1", audio: ln_kids_b2_1_1, text: "The map showed streets that no longer existed and a garden hidden behind the old station.", meaning: "Bản đồ cho thấy những con phố không còn tồn tại và khu vườn giấu sau nhà ga cũ.", focus: "Phiêu lưu và suy luận", topic: "Stories for Kids", level: "B2" },
      { id: "ln-kids-b2-1-2", audio: ln_kids_b2_1_2, text: "Sofia compared it with a modern map and noticed one building appeared in both.", meaning: "Sofia so sánh với bản đồ hiện đại và nhận thấy một tòa nhà xuất hiện ở cả hai.", focus: "Phiêu lưu và suy luận", topic: "Stories for Kids", level: "B2" },
      { id: "ln-kids-b2-1-3", audio: ln_kids_b2_1_3, text: "Behind that building, she found a narrow gate covered in ivy.", meaning: "Sau tòa nhà đó, cô tìm thấy cánh cổng hẹp phủ dây thường xuân.", focus: "Phiêu lưu và suy luận", topic: "Stories for Kids", level: "B2" },
      { id: "ln-kids-b2-1-4", audio: ln_kids_b2_1_4, text: "Inside lay a forgotten garden where neighbours once grew vegetables during hard times.", meaning: "Bên trong là khu vườn bị lãng quên nơi hàng xóm từng trồng rau trong thời khó khăn.", focus: "Phiêu lưu và suy luận", topic: "Stories for Kids", level: "B2" },
      { id: "ln-kids-b2-1-5", audio: ln_kids_b2_1_5, text: "Sofia invited her classmates to help clear the paths and repair the benches.", meaning: "Sofia mời bạn cùng lớp giúp dọn lối đi và sửa ghế.", focus: "Phiêu lưu và suy luận", topic: "Stories for Kids", level: "B2" },
      { id: "ln-kids-b2-1-6", audio: ln_kids_b2_1_6, text: "By autumn, the garden had become a reading corner for the whole street.", meaning: "Đến mùa thu, khu vườn trở thành góc đọc sách cho cả phố.", focus: "Phiêu lưu và suy luận", topic: "Stories for Kids", level: "B2" },
      { id: "ln-kids-b2-1-7", audio: ln_kids_b2_1_7, text: "The old map now hangs in the library, beside a new one drawn by Sofia.", meaning: "Bản đồ cũ giờ treo trong thư viện, cạnh bản đồ mới Sofia vẽ.", focus: "Phiêu lưu và suy luận", topic: "Stories for Kids", level: "B2" },
    ],
  },
  {
    id: "new-kids-c1-1",
    cat: "stories-kids",
    title: "The Orchestra of Rain",
    level: "C1",
    focus: "Hình ảnh thơ và âm thanh",
    items: [
      { id: "ln-kids-c1-1-0", audio: ln_kids_c1_1_0, text: "In the city of Bellwater, rain was not merely weather but a kind of music everyone claimed to understand.", meaning: "Ở thành phố Bellwater, mưa không chỉ là thời tiết mà là một loại âm nhạc ai cũng cho rằng mình hiểu.", focus: "Hình ảnh thơ và âm thanh", topic: "Stories for Kids", level: "C1" },
      { id: "ln-kids-c1-1-1", audio: ln_kids_c1_1_1, text: "Tin roofs drummed in quick rhythms, while stone courtyards answered with slower, deeper notes.", meaning: "Mái tôn gõ nhịp nhanh, trong khi sân đá đáp lại bằng những nốt chậm và trầm hơn.", focus: "Hình ảnh thơ và âm thanh", topic: "Stories for Kids", level: "C1" },
      { id: "ln-kids-c1-1-2", audio: ln_kids_c1_1_2, text: "Young conductor Ada spent each storm recording sounds from windows, bridges, and market awnings.", meaning: "Nhạc trưởng trẻ Ada dành mỗi cơn bão ghi âm từ cửa sổ, cầu và mái hiên chợ.", focus: "Hình ảnh thơ và âm thanh", topic: "Stories for Kids", level: "C1" },
      { id: "ln-kids-c1-1-3", audio: ln_kids_c1_1_3, text: "She arranged the recordings into a symphony that premiered during the driest week of the year.", meaning: "Cô sắp xếp bản ghi thành bản giao hưởng ra mắt trong tuần khô nhất năm.", focus: "Hình ảnh thơ và âm thanh", topic: "Stories for Kids", level: "C1" },
      { id: "ln-kids-c1-1-4", audio: ln_kids_c1_1_4, text: "Audiences arrived sceptical, then fell silent as familiar streets seemed to sing around them.", meaning: "Khán giả đến với hoài nghi, rồi im lặng khi những con phố quen thuộc dường như hát quanh họ.", focus: "Hình ảnh thơ và âm thanh", topic: "Stories for Kids", level: "C1" },
      { id: "ln-kids-c1-1-5", audio: ln_kids_c1_1_5, text: "Critics praised the work for transforming inconvenience into collective memory.", meaning: "Giới phê bình khen tác phẩm biến sự bất tiện thành ký ức tập thể.", focus: "Hình ảnh thơ và âm thanh", topic: "Stories for Kids", level: "C1" },
      { id: "ln-kids-c1-1-6", audio: ln_kids_c1_1_6, text: "Ada insisted the true composer was the city itself.", meaning: "Ada khẳng định nhà soạn nhạc thật sự là chính thành phố.", focus: "Hình ảnh thơ và âm thanh", topic: "Stories for Kids", level: "C1" },
      { id: "ln-kids-c1-1-7", audio: ln_kids_c1_1_7, text: "She merely taught its citizens how to listen.", meaning: "Cô chỉ dạy người dân cách lắng nghe.", focus: "Hình ảnh thơ và âm thanh", topic: "Stories for Kids", level: "C1" },
    ],
  },
  {
    id: "new-news-a1-1",
    cat: "news",
    title: "Sunny Weekend in the City",
    level: "A1",
    focus: "Thời tiết đơn giản",
    items: [
      { id: "ln-news-a1-1-0", audio: ln_news_a1_1_0, text: "Good morning. Today is sunny in the city.", meaning: "Chào buổi sáng. Hôm nay trời nắng trong thành phố.", focus: "Thời tiết đơn giản", topic: "News", level: "A1" },
      { id: "ln-news-a1-1-1", audio: ln_news_a1_1_1, text: "The temperature is twenty-eight degrees.", meaning: "Nhiệt độ là hai mươi tám độ.", focus: "Thời tiết đơn giản", topic: "News", level: "A1" },
      { id: "ln-news-a1-1-2", audio: ln_news_a1_1_2, text: "Many families are going to the park.", meaning: "Nhiều gia đình đang đến công viên.", focus: "Thời tiết đơn giản", topic: "News", level: "A1" },
      { id: "ln-news-a1-1-3", audio: ln_news_a1_1_3, text: "Children are playing near the lake.", meaning: "Trẻ em đang chơi gần hồ.", focus: "Thời tiết đơn giản", topic: "News", level: "A1" },
      { id: "ln-news-a1-1-4", audio: ln_news_a1_1_4, text: "Buses are running on time today.", meaning: "Xe buýt chạy đúng giờ hôm nay.", focus: "Thời tiết đơn giản", topic: "News", level: "A1" },
      { id: "ln-news-a1-1-5", audio: ln_news_a1_1_5, text: "Tomorrow, there may be light rain.", meaning: "Ngày mai, có thể có mưa nhẹ.", focus: "Thời tiết đơn giản", topic: "News", level: "A1" },
      { id: "ln-news-a1-1-6", audio: ln_news_a1_1_6, text: "Please take an umbrella with you.", meaning: "Hãy mang theo ô.", focus: "Thời tiết đơn giản", topic: "News", level: "A1" },
      { id: "ln-news-a1-1-7", audio: ln_news_a1_1_7, text: "That is the weather news for today.", meaning: "Đó là tin thời tiết hôm nay.", focus: "Thời tiết đơn giản", topic: "News", level: "A1" },
    ],
  },
  {
    id: "new-news-a2-1",
    cat: "news",
    title: "New Library Opens Downtown",
    level: "A2",
    focus: "Tin địa phương",
    items: [
      { id: "ln-news-a2-1-0", audio: ln_news_a2_1_0, text: "A new public library opened in the city centre this morning.", meaning: "Một thư viện công cộng mới mở ở trung tâm thành phố sáng nay.", focus: "Tin địa phương", topic: "News", level: "A2" },
      { id: "ln-news-a2-1-1", audio: ln_news_a2_1_1, text: "Hundreds of people waited outside before the doors opened.", meaning: "Hàng trăm người chờ bên ngoài trước khi cửa mở.", focus: "Tin địa phương", topic: "News", level: "A2" },
      { id: "ln-news-a2-1-2", audio: ln_news_a2_1_2, text: "The library has quiet study rooms and a children's area.", meaning: "Thư viện có phòng học yên tĩnh và khu vực trẻ em.", focus: "Tin địa phương", topic: "News", level: "A2" },
      { id: "ln-news-a2-1-3", audio: ln_news_a2_1_3, text: "Visitors can borrow books, films, and board games.", meaning: "Khách có thể mượn sách, phim và trò chơi bàn.", focus: "Tin địa phương", topic: "News", level: "A2" },
      { id: "ln-news-a2-1-4", audio: ln_news_a2_1_4, text: "Local students said the free internet will help their homework.", meaning: "Học sinh địa phương nói internet miễn phí sẽ giúp bài tập của họ.", focus: "Tin địa phương", topic: "News", level: "A2" },
      { id: "ln-news-a2-1-5", audio: ln_news_a2_1_5, text: "The mayor promised to keep the library open every evening.", meaning: "Thị trưởng hứa giữ thư viện mở mỗi tối.", focus: "Tin địa phương", topic: "News", level: "A2" },
      { id: "ln-news-a2-1-6", audio: ln_news_a2_1_6, text: "A reading festival will take place there next month.", meaning: "Một lễ hội đọc sách sẽ diễn ra ở đó tháng tới.", focus: "Tin địa phương", topic: "News", level: "A2" },
      { id: "ln-news-a2-1-7", audio: ln_news_a2_1_7, text: "Entry is free for everyone.", meaning: "Vào cửa miễn phí cho mọi người.", focus: "Tin địa phương", topic: "News", level: "A2" },
    ],
  },
  {
    id: "new-news-b1-1",
    cat: "news",
    title: "City Expands Night Bus Service",
    level: "B1",
    focus: "Giao thông và chính sách",
    items: [
      { id: "ln-news-b1-1-0", audio: ln_news_b1_1_0, text: "The city council has announced a major expansion of its night bus service.", meaning: "Hội đồng thành phố thông báo mở rộng lớn dịch vụ xe buýt đêm.", focus: "Giao thông và chính sách", topic: "News", level: "B1" },
      { id: "ln-news-b1-1-1", audio: ln_news_b1_1_1, text: "From next month, buses will run every twenty minutes until two in the morning.", meaning: "Từ tháng tới, xe buýt chạy mỗi hai mươi phút đến hai giờ sáng.", focus: "Giao thông và chính sách", topic: "News", level: "B1" },
      { id: "ln-news-b1-1-2", audio: ln_news_b1_1_2, text: "Officials say the change will help hospital staff, restaurant workers, and students.", meaning: "Quan chức nói thay đổi sẽ giúp nhân viên bệnh viện, nhà hàng và sinh viên.", focus: "Giao thông và chính sách", topic: "News", level: "B1" },
      { id: "ln-news-b1-1-3", audio: ln_news_b1_1_3, text: "Passenger groups welcomed the decision but asked for better lighting at stops.", meaning: "Nhóm hành khách hoan nghênh quyết định nhưng yêu cầu ánh sáng tốt hơn tại điểm dừng.", focus: "Giao thông và chính sách", topic: "News", level: "B1" },
      { id: "ln-news-b1-1-4", audio: ln_news_b1_1_4, text: "The transport department will also introduce a single ticket for bus and metro journeys.", meaning: "Sở giao thông cũng giới thiệu vé chung cho xe buýt và tàu điện ngầm.", focus: "Giao thông và chính sách", topic: "News", level: "B1" },
      { id: "ln-news-b1-1-5", audio: ln_news_b1_1_5, text: "Critics warn that the programme may cost more than expected.", meaning: "Người phê bình cảnh báo chương trình có thể tốn hơn dự kiến.", focus: "Giao thông và chính sách", topic: "News", level: "B1" },
      { id: "ln-news-b1-1-6", audio: ln_news_b1_1_6, text: "The council says savings from reduced road repairs will cover part of the cost.", meaning: "Hội đồng nói tiết kiệm từ giảm sửa đường sẽ bù một phần chi phí.", focus: "Giao thông và chính sách", topic: "News", level: "B1" },
      { id: "ln-news-b1-1-7", audio: ln_news_b1_1_7, text: "A public review is planned after the first six months.", meaning: "Đánh giá công khai được lên kế hoạch sau sáu tháng đầu.", focus: "Giao thông và chính sách", topic: "News", level: "B1" },
    ],
  },
  {
    id: "new-news-b1-2",
    cat: "news",
    title: "Farmers Turn to Solar Pumps",
    level: "B1",
    focus: "Nông nghiệp và năng lượng",
    items: [
      { id: "ln-news-b1-2-0", audio: ln_news_b1_2_0, text: "Farmers in the southern valley are replacing diesel pumps with solar-powered systems.", meaning: "Nông dân ở thung lũng phía nam đang thay máy bơm dầu bằng hệ thống năng lượng mặt trời.", focus: "Nông nghiệp và năng lượng", topic: "News", level: "B1" },
      { id: "ln-news-b1-2-1", audio: ln_news_b1_2_1, text: "The new pumps draw water during daylight and store it in raised tanks.", meaning: "Máy bơm mới lấy nước ban ngày và trữ trong bể cao.", focus: "Nông nghiệp và năng lượng", topic: "News", level: "B1" },
      { id: "ln-news-b1-2-2", audio: ln_news_b1_2_2, text: "Growers report lower fuel costs and fewer breakdowns during the dry season.", meaning: "Người trồng báo chi phí nhiên liệu thấp hơn và ít hỏng hóc mùa khô.", focus: "Nông nghiệp và năng lượng", topic: "News", level: "B1" },
      { id: "ln-news-b1-2-3", audio: ln_news_b1_2_3, text: "A local cooperative helps members buy panels through shared loans.", meaning: "Một hợp tác xã địa phương giúp thành viên mua tấm pin qua vay chung.", focus: "Nông nghiệp và năng lượng", topic: "News", level: "B1" },
      { id: "ln-news-b1-2-4", audio: ln_news_b1_2_4, text: "Technicians from the agricultural college train farmers to maintain the equipment.", meaning: "Kỹ thuật viên trường nông nghiệp đào tạo nông dân bảo trì thiết bị.", focus: "Nông nghiệp và năng lượng", topic: "News", level: "B1" },
      { id: "ln-news-b1-2-5", audio: ln_news_b1_2_5, text: "Some farmers remain concerned about cloudy weeks and battery prices.", meaning: "Một số nông dân lo ngại tuần nhiều mây và giá pin.", focus: "Nông nghiệp và năng lượng", topic: "News", level: "B1" },
      { id: "ln-news-b1-2-6", audio: ln_news_b1_2_6, text: "The provincial government has promised subsidies for small farms.", meaning: "Chính quyền tỉnh hứa trợ cấp cho trang trại nhỏ.", focus: "Nông nghiệp và năng lượng", topic: "News", level: "B1" },
      { id: "ln-news-b1-2-7", audio: ln_news_b1_2_7, text: "If the pilot succeeds, the scheme may expand to three more districts.", meaning: "Nếu thí điểm thành công, chương trình có thể mở rộng thêm ba huyện.", focus: "Nông nghiệp và năng lượng", topic: "News", level: "B1" },
    ],
  },
  {
    id: "new-news-b2-1",
    cat: "news",
    title: "Hospitals Test AI Triage Support",
    level: "B2",
    focus: "Y tế và công nghệ",
    items: [
      { id: "ln-news-b2-1-0", audio: ln_news_b2_1_0, text: "Several hospitals are testing software designed to help nurses prioritise emergency patients.", meaning: "Một số bệnh viện thử phần mềm giúp y tá ưu tiên bệnh nhân cấp cứu.", focus: "Y tế và công nghệ", topic: "News", level: "B2" },
      { id: "ln-news-b2-1-1", audio: ln_news_b2_1_1, text: "The system analyses symptoms, vital signs, and medical history before suggesting a triage category.", meaning: "Hệ thống phân tích triệu chứng, dấu hiệu sinh tồn và tiền sử trước khi đề xuất mức phân loại.", focus: "Y tế và công nghệ", topic: "News", level: "B2" },
      { id: "ln-news-b2-1-2", audio: ln_news_b2_1_2, text: "Doctors emphasise that final decisions remain with clinical staff.", meaning: "Bác sĩ nhấn mạnh quyết định cuối cùng thuộc về nhân viên lâm sàng.", focus: "Y tế và công nghệ", topic: "News", level: "B2" },
      { id: "ln-news-b2-1-3", audio: ln_news_b2_1_3, text: "Early results suggest waiting times for the most urgent cases have fallen.", meaning: "Kết quả ban đầu cho thấy thời gian chờ ca khẩn nhất đã giảm.", focus: "Y tế và công nghệ", topic: "News", level: "B2" },
      { id: "ln-news-b2-1-4", audio: ln_news_b2_1_4, text: "Patient advocates are demanding clearer rules on how personal data is stored.", meaning: "Người bảo vệ bệnh nhân yêu cầu quy định rõ hơn về lưu trữ dữ liệu cá nhân.", focus: "Y tế và công nghệ", topic: "News", level: "B2" },
      { id: "ln-news-b2-1-5", audio: ln_news_b2_1_5, text: "The health ministry says independent auditors will review the trial.", meaning: "Bộ y tế nói kiểm toán độc lập sẽ rà soát thử nghiệm.", focus: "Y tế và công nghệ", topic: "News", level: "B2" },
      { id: "ln-news-b2-1-6", audio: ln_news_b2_1_6, text: "Hospitals must also train staff to recognise when the software is uncertain.", meaning: "Bệnh viện cũng phải đào tạo nhân viên nhận biết khi phần mềm không chắc chắn.", focus: "Y tế và công nghệ", topic: "News", level: "B2" },
      { id: "ln-news-b2-1-7", audio: ln_news_b2_1_7, text: "A full evaluation will be published before any national rollout.", meaning: "Đánh giá đầy đủ sẽ được công bố trước khi triển khai toàn quốc.", focus: "Y tế và công nghệ", topic: "News", level: "B2" },
    ],
  },
  {
    id: "new-news-b2-2",
    cat: "news",
    title: "Coastal Towns Prepare for Higher Tides",
    level: "B2",
    focus: "Môi trường và quy hoạch",
    items: [
      { id: "ln-news-b2-2-0", audio: ln_news_b2_2_0, text: "Coastal towns are revising building rules as seasonal tides reach further inland.", meaning: "Thị trấn ven biển sửa quy định xây dựng khi thủy triều mùa vào sâu hơn.", focus: "Môi trường và quy hoạch", topic: "News", level: "B2" },
      { id: "ln-news-b2-2-1", audio: ln_news_b2_2_1, text: "Engineers recommend raising ground floors and restoring wetlands that absorb floodwater.", meaning: "Kỹ sư khuyến nghị nâng tầng trệt và khôi phục đất ngập nước hấp thụ nước lũ.", focus: "Môi trường và quy hoạch", topic: "News", level: "B2" },
      { id: "ln-news-b2-2-2", audio: ln_news_b2_2_2, text: "Fishing communities worry that new restrictions may push younger families away.", meaning: "Cộng đồng ngư dân lo hạn chế mới đẩy gia đình trẻ rời đi.", focus: "Môi trường và quy hoạch", topic: "News", level: "B2" },
      { id: "ln-news-b2-2-3", audio: ln_news_b2_2_3, text: "Local councils are offering grants for flood-resistant doors and drainage.", meaning: "Hội đồng địa phương trợ cấp cửa chống lũ và thoát nước.", focus: "Môi trường và quy hoạch", topic: "News", level: "B2" },
      { id: "ln-news-b2-2-4", audio: ln_news_b2_2_4, text: "Insurance companies have begun mapping risk street by street.", meaning: "Công ty bảo hiểm bắt đầu lập bản đồ rủi ro từng phố.", focus: "Môi trường và quy hoạch", topic: "News", level: "B2" },
      { id: "ln-news-b2-2-5", audio: ln_news_b2_2_5, text: "Residents say transparent maps are preferable to sudden premium increases.", meaning: "Người dân nói bản đồ minh bạch tốt hơn tăng phí đột ngột.", focus: "Môi trường và quy hoạch", topic: "News", level: "B2" },
      { id: "ln-news-b2-2-6", audio: ln_news_b2_2_6, text: "A regional conference next week will compare adaptation plans.", meaning: "Hội nghị khu vực tuần tới sẽ so sánh kế hoạch thích ứng.", focus: "Môi trường và quy hoạch", topic: "News", level: "B2" },
      { id: "ln-news-b2-2-7", audio: ln_news_b2_2_7, text: "Officials acknowledge that no single defence can hold back every storm.", meaning: "Quan chức thừa nhận không biện pháp phòng thủ nào ngăn được mọi cơn bão.", focus: "Môi trường và quy hoạch", topic: "News", level: "B2" },
    ],
  },
  {
    id: "new-news-c1-1",
    cat: "news",
    title: "Central Banks Signal Cautious Path",
    level: "C1",
    focus: "Kinh tế vĩ mô",
    items: [
      { id: "ln-news-c1-1-0", audio: ln_news_c1_1_0, text: "Central bankers have signalled a cautious approach to interest rates amid conflicting economic indicators.", meaning: "Các ngân hàng trung ương báo hiệu cách tiếp cận thận trọng với lãi suất giữa các chỉ số kinh tế trái chiều.", focus: "Kinh tế vĩ mô", topic: "News", level: "C1" },
      { id: "ln-news-c1-1-1", audio: ln_news_c1_1_1, text: "Inflation continues to ease, yet wage growth remains stronger than policymakers anticipated.", meaning: "Lạm phát tiếp tục giảm, nhưng tăng lương vẫn mạnh hơn nhà hoạch định dự đoán.", focus: "Kinh tế vĩ mô", topic: "News", level: "C1" },
      { id: "ln-news-c1-1-2", audio: ln_news_c1_1_2, text: "Markets, which had priced in rapid cuts, adjusted sharply after the latest statements.", meaning: "Thị trường, vốn kỳ vọng cắt giảm nhanh, điều chỉnh mạnh sau tuyên bố mới nhất.", focus: "Kinh tế vĩ mô", topic: "News", level: "C1" },
      { id: "ln-news-c1-1-3", audio: ln_news_c1_1_3, text: "Analysts warn that premature easing could reignite price pressures in housing and services.", meaning: "Nhà phân tích cảnh báo nới lỏng sớm có thể thổi bùng áp lực giá nhà ở và dịch vụ.", focus: "Kinh tế vĩ mô", topic: "News", level: "C1" },
      { id: "ln-news-c1-1-4", audio: ln_news_c1_1_4, text: "At the same time, small businesses report that borrowing costs are constraining investment.", meaning: "Đồng thời, doanh nghiệp nhỏ báo chi phí vay hạn chế đầu tư.", focus: "Kinh tế vĩ mô", topic: "News", level: "C1" },
      { id: "ln-news-c1-1-5", audio: ln_news_c1_1_5, text: "Governments face pressure to coordinate fiscal measures without undermining monetary credibility.", meaning: "Chính phủ chịu áp lực phối hợp biện pháp tài khóa mà không làm suy yếu uy tín tiền tệ.", focus: "Kinh tế vĩ mô", topic: "News", level: "C1" },
      { id: "ln-news-c1-1-6", audio: ln_news_c1_1_6, text: "The next round of employment data is likely to shape expectations for the autumn.", meaning: "Vòng dữ liệu việc làm tiếp theo có thể định hình kỳ vọng mùa thu.", focus: "Kinh tế vĩ mô", topic: "News", level: "C1" },
      { id: "ln-news-c1-1-7", audio: ln_news_c1_1_7, text: "For households, the message is that relief will arrive gradually rather than suddenly.", meaning: "Với hộ gia đình, thông điệp là sự giảm nhẹ sẽ đến dần dần thay vì đột ngột.", focus: "Kinh tế vĩ mô", topic: "News", level: "C1" },
    ],
  },
  {
    id: "new-news-c2-1",
    cat: "news",
    title: "The Politics of Water",
    level: "C2",
    focus: "Chính sách và tranh luận công",
    items: [
      { id: "ln-news-c2-1-0", audio: ln_news_c2_1_0, text: "Water, ostensibly the most technical of resources, has become the most politically combustible.", meaning: "Nước, bề ngoài là tài nguyên kỹ thuật nhất, đã trở thành thứ dễ bùng nổ chính trị nhất.", focus: "Chính sách và tranh luận công", topic: "News", level: "C2" },
      { id: "ln-news-c2-1-1", audio: ln_news_c2_1_1, text: "Upstream dams promise electricity and flood control, while downstream farmers see an existential threat to their livelihoods.", meaning: "Đập thượng nguồn hứa hẹn điện và kiểm soát lũ, trong khi nông dân hạ nguồn thấy mối đe dọa sinh tồn với sinh kế.", focus: "Chính sách và tranh luận công", topic: "News", level: "C2" },
      { id: "ln-news-c2-1-2", audio: ln_news_c2_1_2, text: "Negotiators invoke historical treaties whose language predates modern hydrology.", meaning: "Nhà đàm phán viện dẫn hiệp ước lịch sử mà ngôn ngữ có trước thủy văn hiện đại.", focus: "Chính sách và tranh luận công", topic: "News", level: "C2" },
      { id: "ln-news-c2-1-3", audio: ln_news_c2_1_3, text: "Scientific panels can model flows with impressive precision, yet they cannot adjudicate fairness.", meaning: "Hội đồng khoa học mô hình hóa dòng chảy chính xác ấn tượng, nhưng không thể phán quyết công bằng.", focus: "Chính sách và tranh luận công", topic: "News", level: "C2" },
      { id: "ln-news-c2-1-4", audio: ln_news_c2_1_4, text: "That task falls to institutions whose legitimacy is itself contested.", meaning: "Nhiệm vụ đó thuộc về các thể chế mà tính chính danh của chính chúng bị tranh cãi.", focus: "Chính sách và tranh luận công", topic: "News", level: "C2" },
      { id: "ln-news-c2-1-5", audio: ln_news_c2_1_5, text: "Diplomats privately concede that ambiguity has sometimes been the price of agreement.", meaning: "Nhà ngoại giao riêng tư thừa nhận sự mơ hồ đôi khi là cái giá của thỏa thuận.", focus: "Chính sách và tranh luận công", topic: "News", level: "C2" },
      { id: "ln-news-c2-1-6", audio: ln_news_c2_1_6, text: "Climate variability, however, is rendering yesterday's compromises increasingly untenable.", meaning: "Tuy nhiên, biến đổi khí hậu khiến thỏa hiệp hôm qua ngày càng không đứng vững.", focus: "Chính sách và tranh luận công", topic: "News", level: "C2" },
      { id: "ln-news-c2-1-7", audio: ln_news_c2_1_7, text: "The coming decade will test whether shared rivers produce shared governance or merely shared grievance.", meaning: "Thập kỷ tới sẽ kiểm chứng sông chung tạo ra quản trị chung hay chỉ bất bình chung.", focus: "Chính sách và tranh luận công", topic: "News", level: "C2" },
    ],
  },
  {
    id: "new-ted-a2-1",
    cat: "ted",
    title: "Why Walking Helps You Think",
    level: "A2",
    focus: "Bài nói ngắn về thói quen",
    items: [
      { id: "ln-ted-a2-1-0", audio: ln_ted_a2_1_0, text: "Have you ever found a good idea while walking?", meaning: "Bạn đã bao giờ tìm thấy ý tưởng hay khi đi bộ chưa?", focus: "Bài nói ngắn về thói quen", topic: "TED Talks", level: "A2" },
      { id: "ln-ted-a2-1-1", audio: ln_ted_a2_1_1, text: "Our brains often work better when our bodies move.", meaning: "Não của chúng ta thường hoạt động tốt hơn khi cơ thể vận động.", focus: "Bài nói ngắn về thói quen", topic: "TED Talks", level: "A2" },
      { id: "ln-ted-a2-1-2", audio: ln_ted_a2_1_2, text: "Walking gives us fresh air and new things to see.", meaning: "Đi bộ cho chúng ta không khí trong lành và điều mới để nhìn.", focus: "Bài nói ngắn về thói quen", topic: "TED Talks", level: "A2" },
      { id: "ln-ted-a2-1-3", audio: ln_ted_a2_1_3, text: "It also helps us feel calm after a busy day.", meaning: "Nó cũng giúp chúng ta bình tĩnh sau ngày bận rộn.", focus: "Bài nói ngắn về thói quen", topic: "TED Talks", level: "A2" },
      { id: "ln-ted-a2-1-4", audio: ln_ted_a2_1_4, text: "You do not need a mountain or a forest.", meaning: "Bạn không cần núi hay rừng.", focus: "Bài nói ngắn về thói quen", topic: "TED Talks", level: "A2" },
      { id: "ln-ted-a2-1-5", audio: ln_ted_a2_1_5, text: "A short walk around your street is enough.", meaning: "Đi bộ ngắn quanh phố là đủ.", focus: "Bài nói ngắn về thói quen", topic: "TED Talks", level: "A2" },
      { id: "ln-ted-a2-1-6", audio: ln_ted_a2_1_6, text: "Leave your phone in your pocket for ten minutes.", meaning: "Để điện thoại trong túi mười phút.", focus: "Bài nói ngắn về thói quen", topic: "TED Talks", level: "A2" },
      { id: "ln-ted-a2-1-7", audio: ln_ted_a2_1_7, text: "Your next idea may be waiting around the corner.", meaning: "Ý tưởng tiếp theo có thể đang chờ quanh góc phố.", focus: "Bài nói ngắn về thói quen", topic: "TED Talks", level: "A2" },
    ],
  },
  {
    id: "new-ted-b1-1",
    cat: "ted",
    title: "The Power of Small Habits",
    level: "B1",
    focus: "Thuyết trình và ví dụ",
    items: [
      { id: "ln-ted-b1-1-0", audio: ln_ted_b1_1_0, text: "We often wait for motivation before we begin something difficult.", meaning: "Chúng ta thường chờ động lực trước khi bắt đầu việc khó.", focus: "Thuyết trình và ví dụ", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-1-1", audio: ln_ted_b1_1_1, text: "But motivation is unreliable, especially on tired or busy days.", meaning: "Nhưng động lực không đáng tin, nhất là ngày mệt hoặc bận.", focus: "Thuyết trình và ví dụ", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-1-2", audio: ln_ted_b1_1_2, text: "A small habit works differently because it asks very little of us.", meaning: "Thói quen nhỏ hoạt động khác vì nó đòi hỏi rất ít.", focus: "Thuyết trình và ví dụ", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-1-3", audio: ln_ted_b1_1_3, text: "Reading two pages a day seems almost too easy to matter.", meaning: "Đọc hai trang mỗi ngày dường như quá dễ để có ý nghĩa.", focus: "Thuyết trình và ví dụ", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-1-4", audio: ln_ted_b1_1_4, text: "After a year, however, those pages become several finished books.", meaning: "Tuy nhiên sau một năm, những trang đó thành vài cuốn sách đã đọc xong.", focus: "Thuyết trình và ví dụ", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-1-5", audio: ln_ted_b1_1_5, text: "The secret is to make the first step obvious and repeatable.", meaning: "Bí quyết là làm bước đầu rõ ràng và lặp lại được.", focus: "Thuyết trình và ví dụ", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-1-6", audio: ln_ted_b1_1_6, text: "Put the book beside your pillow, not inside a closed drawer.", meaning: "Đặt sách cạnh gối, không phải trong ngăn kéo đóng.", focus: "Thuyết trình và ví dụ", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-1-7", audio: ln_ted_b1_1_7, text: "Identity grows from evidence, and small actions provide that evidence daily.", meaning: "Bản sắc lớn lên từ bằng chứng, và hành động nhỏ cung cấp bằng chứng mỗi ngày.", focus: "Thuyết trình và ví dụ", topic: "TED Talks", level: "B1" },
    ],
  },
  {
    id: "new-ted-b1-2",
    cat: "ted",
    title: "Designing Cities for Children",
    level: "B1",
    focus: "Đô thị và cộng đồng",
    items: [
      { id: "ln-ted-b1-2-0", audio: ln_ted_b1_2_0, text: "A city that works for children usually works for everyone.", meaning: "Thành phố phù hợp với trẻ em thường phù hợp với mọi người.", focus: "Đô thị và cộng đồng", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-2-1", audio: ln_ted_b1_2_1, text: "Children need safe crossings, shade, and places to play near home.", meaning: "Trẻ em cần lối qua đường an toàn, bóng mát và nơi chơi gần nhà.", focus: "Đô thị và cộng đồng", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-2-2", audio: ln_ted_b1_2_2, text: "When streets are designed only for cars, families lose independence.", meaning: "Khi phố chỉ thiết kế cho ô tô, gia đình mất sự độc lập.", focus: "Đô thị và cộng đồng", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-2-3", audio: ln_ted_b1_2_3, text: "Parents drive short distances because walking feels dangerous.", meaning: "Phụ huynh lái xe quãng ngắn vì đi bộ cảm thấy nguy hiểm.", focus: "Đô thị và cộng đồng", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-2-4", audio: ln_ted_b1_2_4, text: "Small changes, such as wider pavements, can transform daily life.", meaning: "Thay đổi nhỏ như vỉa hè rộng hơn có thể biến đổi đời sống hằng ngày.", focus: "Đô thị và cộng đồng", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-2-5", audio: ln_ted_b1_2_5, text: "Trees also cool neighbourhoods during hot summers.", meaning: "Cây cũng làm mát khu dân cư mùa hè nóng.", focus: "Đô thị và cộng đồng", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-2-6", audio: ln_ted_b1_2_6, text: "City leaders should ask children where they feel unsafe.", meaning: "Lãnh đạo thành phố nên hỏi trẻ em nơi chúng cảm thấy không an toàn.", focus: "Đô thị và cộng đồng", topic: "TED Talks", level: "B1" },
      { id: "ln-ted-b1-2-7", audio: ln_ted_b1_2_7, text: "Their answers often reveal problems adults have stopped noticing.", meaning: "Câu trả lời của chúng thường lộ ra vấn đề người lớn đã ngừng nhận thấy.", focus: "Đô thị và cộng đồng", topic: "TED Talks", level: "B1" },
    ],
  },
  {
    id: "new-ted-b2-1",
    cat: "ted",
    title: "What Failure Teaches Engineers",
    level: "B2",
    focus: "Kỹ thuật và học từ sai lầm",
    items: [
      { id: "ln-ted-b2-1-0", audio: ln_ted_b2_1_0, text: "Every bridge carries two loads: the weight of traffic and the weight of assumptions.", meaning: "Mỗi cây cầu mang hai tải trọng: trọng lượng giao thông và trọng lượng giả định.", focus: "Kỹ thuật và học từ sai lầm", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-1-1", audio: ln_ted_b2_1_1, text: "When a structure fails, investigators rarely find a single dramatic cause.", meaning: "Khi công trình sụp đổ, nhà điều tra hiếm khi tìm thấy một nguyên nhân kịch tính duy nhất.", focus: "Kỹ thuật và học từ sai lầm", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-1-2", audio: ln_ted_b2_1_2, text: "Instead, they uncover small compromises that accumulated until the margin of safety disappeared.", meaning: "Thay vào đó, họ phát hiện những thỏa hiệp nhỏ tích tụ đến khi biên an toàn biến mất.", focus: "Kỹ thuật và học từ sai lầm", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-1-3", audio: ln_ted_b2_1_3, text: "Good engineering therefore depends on a culture where junior staff can challenge senior decisions.", meaning: "Kỹ thuật tốt vì thế phụ thuộc văn hóa nơi nhân viên trẻ có thể chất vấn quyết định cấp trên.", focus: "Kỹ thuật và học từ sai lầm", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-1-4", audio: ln_ted_b2_1_4, text: "Checklists matter, but they cannot substitute for intellectual honesty.", meaning: "Danh sách kiểm tra quan trọng, nhưng không thay thế sự trung thực trí tuệ.", focus: "Kỹ thuật và học từ sai lầm", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-1-5", audio: ln_ted_b2_1_5, text: "The most dangerous sentence in any project is that a problem has always existed.", meaning: "Câu nguy hiểm nhất trong mọi dự án là vấn đề đã luôn tồn tại.", focus: "Kỹ thuật và học từ sai lầm", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-1-6", audio: ln_ted_b2_1_6, text: "Familiarity can disguise risk as normality.", meaning: "Sự quen thuộc có thể ngụy trang rủi ro thành bình thường.", focus: "Kỹ thuật và học từ sai lầm", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-1-7", audio: ln_ted_b2_1_7, text: "We honour past failures best by designing systems that make dissent easier than silence.", meaning: "Chúng ta tôn vinh thất bại quá khứ tốt nhất bằng thiết kế hệ thống khiến phản biện dễ hơn im lặng.", focus: "Kỹ thuật và học từ sai lầm", topic: "TED Talks", level: "B2" },
    ],
  },
  {
    id: "new-ted-b2-2",
    cat: "ted",
    title: "The Hidden Life of Soil",
    level: "B2",
    focus: "Khoa học môi trường",
    items: [
      { id: "ln-ted-b2-2-0", audio: ln_ted_b2_2_0, text: "Beneath a single handful of healthy soil lives a population larger than that of many cities.", meaning: "Dưới một nắm đất khỏe sống quần thể lớn hơn nhiều thành phố.", focus: "Khoa học môi trường", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-2-1", audio: ln_ted_b2_2_1, text: "Bacteria, fungi, and tiny animals exchange nutrients in networks we are only beginning to map.", meaning: "Vi khuẩn, nấm và động vật nhỏ trao đổi dinh dưỡng trong mạng lưới chúng ta mới bắt đầu lập bản đồ.", focus: "Khoa học môi trường", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-2-2", audio: ln_ted_b2_2_2, text: "Plants are not passive occupants of this world; they actively feed and signal to it.", meaning: "Cây không phải cư dân thụ động; chúng chủ động nuôi và gửi tín hiệu cho thế giới này.", focus: "Khoa học môi trường", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-2-3", audio: ln_ted_b2_2_3, text: "When soil is compacted by heavy machinery, those conversations fall silent.", meaning: "Khi đất bị nén bởi máy móc nặng, những cuộc trò chuyện ấy im lặng.", focus: "Khoa học môi trường", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-2-4", audio: ln_ted_b2_2_4, text: "Restoring cover crops can restart biological activity within a few seasons.", meaning: "Khôi phục cây phủ đất có thể khởi động lại hoạt động sinh học trong vài mùa.", focus: "Khoa học môi trường", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-2-5", audio: ln_ted_b2_2_5, text: "Farmers who once measured only yield now monitor moisture, carbon, and microbial diversity.", meaning: "Nông dân từng chỉ đo năng suất giờ theo dõi độ ẩm, carbon và đa dạng vi sinh.", focus: "Khoa học môi trường", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-2-6", audio: ln_ted_b2_2_6, text: "The shift represents a deeper change in how we define productivity.", meaning: "Sự thay đổi thể hiện chuyển biến sâu hơn trong cách định nghĩa năng suất.", focus: "Khoa học môi trường", topic: "TED Talks", level: "B2" },
      { id: "ln-ted-b2-2-7", audio: ln_ted_b2_2_7, text: "Soil is not dirt beneath agriculture; it is agriculture's living foundation.", meaning: "Đất không phải bụi bẩn dưới nông nghiệp; nó là nền tảng sống của nông nghiệp.", focus: "Khoa học môi trường", topic: "TED Talks", level: "B2" },
    ],
  },
  {
    id: "new-ted-c1-1",
    cat: "ted",
    title: "Attention in an Age of Abundance",
    level: "C1",
    focus: "Công nghệ và tâm lý",
    items: [
      { id: "ln-ted-c1-1-0", audio: ln_ted_c1_1_0, text: "We live amid an abundance of information and a scarcity of attention.", meaning: "Chúng ta sống giữa sự dồi dào thông tin và khan hiếm sự chú ý.", focus: "Công nghệ và tâm lý", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-1-1", audio: ln_ted_c1_1_1, text: "Platforms compete not merely for our time but for the sequence in which we encounter the world.", meaning: "Nền tảng cạnh tranh không chỉ thời gian mà cả trình tự chúng ta tiếp xúc thế giới.", focus: "Công nghệ và tâm lý", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-1-2", audio: ln_ted_c1_1_2, text: "Each notification proposes a hierarchy of importance that we rarely chose consciously.", meaning: "Mỗi thông báo đề xuất thứ bậc quan trọng mà chúng ta hiếm khi chọn có ý thức.", focus: "Công nghệ và tâm lý", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-1-3", audio: ln_ted_c1_1_3, text: "The cost is not simply distraction; it is the erosion of sustained thought.", meaning: "Cái giá không chỉ là xao nhãng; đó là sự xói mòn tư duy bền bỉ.", focus: "Công nghệ và tâm lý", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-1-4", audio: ln_ted_c1_1_4, text: "Yet blaming individuals for weak willpower ignores the sophistication of the systems arrayed against them.", meaning: "Nhưng đổ lỗi ý chí yếu cho cá nhân bỏ qua sự tinh vi của hệ thống chống lại họ.", focus: "Công nghệ và tâm lý", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-1-5", audio: ln_ted_c1_1_5, text: "Design choices, defaults, and incentives shape behaviour far more reliably than exhortation.", meaning: "Lựa chọn thiết kế, mặc định và khuyến khích định hình hành vi đáng tin hơn lời khuyên.", focus: "Công nghệ và tâm lý", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-1-6", audio: ln_ted_c1_1_6, text: "Reclaiming attention therefore requires both personal rituals and public rules.", meaning: "Giành lại sự chú ý vì thế cần cả nghi thức cá nhân và quy tắc công cộng.", focus: "Công nghệ và tâm lý", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-1-7", audio: ln_ted_c1_1_7, text: "What we attend to, repeatedly and together, becomes the culture we inhabit.", meaning: "Điều chúng ta chú ý, lặp lại và cùng nhau, trở thành văn hóa chúng ta sống trong đó.", focus: "Công nghệ và tâm lý", topic: "TED Talks", level: "C1" },
    ],
  },
  {
    id: "new-ted-c1-2",
    cat: "ted",
    title: "Why Languages Disappear",
    level: "C1",
    focus: "Ngôn ngữ và văn hóa",
    items: [
      { id: "ln-ted-c1-2-0", audio: ln_ted_c1_2_0, text: "A language disappears not when its last dictionary is printed, but when children stop dreaming in it.", meaning: "Một ngôn ngữ biến mất không phải khi từ điển cuối in ra, mà khi trẻ em ngừng mơ bằng nó.", focus: "Ngôn ngữ và văn hóa", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-2-1", audio: ln_ted_c1_2_1, text: "Economic pressure often persuades parents that a dominant language offers the only route to opportunity.", meaning: "Áp lực kinh tế thường thuyết phục phụ huynh rằng ngôn ngữ thống trị là con đường duy nhất đến cơ hội.", focus: "Ngôn ngữ và văn hóa", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-2-2", audio: ln_ted_c1_2_2, text: "Schools can reinforce that message by treating home languages as obstacles rather than resources.", meaning: "Trường học có thể củng cố thông điệp bằng cách coi ngôn ngữ gia đình là trở ngại thay vì nguồn lực.", focus: "Ngôn ngữ và văn hóa", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-2-3", audio: ln_ted_c1_2_3, text: "Yet bilingual children are not confused; they are practising cognitive flexibility every day.", meaning: "Nhưng trẻ song ngữ không bối rối; chúng rèn luyện linh hoạt nhận thức mỗi ngày.", focus: "Ngôn ngữ và văn hóa", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-2-4", audio: ln_ted_c1_2_4, text: "Revitalisation succeeds when a language returns to kitchens, playgrounds, and jokes, not only ceremonies.", meaning: "Phục hồi thành công khi ngôn ngữ trở lại bếp, sân chơi và câu đùa, không chỉ nghi lễ.", focus: "Ngôn ngữ và văn hóa", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-2-5", audio: ln_ted_c1_2_5, text: "Technology can help by connecting dispersed speakers and preserving recordings.", meaning: "Công nghệ có thể giúp kết nối người nói phân tán và lưu giữ bản ghi.", focus: "Ngôn ngữ và văn hóa", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-2-6", audio: ln_ted_c1_2_6, text: "But archives alone cannot substitute for living conversation.", meaning: "Nhưng lưu trữ một mình không thay thế hội thoại sống.", focus: "Ngôn ngữ và văn hóa", topic: "TED Talks", level: "C1" },
      { id: "ln-ted-c1-2-7", audio: ln_ted_c1_2_7, text: "Every language encodes a distinctive way of noticing the world, and its loss narrows human imagination.", meaning: "Mỗi ngôn ngữ mã hóa cách nhận biết thế giới riêng, và mất nó thu hẹp trí tưởng tượng con người.", focus: "Ngôn ngữ và văn hóa", topic: "TED Talks", level: "C1" },
    ],
  },
  {
    id: "new-ted-c2-1",
    cat: "ted",
    title: "The Ethics of Forgetting",
    level: "C2",
    focus: "Triết học và ký ức",
    items: [
      { id: "ln-ted-c2-1-0", audio: ln_ted_c2_1_0, text: "We tend to treat memory as an unqualified good and forgetting as its defective opposite.", meaning: "Chúng ta có xu hướng coi trí nhớ là điều tốt vô điều kiện và quên lãng là đối nghịch khiếm khuyết.", focus: "Triết học và ký ức", topic: "TED Talks", level: "C2" },
      { id: "ln-ted-c2-1-1", audio: ln_ted_c2_1_1, text: "Yet a mind incapable of forgetting would be imprisoned by every humiliation it had ever endured.", meaning: "Nhưng tâm trí không thể quên sẽ bị giam cầm bởi mọi sự sỉ nhục từng chịu.", focus: "Triết học và ký ức", topic: "TED Talks", level: "C2" },
      { id: "ln-ted-c2-1-2", audio: ln_ted_c2_1_2, text: "Societies, too, must decide which injuries to memorialise and which to allow, gradually, to recede.", meaning: "Xã hội cũng phải quyết định tổn thương nào tưởng niệm và nào để dần lùi xa.", focus: "Triết học và ký ức", topic: "TED Talks", level: "C2" },
      { id: "ln-ted-c2-1-3", audio: ln_ted_c2_1_3, text: "The danger lies not in forgetting itself but in who controls the process.", meaning: "Nguy hiểm không nằm ở quên lãng mà ở ai kiểm soát quá trình.", focus: "Triết học và ký ức", topic: "TED Talks", level: "C2" },
      { id: "ln-ted-c2-1-4", audio: ln_ted_c2_1_4, text: "When the powerful erase records, amnesia becomes an instrument of domination.", meaning: "Khi kẻ quyền lực xóa hồ sơ, mất trí nhớ thành công cụ thống trị.", focus: "Triết học và ký ức", topic: "TED Talks", level: "C2" },
      { id: "ln-ted-c2-1-5", audio: ln_ted_c2_1_5, text: "When survivors choose silence, however, that silence may constitute a form of sovereignty.", meaning: "Nhưng khi người sống sót chọn im lặng, im lặng ấy có thể là một hình thức chủ quyền.", focus: "Triết học và ký ức", topic: "TED Talks", level: "C2" },
      { id: "ln-ted-c2-1-6", audio: ln_ted_c2_1_6, text: "Ethical remembrance therefore requires distinguishing imposed erasure from chosen release.", meaning: "Tưởng nhớ đạo đức vì thế cần phân biệt xóa bỏ áp đặt với buông bỏ tự chọn.", focus: "Triết học và ký ức", topic: "TED Talks", level: "C2" },
      { id: "ln-ted-c2-1-7", audio: ln_ted_c2_1_7, text: "Perhaps maturity, for persons and nations alike, is knowing what must be carried and what may finally be set down.", meaning: "Có lẽ trưởng thành, với cá nhân và quốc gia, là biết điều gì phải mang và điều gì cuối cùng có thể đặt xuống.", focus: "Triết học và ký ức", topic: "TED Talks", level: "C2" },
    ],
  },
  {
    id: "new-ielts-a2-1",
    cat: "ielts",
    title: "Joining a Sports Centre",
    level: "A2",
    focus: "IELTS Section 1: đăng ký",
    items: [
      { id: "ln-ielts-a2-1-0", audio: ln_ielts_a2_1_0, text: "Good morning, I would like to join the sports centre.", meaning: "Chào buổi sáng, tôi muốn đăng ký trung tâm thể thao.", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
      { id: "ln-ielts-a2-1-1", audio: ln_ielts_a2_1_1, text: "Certainly. May I have your full name, please?", meaning: "Chắc chắn rồi. Cho tôi xin họ tên đầy đủ?", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
      { id: "ln-ielts-a2-1-2", audio: ln_ielts_a2_1_2, text: "My name is Daniel Reed, R-E-E-D.", meaning: "Tên tôi là Daniel Reed, R-E-E-D.", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
      { id: "ln-ielts-a2-1-3", audio: ln_ielts_a2_1_3, text: "Which activities are you interested in?", meaning: "Bạn quan tâm hoạt động nào?", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
      { id: "ln-ielts-a2-1-4", audio: ln_ielts_a2_1_4, text: "I would like to use the swimming pool and the gym.", meaning: "Tôi muốn dùng bể bơi và phòng tập.", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
      { id: "ln-ielts-a2-1-5", audio: ln_ielts_a2_1_5, text: "The monthly membership costs forty-five pounds.", meaning: "Thẻ thành viên tháng tốn bốn mươi lăm bảng.", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
      { id: "ln-ielts-a2-1-6", audio: ln_ielts_a2_1_6, text: "Students receive a twenty percent discount.", meaning: "Sinh viên được giảm hai mươi phần trăm.", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
      { id: "ln-ielts-a2-1-7", audio: ln_ielts_a2_1_7, text: "Please bring your student card on your first visit.", meaning: "Hãy mang thẻ sinh viên lần đầu đến.", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
      { id: "ln-ielts-a2-1-8", audio: ln_ielts_a2_1_8, text: "The centre opens at six thirty every morning.", meaning: "Trung tâm mở lúc sáu giờ ba mươi mỗi sáng.", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
      { id: "ln-ielts-a2-1-9", audio: ln_ielts_a2_1_9, text: "Thank you. I will come tomorrow after class.", meaning: "Cảm ơn. Tôi sẽ đến ngày mai sau giờ học.", focus: "IELTS Section 1: đăng ký", topic: "IELTS Listening", level: "A2" },
    ],
  },
  {
    id: "new-ielts-b1-1",
    cat: "ielts",
    title: "Booking a Community Hall",
    level: "B1",
    focus: "IELTS Section 1: đặt phòng",
    items: [
      { id: "ln-ielts-b1-1-0", audio: ln_ielts_b1_1_0, text: "Hello, I am calling about hiring the community hall next month.", meaning: "Xin chào, tôi gọi về thuê hội trường cộng đồng tháng tới.", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-1-1", audio: ln_ielts_b1_1_1, text: "We need space for about eighty guests on Saturday evening.", meaning: "Chúng tôi cần chỗ cho khoảng tám mươi khách tối thứ bảy.", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-1-2", audio: ln_ielts_b1_1_2, text: "The main hall is available, but the kitchen is already booked.", meaning: "Sảnh chính còn trống, nhưng bếp đã được đặt.", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-1-3", audio: ln_ielts_b1_1_3, text: "That is fine because we are bringing prepared food.", meaning: "Không sao vì chúng tôi mang đồ ăn chuẩn bị sẵn.", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-1-4", audio: ln_ielts_b1_1_4, text: "You can enter from five o'clock to decorate the room.", meaning: "Bạn có thể vào từ năm giờ để trang trí phòng.", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-1-5", audio: ln_ielts_b1_1_5, text: "Music must finish by eleven thirty to avoid disturbing neighbours.", meaning: "Nhạc phải kết thúc trước mười một giờ ba mươi để tránh làm phiền hàng xóm.", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-1-6", audio: ln_ielts_b1_1_6, text: "A refundable deposit of one hundred pounds is required.", meaning: "Cần đặt cọc hoàn lại một trăm bảng.", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-1-7", audio: ln_ielts_b1_1_7, text: "Please complete the form on our website by Friday.", meaning: "Hãy hoàn thành mẫu trên trang web trước thứ sáu.", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-1-8", audio: ln_ielts_b1_1_8, text: "Will chairs and tables be included in the price?", meaning: "Ghế và bàn có bao gồm trong giá không?", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-1-9", audio: ln_ielts_b1_1_9, text: "Yes, and our caretaker will help you arrange them.", meaning: "Có, và người trông coi sẽ giúp bạn sắp xếp.", focus: "IELTS Section 1: đặt phòng", topic: "IELTS Listening", level: "B1" },
    ],
  },
  {
    id: "new-ielts-b1-2",
    cat: "ielts",
    title: "A Talk on Volunteering Abroad",
    level: "B1",
    focus: "IELTS Section 2: thuyết trình",
    items: [
      { id: "ln-ielts-b1-2-0", audio: ln_ielts_b1_2_0, text: "Welcome everyone. Today I will talk about volunteering abroad safely.", meaning: "Chào mọi người. Hôm nay tôi nói về tình nguyện nước ngoài an toàn.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-2-1", audio: ln_ielts_b1_2_1, text: "First, research the organisation and ask where your money goes.", meaning: "Đầu tiên, tìm hiểu tổ chức và hỏi tiền của bạn đi đâu.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-2-2", audio: ln_ielts_b1_2_2, text: "Good projects employ local staff and respond to local needs.", meaning: "Dự án tốt thuê nhân viên địa phương và đáp ứng nhu cầu địa phương.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-2-3", audio: ln_ielts_b1_2_3, text: "You should also check whether accommodation and insurance are included.", meaning: "Bạn cũng nên kiểm tra chỗ ở và bảo hiểm có bao gồm không.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-2-4", audio: ln_ielts_b1_2_4, text: "Before leaving, learn basic phrases in the local language.", meaning: "Trước khi đi, học cụm từ cơ bản bằng ngôn ngữ địa phương.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-2-5", audio: ln_ielts_b1_2_5, text: "Keep copies of your passport in a separate bag.", meaning: "Giữ bản sao hộ chiếu trong túi riêng.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-2-6", audio: ln_ielts_b1_2_6, text: "During the project, listen more than you speak.", meaning: "Trong dự án, lắng nghe nhiều hơn nói.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-2-7", audio: ln_ielts_b1_2_7, text: "Volunteering is most useful when it builds skills that remain after you leave.", meaning: "Tình nguyện hữu ích nhất khi xây kỹ năng còn lại sau khi bạn rời đi.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-2-8", audio: ln_ielts_b1_2_8, text: "Finally, share your experience honestly, including the difficult parts.", meaning: "Cuối cùng, chia sẻ trải nghiệm trung thực, gồm phần khó khăn.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
      { id: "ln-ielts-b1-2-9", audio: ln_ielts_b1_2_9, text: "Thank you. I am happy to answer questions.", meaning: "Cảm ơn. Tôi sẵn sàng trả lời câu hỏi.", focus: "IELTS Section 2: thuyết trình", topic: "IELTS Listening", level: "B1" },
    ],
  },
  {
    id: "new-ielts-b2-1",
    cat: "ielts",
    title: "Students Discuss a Research Project",
    level: "B2",
    focus: "IELTS Section 3: thảo luận học thuật",
    items: [
      { id: "ln-ielts-b2-1-0", audio: ln_ielts_b2_1_0, text: "Our project examines how green spaces affect student concentration.", meaning: "Dự án của chúng ta xem không gian xanh ảnh hưởng tập trung sinh viên thế nào.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-1-1", audio: ln_ielts_b2_1_1, text: "We surveyed three hundred students across four faculties.", meaning: "Chúng ta khảo sát ba trăm sinh viên thuộc bốn khoa.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-1-2", audio: ln_ielts_b2_1_2, text: "Most respondents said they preferred studying near trees or gardens.", meaning: "Hầu hết người trả lời thích học gần cây hoặc vườn.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-1-3", audio: ln_ielts_b2_1_3, text: "However, the effect was weaker during examination weeks.", meaning: "Tuy nhiên, hiệu ứng yếu hơn tuần thi.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-1-4", audio: ln_ielts_b2_1_4, text: "That may be because students prioritised silent rooms over pleasant surroundings.", meaning: "Có thể vì sinh viên ưu tiên phòng yên tĩnh hơn môi trường dễ chịu.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-1-5", audio: ln_ielts_b2_1_5, text: "We should interview library staff to understand peak demand.", meaning: "Chúng ta nên phỏng vấn nhân viên thư viện để hiểu nhu cầu cao điểm.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-1-6", audio: ln_ielts_b2_1_6, text: "Our supervisor also suggested controlling for time of day.", meaning: "Người hướng dẫn cũng gợi ý kiểm soát thời gian trong ngày.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-1-7", audio: ln_ielts_b2_1_7, text: "If we ignore that variable, the results could be misleading.", meaning: "Nếu bỏ qua biến đó, kết quả có thể gây hiểu lầm.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-1-8", audio: ln_ielts_b2_1_8, text: "Let us divide the analysis and meet again on Thursday.", meaning: "Hãy chia phân tích và gặp lại thứ năm.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-1-9", audio: ln_ielts_b2_1_9, text: "I will draft the methodology section tonight.", meaning: "Tôi sẽ soạn phần phương pháp tối nay.", focus: "IELTS Section 3: thảo luận học thuật", topic: "IELTS Listening", level: "B2" },
    ],
  },
  {
    id: "new-ielts-b2-2",
    cat: "ielts",
    title: "The History of Urban Parks",
    level: "B2",
    focus: "IELTS Section 4: bài giảng",
    items: [
      { id: "ln-ielts-b2-2-0", audio: ln_ielts_b2_2_0, text: "Urban parks emerged in the nineteenth century as industrial cities became increasingly crowded.", meaning: "Công viên đô thị xuất hiện thế kỷ mười chín khi thành phố công nghiệp ngày càng đông.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-2-1", audio: ln_ielts_b2_2_1, text: "Reformers argued that workers needed clean air and space for recreation.", meaning: "Nhà cải cách lập luận công nhân cần không khí sạch và không gian giải trí.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-2-2", audio: ln_ielts_b2_2_2, text: "Early parks were carefully designed to encourage orderly behaviour.", meaning: "Công viên ban đầu được thiết kế cẩn thận khuyến khích hành vi trật tự.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-2-3", audio: ln_ielts_b2_2_3, text: "Paths, lakes, and bandstands reflected the values of the period.", meaning: "Lối đi, hồ và sân khấu nhạc phản ánh giá trị thời kỳ.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-2-4", audio: ln_ielts_b2_2_4, text: "In the twentieth century, parks began to include sports facilities and playgrounds.", meaning: "Thế kỷ hai mươi, công viên bắt đầu gồm cơ sở thể thao và sân chơi.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-2-5", audio: ln_ielts_b2_2_5, text: "More recently, ecologists have promoted wilder areas for insects and birds.", meaning: "Gần đây, nhà sinh thái thúc đẩy khu vực hoang dã hơn cho côn trùng và chim.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-2-6", audio: ln_ielts_b2_2_6, text: "This shift has created tension with residents who prefer neat lawns.", meaning: "Sự thay đổi tạo căng thẳng với cư dân thích bãi cỏ gọn gàng.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-2-7", audio: ln_ielts_b2_2_7, text: "Successful parks now balance biodiversity, safety, and social use.", meaning: "Công viên thành công giờ cân bằng đa dạng sinh học, an toàn và sử dụng xã hội.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-2-8", audio: ln_ielts_b2_2_8, text: "Their history reveals changing ideas about health and public life.", meaning: "Lịch sử của chúng lộ ra ý tưởng thay đổi về sức khỏe và đời sống công cộng.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
      { id: "ln-ielts-b2-2-9", audio: ln_ielts_b2_2_9, text: "In the next lecture, we will examine parks in rapidly growing Asian cities.", meaning: "Bài giảng tới, chúng ta xem công viên ở thành phố châu Á tăng trưởng nhanh.", focus: "IELTS Section 4: bài giảng", topic: "IELTS Listening", level: "B2" },
    ],
  },
  {
    id: "new-ielts-c1-1",
    cat: "ielts",
    title: "Lecture on Cognitive Bias",
    level: "C1",
    focus: "IELTS Section 4: tâm lý học",
    items: [
      { id: "ln-ielts-c1-1-0", audio: ln_ielts_c1_1_0, text: "Cognitive biases are systematic patterns of deviation from rational judgement.", meaning: "Thiên kiến nhận thức là mẫu lệch hệ thống khỏi phán đoán hợp lý.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-1-1", audio: ln_ielts_c1_1_1, text: "Confirmation bias leads individuals to seek evidence that supports existing beliefs.", meaning: "Thiên kiến xác nhận khiến cá nhân tìm bằng chứng ủng hộ niềm tin sẵn có.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-1-2", audio: ln_ielts_c1_1_2, text: "Availability bias, by contrast, depends on how easily examples come to mind.", meaning: "Ngược lại, thiên kiến sẵn có phụ thuộc mức dễ nhớ ví dụ.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-1-3", audio: ln_ielts_c1_1_3, text: "Media coverage can therefore distort perceptions of risk.", meaning: "Truyền thông vì thế có thể bóp méo nhận thức rủi ro.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-1-4", audio: ln_ielts_c1_1_4, text: "Experts are not immune, particularly when decisions must be made under time pressure.", meaning: "Chuyên gia không miễn nhiễm, nhất là khi quyết định dưới áp lực thời gian.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-1-5", audio: ln_ielts_c1_1_5, text: "Structured checklists reduce, but do not eliminate, these effects.", meaning: "Danh sách kiểm tra có cấu trúc giảm, nhưng không loại bỏ, hiệu ứng này.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-1-6", audio: ln_ielts_c1_1_6, text: "Organisations should encourage dissent before committing to major strategies.", meaning: "Tổ chức nên khuyến khích phản biện trước khi cam kết chiến lược lớn.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-1-7", audio: ln_ielts_c1_1_7, text: "Pre-mortem exercises ask teams to imagine that a project has already failed.", meaning: "Bài tập tiền nghiệm yêu cầu nhóm tưởng tượng dự án đã thất bại.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-1-8", audio: ln_ielts_c1_1_8, text: "This technique surfaces objections that politeness might otherwise suppress.", meaning: "Kỹ thuật này lộ ra phản đối mà lịch sự có thể kìm nén.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-1-9", audio: ln_ielts_c1_1_9, text: "The goal is not perfect rationality but better-calibrated judgement.", meaning: "Mục tiêu không phải hợp lý hoàn hảo mà phán đoán được hiệu chỉnh tốt hơn.", focus: "IELTS Section 4: tâm lý học", topic: "IELTS Listening", level: "C1" },
    ],
  },
  {
    id: "new-ielts-c1-2",
    cat: "ielts",
    title: "Tutorial on Dissertation Methods",
    level: "C1",
    focus: "IELTS Section 3: phương pháp nghiên cứu",
    items: [
      { id: "ln-ielts-c1-2-0", audio: ln_ielts_c1_2_0, text: "Your research question is promising, but the sample may be too narrow.", meaning: "Câu hỏi nghiên cứu của bạn hứa hẹn, nhưng mẫu có thể quá hẹp.", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-2-1", audio: ln_ielts_c1_2_1, text: "I interviewed twelve teachers from two urban schools.", meaning: "Em phỏng vấn mười hai giáo viên từ hai trường đô thị.", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-2-2", audio: ln_ielts_c1_2_2, text: "That limits the extent to which you can generalise the findings.", meaning: "Điều đó hạn chế mức độ khái quát hóa phát hiện.", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-2-3", audio: ln_ielts_c1_2_3, text: "Could I frame it as an exploratory case study instead?", meaning: "Em có thể đóng khung là nghiên cứu trường hợp khám phá thay vào đó không?", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-2-4", audio: ln_ielts_c1_2_4, text: "Yes, provided you justify the selection criteria transparently.", meaning: "Được, miễn bạn biện minh tiêu chí chọn minh bạch.", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-2-5", audio: ln_ielts_c1_2_5, text: "Your coding framework also needs clearer definitions.", meaning: "Khung mã hóa của bạn cũng cần định nghĩa rõ hơn.", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-2-6", audio: ln_ielts_c1_2_6, text: "Two categories currently overlap, which will weaken reliability.", meaning: "Hai danh mục hiện chồng chéo, làm yếu độ tin cậy.", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-2-7", audio: ln_ielts_c1_2_7, text: "I will pilot the revised framework on three transcripts.", meaning: "Em sẽ thử khung sửa đổi trên ba bản ghi.", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-2-8", audio: ln_ielts_c1_2_8, text: "Bring the results next week and we will refine the themes.", meaning: "Mang kết quả tuần tới và chúng ta tinh chỉnh chủ đề.", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
      { id: "ln-ielts-c1-2-9", audio: ln_ielts_c1_2_9, text: "Remember that limitations, honestly discussed, strengthen rather than undermine a dissertation.", meaning: "Nhớ rằng hạn chế, thảo luận trung thực, củng cố chứ không làm yếu luận văn.", focus: "IELTS Section 3: phương pháp nghiên cứu", topic: "IELTS Listening", level: "C1" },
    ],
  },
  {
    id: "new-ielts-c2-1",
    cat: "ielts",
    title: "Lecture on Linguistic Relativity",
    level: "C2",
    focus: "IELTS Section 4: ngôn ngữ học nâng cao",
    items: [
      { id: "ln-ielts-c2-1-0", audio: ln_ielts_c2_1_0, text: "The hypothesis that language shapes thought has oscillated between enthusiasm and scepticism for a century.", meaning: "Giả thuyết ngôn ngữ định hình tư duy dao động giữa nhiệt tình và hoài nghi suốt một thế kỷ.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
      { id: "ln-ielts-c2-1-1", audio: ln_ielts_c2_1_1, text: "Strong versions, claiming that grammar imprisons perception, have largely been abandoned.", meaning: "Phiên bản mạnh, cho rằng ngữ pháp giam cầm nhận thức, phần lớn đã bị từ bỏ.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
      { id: "ln-ielts-c2-1-2", audio: ln_ielts_c2_1_2, text: "Weaker versions propose that habitual linguistic categories direct attention in measurable ways.", meaning: "Phiên bản yếu hơn đề xuất phạm trù ngôn ngữ thói quen hướng sự chú ý theo cách đo được.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
      { id: "ln-ielts-c2-1-3", audio: ln_ielts_c2_1_3, text: "Speakers whose languages encode absolute direction, for example, maintain orientation with remarkable consistency.", meaning: "Người nói ngôn ngữ mã hóa hướng tuyệt đối, ví dụ, duy trì định hướng nhất quán đáng kể.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
      { id: "ln-ielts-c2-1-4", audio: ln_ielts_c2_1_4, text: "Colour terminology likewise influences the speed with which boundaries are discriminated.", meaning: "Thuật ngữ màu sắc cũng ảnh hưởng tốc độ phân biệt ranh giới.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
      { id: "ln-ielts-c2-1-5", audio: ln_ielts_c2_1_5, text: "Such findings do not imply that unlabelled distinctions are invisible.", meaning: "Phát hiện như vậy không hàm ý phân biệt không nhãn là vô hình.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
      { id: "ln-ielts-c2-1-6", audio: ln_ielts_c2_1_6, text: "Rather, language appears to tune cognition, amplifying some contrasts and muting others.", meaning: "Thay vào đó, ngôn ngữ dường như điều chỉnh nhận thức, khuếch đại một số tương phản và làm mờ số khác.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
      { id: "ln-ielts-c2-1-7", audio: ln_ielts_c2_1_7, text: "Methodological caution is essential, since tasks themselves may invite verbal strategies.", meaning: "Thận trọng phương pháp là thiết yếu, vì nhiệm vụ tự nó có thể mời gọi chiến lược ngôn ngữ.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
      { id: "ln-ielts-c2-1-8", audio: ln_ielts_c2_1_8, text: "Cross-linguistic research must therefore triangulate behaviour, development, and neural evidence.", meaning: "Nghiên cứu xuyên ngôn ngữ vì thế phải tam giác hóa hành vi, phát triển và bằng chứng thần kinh.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
      { id: "ln-ielts-c2-1-9", audio: ln_ielts_c2_1_9, text: "The enduring question is not whether language matters, but how, when, and for whom.", meaning: "Câu hỏi bền bỉ không phải ngôn ngữ có quan trọng không, mà thế nào, khi nào và với ai.", focus: "IELTS Section 4: ngôn ngữ học nâng cao", topic: "IELTS Listening", level: "C2" },
    ],
  },
  {
    id: "new-toefl-a2-1",
    cat: "toefl",
    title: "At the Campus Bookstore",
    level: "A2",
    focus: "TOEFL hội thoại campus",
    items: [
      { id: "ln-toefl-a2-1-0", audio: ln_toefl_a2_1_0, text: "Excuse me, do you have the biology textbook for Professor Lee's class?", meaning: "Xin lỗi, bạn có sách sinh học lớp Giáo sư Lee không?", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
      { id: "ln-toefl-a2-1-1", audio: ln_toefl_a2_1_1, text: "Yes, it is on the second shelf near the window.", meaning: "Có, nó ở kệ thứ hai gần cửa sổ.", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
      { id: "ln-toefl-a2-1-2", audio: ln_toefl_a2_1_2, text: "Is there a used copy available?", meaning: "Có bản cũ không?", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
      { id: "ln-toefl-a2-1-3", audio: ln_toefl_a2_1_3, text: "We sold the last used copy yesterday.", meaning: "Chúng tôi bán bản cũ cuối cùng hôm qua.", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
      { id: "ln-toefl-a2-1-4", audio: ln_toefl_a2_1_4, text: "The new edition costs sixty dollars.", meaning: "Ấn bản mới tốn sáu mươi đô la.", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
      { id: "ln-toefl-a2-1-5", audio: ln_toefl_a2_1_5, text: "Can I rent the electronic version instead?", meaning: "Tôi thuê bản điện tử thay vào đó được không?", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
      { id: "ln-toefl-a2-1-6", audio: ln_toefl_a2_1_6, text: "Yes, the rental lasts for one semester.", meaning: "Được, thuê kéo dài một học kỳ.", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
      { id: "ln-toefl-a2-1-7", audio: ln_toefl_a2_1_7, text: "You will receive an access code by email.", meaning: "Bạn sẽ nhận mã truy cập qua email.", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
      { id: "ln-toefl-a2-1-8", audio: ln_toefl_a2_1_8, text: "Thank you, that works better for me.", meaning: "Cảm ơn, cách đó phù hợp hơn với tôi.", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
      { id: "ln-toefl-a2-1-9", audio: ln_toefl_a2_1_9, text: "Please keep the receipt until the code arrives.", meaning: "Hãy giữ hóa đơn đến khi mã đến.", focus: "TOEFL hội thoại campus", topic: "TOEFL Listening", level: "A2" },
    ],
  },
  {
    id: "new-toefl-b1-1",
    cat: "toefl",
    title: "Office Hours: Choosing a Major",
    level: "B1",
    focus: "TOEFL tư vấn học tập",
    items: [
      { id: "ln-toefl-b1-1-0", audio: ln_toefl_b1_1_0, text: "Professor, I am unsure whether to major in economics or psychology.", meaning: "Giáo sư, em không chắc chọn chuyên ngành kinh tế hay tâm lý.", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-1-1", audio: ln_toefl_b1_1_1, text: "Which subjects have you enjoyed most so far?", meaning: "Môn nào em thích nhất đến nay?", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-1-2", audio: ln_toefl_b1_1_2, text: "I like statistics, but I also enjoy interviewing people for projects.", meaning: "Em thích thống kê, nhưng cũng thích phỏng vấn người cho dự án.", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-1-3", audio: ln_toefl_b1_1_3, text: "Behavioural economics might combine both interests.", meaning: "Kinh tế học hành vi có thể kết hợp cả hai sở thích.", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-1-4", audio: ln_toefl_b1_1_4, text: "Are there introductory courses I can take next semester?", meaning: "Có khóa nhập môn em học kỳ tới không?", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-1-5", audio: ln_toefl_b1_1_5, text: "Yes, and you should speak with students in the programme.", meaning: "Có, và em nên nói với sinh viên chương trình.", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-1-6", audio: ln_toefl_b1_1_6, text: "Internships can also help you test your preferences.", meaning: "Thực tập cũng giúp em kiểm tra sở thích.", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-1-7", audio: ln_toefl_b1_1_7, text: "I worry about choosing the wrong path.", meaning: "Em lo chọn sai đường.", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-1-8", audio: ln_toefl_b1_1_8, text: "Most careers allow you to change direction later.", meaning: "Hầu hết nghề nghiệp cho phép đổi hướng sau này.", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-1-9", audio: ln_toefl_b1_1_9, text: "Choose the field whose questions keep you curious.", meaning: "Chọn lĩnh vực mà câu hỏi khiến em tò mò.", focus: "TOEFL tư vấn học tập", topic: "TOEFL Listening", level: "B1" },
    ],
  },
  {
    id: "new-toefl-b1-2",
    cat: "toefl",
    title: "Lecture: Why Leaves Change Colour",
    level: "B1",
    focus: "TOEFL bài giảng khoa học",
    items: [
      { id: "ln-toefl-b1-2-0", audio: ln_toefl_b1_2_0, text: "In autumn, many leaves change from green to yellow, orange, or red.", meaning: "Mùa thu, nhiều lá đổi từ xanh sang vàng, cam hoặc đỏ.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-2-1", audio: ln_toefl_b1_2_1, text: "The green colour comes from chlorophyll, which helps plants capture sunlight.", meaning: "Màu xanh từ diệp lục, giúp cây hấp thụ ánh sáng.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-2-2", audio: ln_toefl_b1_2_2, text: "As days become shorter, trees produce less chlorophyll.", meaning: "Khi ngày ngắn hơn, cây sản xuất ít diệp lục hơn.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-2-3", audio: ln_toefl_b1_2_3, text: "Yellow and orange pigments were present all along but hidden.", meaning: "Sắc tố vàng và cam đã có từ trước nhưng bị che giấu.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-2-4", audio: ln_toefl_b1_2_4, text: "Red pigments, however, are often produced in autumn.", meaning: "Tuy nhiên sắc tố đỏ thường được sản xuất mùa thu.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-2-5", audio: ln_toefl_b1_2_5, text: "Bright days and cool nights create the strongest red colours.", meaning: "Ngày sáng và đêm mát tạo màu đỏ mạnh nhất.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-2-6", audio: ln_toefl_b1_2_6, text: "Eventually, a layer of cells seals the leaf from the branch.", meaning: "Cuối cùng, lớp tế bào bịt lá khỏi cành.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-2-7", audio: ln_toefl_b1_2_7, text: "This protects the tree during winter.", meaning: "Điều này bảo vệ cây mùa đông.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-2-8", audio: ln_toefl_b1_2_8, text: "Fallen leaves then return nutrients to the soil.", meaning: "Lá rụng sau đó trả dinh dưỡng cho đất.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
      { id: "ln-toefl-b1-2-9", audio: ln_toefl_b1_2_9, text: "So autumn colour is both beautiful and biologically useful.", meaning: "Vì vậy màu thu vừa đẹp vừa hữu ích sinh học.", focus: "TOEFL bài giảng khoa học", topic: "TOEFL Listening", level: "B1" },
    ],
  },
  {
    id: "new-toefl-b2-1",
    cat: "toefl",
    title: "Lecture: Plate Tectonics",
    level: "B2",
    focus: "TOEFL địa chất",
    items: [
      { id: "ln-toefl-b2-1-0", audio: ln_toefl_b2_1_0, text: "The Earth's outer shell is divided into rigid plates that move slowly over time.", meaning: "Lớp vỏ ngoài Trái Đất chia thành mảng cứng di chuyển chậm theo thời gian.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-1-1", audio: ln_toefl_b2_1_1, text: "At divergent boundaries, plates separate and new crust forms.", meaning: "Tại ranh giới phân kỳ, mảng tách ra và vỏ mới hình thành.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-1-2", audio: ln_toefl_b2_1_2, text: "At convergent boundaries, one plate may slide beneath another.", meaning: "Tại ranh giới hội tụ, một mảng có thể trượt dưới mảng khác.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-1-3", audio: ln_toefl_b2_1_3, text: "This process, called subduction, creates deep ocean trenches and volcanic arcs.", meaning: "Quá trình này, gọi là hút chìm, tạo rãnh đại dương sâu và cung núi lửa.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-1-4", audio: ln_toefl_b2_1_4, text: "Transform boundaries involve plates grinding past each other horizontally.", meaning: "Ranh giới biến đổi liên quan mảng nghiền qua nhau theo chiều ngang.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-1-5", audio: ln_toefl_b2_1_5, text: "Earthquakes are common where stress accumulates along faults.", meaning: "Động đất phổ biến nơi ứng suất tích tụ dọc đứt gãy.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-1-6", audio: ln_toefl_b2_1_6, text: "Scientists measure plate movement using satellite positioning systems.", meaning: "Nhà khoa học đo chuyển động mảng bằng hệ thống định vị vệ tinh.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-1-7", audio: ln_toefl_b2_1_7, text: "Typical speeds are only a few centimetres per year.", meaning: "Tốc độ điển hình chỉ vài centimet mỗi năm.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-1-8", audio: ln_toefl_b2_1_8, text: "Over millions of years, however, continents are completely rearranged.", meaning: "Nhưng qua hàng triệu năm, lục địa được sắp xếp lại hoàn toàn.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-1-9", audio: ln_toefl_b2_1_9, text: "Plate tectonics thus unifies explanations of mountains, oceans, and earthquakes.", meaning: "Kiến tạo mảng vì thế thống nhất giải thích núi, đại dương và động đất.", focus: "TOEFL địa chất", topic: "TOEFL Listening", level: "B2" },
    ],
  },
  {
    id: "new-toefl-b2-2",
    cat: "toefl",
    title: "Seminar: The Printing Press",
    level: "B2",
    focus: "TOEFL lịch sử",
    items: [
      { id: "ln-toefl-b2-2-0", audio: ln_toefl_b2_2_0, text: "The printing press did not instantly create a reading public.", meaning: "Máy in không ngay lập tức tạo công chúng đọc sách.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-2-1", audio: ln_toefl_b2_2_1, text: "Books became cheaper, but literacy still depended on education and income.", meaning: "Sách rẻ hơn, nhưng biết chữ vẫn phụ thuộc giáo dục và thu nhập.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-2-2", audio: ln_toefl_b2_2_2, text: "Printers initially reproduced familiar religious and classical texts.", meaning: "Thợ in ban đầu tái sản xuất văn bản tôn giáo và cổ điển quen thuộc.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-2-3", audio: ln_toefl_b2_2_3, text: "Over time, however, pamphlets and newspapers accelerated the circulation of ideas.", meaning: "Theo thời gian, tờ rơi và báo tăng tốc lưu thông ý tưởng.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-2-4", audio: ln_toefl_b2_2_4, text: "Authorities responded with licensing systems and censorship.", meaning: "Chính quyền đáp lại bằng hệ thống cấp phép và kiểm duyệt.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-2-5", audio: ln_toefl_b2_2_5, text: "Yet enforcement was inconsistent across regions and borders.", meaning: "Nhưng thực thi không nhất quán giữa khu vực và biên giới.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-2-6", audio: ln_toefl_b2_2_6, text: "Print also standardised spelling, gradually stabilising national languages.", meaning: "In ấn cũng chuẩn hóa chính tả, dần ổn định ngôn ngữ quốc gia.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-2-7", audio: ln_toefl_b2_2_7, text: "Scholars could compare identical copies and correct errors collectively.", meaning: "Học giả có thể so sánh bản sao giống hệt và sửa lỗi tập thể.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-2-8", audio: ln_toefl_b2_2_8, text: "This reproducibility transformed both science and administration.", meaning: "Khả năng tái sản xuất này biến đổi cả khoa học và hành chính.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
      { id: "ln-toefl-b2-2-9", audio: ln_toefl_b2_2_9, text: "The press was therefore less a single invention than an evolving system.", meaning: "Máy in vì thế ít là phát minh đơn lẻ hơn là hệ thống tiến hóa.", focus: "TOEFL lịch sử", topic: "TOEFL Listening", level: "B2" },
    ],
  },
  {
    id: "new-toefl-c1-1",
    cat: "toefl",
    title: "Lecture: Ocean Acidification",
    level: "C1",
    focus: "TOEFL khoa học môi trường",
    items: [
      { id: "ln-toefl-c1-1-0", audio: ln_toefl_c1_1_0, text: "As atmospheric carbon dioxide rises, oceans absorb a substantial fraction of the excess.", meaning: "Khi carbon dioxide khí quyển tăng, đại dương hấp thụ phần đáng kể lượng dư.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-1-1", audio: ln_toefl_c1_1_1, text: "Dissolved carbon dioxide forms carbonic acid, lowering seawater pH.", meaning: "Carbon dioxide hòa tan tạo axit carbonic, hạ pH nước biển.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-1-2", audio: ln_toefl_c1_1_2, text: "Although the change appears numerically small, it represents a significant increase in acidity.", meaning: "Dù thay đổi số học nhỏ, nó thể hiện tăng độ axit đáng kể.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-1-3", audio: ln_toefl_c1_1_3, text: "Organisms that build shells from calcium carbonate face greater energetic costs.", meaning: "Sinh vật tạo vỏ từ canxi carbonat đối mặt chi phí năng lượng lớn hơn.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-1-4", audio: ln_toefl_c1_1_4, text: "Coral reefs are particularly vulnerable because growth and erosion must remain in balance.", meaning: "Rạn san hô đặc biệt dễ tổn thương vì tăng trưởng và xói mòn phải cân bằng.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-1-5", audio: ln_toefl_c1_1_5, text: "Some species may adapt, but rates of change challenge evolutionary responses.", meaning: "Một số loài có thể thích nghi, nhưng tốc độ thay đổi thách thức phản ứng tiến hóa.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-1-6", audio: ln_toefl_c1_1_6, text: "Local pollution and warming compound the stress on coastal ecosystems.", meaning: "Ô nhiễm địa phương và ấm lên cộng thêm căng thẳng cho hệ sinh thái ven biển.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-1-7", audio: ln_toefl_c1_1_7, text: "Reducing nutrient runoff can improve resilience, though it cannot reverse global chemistry.", meaning: "Giảm dòng chảy dinh dưỡng cải thiện khả năng phục hồi, dù không đảo ngược hóa học toàn cầu.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-1-8", audio: ln_toefl_c1_1_8, text: "Monitoring programmes now track pH alongside temperature and oxygen.", meaning: "Chương trình giám sát giờ theo dõi pH cùng nhiệt độ và oxy.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-1-9", audio: ln_toefl_c1_1_9, text: "The central policy implication remains the reduction of carbon emissions.", meaning: "Hàm ý chính sách trung tâm vẫn là giảm phát thải carbon.", focus: "TOEFL khoa học môi trường", topic: "TOEFL Listening", level: "C1" },
    ],
  },
  {
    id: "new-toefl-c1-2",
    cat: "toefl",
    title: "Lecture: Memory Consolidation",
    level: "C1",
    focus: "TOEFL tâm lý thần kinh",
    items: [
      { id: "ln-toefl-c1-2-0", audio: ln_toefl_c1_2_0, text: "Memory consolidation refers to the process by which fragile memories become more stable.", meaning: "Củng cố trí nhớ là quá trình ký ức mong manh trở nên ổn định hơn.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-2-1", audio: ln_toefl_c1_2_1, text: "During sleep, neural patterns from waking experience are replayed in compressed form.", meaning: "Khi ngủ, mẫu thần kinh từ trải nghiệm thức được phát lại dạng nén.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-2-2", audio: ln_toefl_c1_2_2, text: "The hippocampus appears to coordinate this dialogue with the cortex.", meaning: "Hồi hải mã dường như phối hợp đối thoại này với vỏ não.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-2-3", audio: ln_toefl_c1_2_3, text: "Slow-wave sleep is especially important for declarative memories.", meaning: "Giấc ngủ sóng chậm đặc biệt quan trọng cho trí nhớ khai báo.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-2-4", audio: ln_toefl_c1_2_4, text: "Rapid eye movement sleep may integrate emotional and procedural information.", meaning: "Giấc ngủ chuyển động mắt nhanh có thể tích hợp thông tin cảm xúc và thủ tục.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-2-5", audio: ln_toefl_c1_2_5, text: "Sleep deprivation therefore impairs learning even when study time is held constant.", meaning: "Thiếu ngủ vì thế làm suy giảm học tập ngay cả khi thời gian học giữ nguyên.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-2-6", audio: ln_toefl_c1_2_6, text: "Spacing study sessions allows consolidation to occur between encounters.", meaning: "Giãn cách buổi học cho phép củng cố xảy ra giữa các lần gặp.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-2-7", audio: ln_toefl_c1_2_7, text: "This explains why cramming produces familiarity without durable retention.", meaning: "Điều này giải thích học nhồi tạo quen thuộc mà không giữ bền.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-2-8", audio: ln_toefl_c1_2_8, text: "Researchers are exploring whether targeted sounds during sleep can enhance recall.", meaning: "Nhà nghiên cứu khám phá âm thanh mục tiêu khi ngủ có tăng hồi tưởng không.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
      { id: "ln-toefl-c1-2-9", audio: ln_toefl_c1_2_9, text: "Such interventions raise both scientific promise and ethical questions.", meaning: "Can thiệp như vậy đặt ra cả hứa hẹn khoa học và câu hỏi đạo đức.", focus: "TOEFL tâm lý thần kinh", topic: "TOEFL Listening", level: "C1" },
    ],
  },
  {
    id: "new-toefl-c2-1",
    cat: "toefl",
    title: "Lecture: Game Theory and Cooperation",
    level: "C2",
    focus: "TOEFL kinh tế học nâng cao",
    items: [
      { id: "ln-toefl-c2-1-0", audio: ln_toefl_c2_1_0, text: "Game theory formalises strategic interaction by specifying players, strategies, and payoffs.", meaning: "Lý thuyết trò chơi chính thức hóa tương tác chiến lược bằng xác định người chơi, chiến lược và lợi ích.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
      { id: "ln-toefl-c2-1-1", audio: ln_toefl_c2_1_1, text: "The prisoner's dilemma illustrates how individually rational choices can yield collectively inferior outcomes.", meaning: "Thế tiến thoái lưỡng nan của tù nhân minh họa lựa chọn hợp lý cá nhân có thể cho kết quả tập thể kém hơn.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
      { id: "ln-toefl-c2-1-2", audio: ln_toefl_c2_1_2, text: "In a single encounter, defection dominates regardless of the opponent's action.", meaning: "Trong một lần gặp, phản bội chiếm ưu thế bất kể hành động đối thủ.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
      { id: "ln-toefl-c2-1-3", audio: ln_toefl_c2_1_3, text: "Repeated interaction, however, permits reputation and retaliation to sustain cooperation.", meaning: "Nhưng tương tác lặp lại cho phép danh tiếng và trả đũa duy trì hợp tác.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
      { id: "ln-toefl-c2-1-4", audio: ln_toefl_c2_1_4, text: "Strategies such as tit for tat succeed by being clear, forgiving, and provocable.", meaning: "Chiến lược ăn miếng trả miếng thành công nhờ rõ ràng, tha thứ và dễ bị khiêu khích.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
      { id: "ln-toefl-c2-1-5", audio: ln_toefl_c2_1_5, text: "Noise complicates matters, since accidental defection may trigger cycles of punishment.", meaning: "Nhiễu làm phức tạp, vì phản bội vô tình có thể kích hoạt chu kỳ trừng phạt.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
      { id: "ln-toefl-c2-1-6", audio: ln_toefl_c2_1_6, text: "Generous variants restore cooperation by occasionally overlooking apparent betrayal.", meaning: "Biến thể hào phóng khôi phục hợp tác bằng đôi khi bỏ qua phản bội bề ngoài.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
      { id: "ln-toefl-c2-1-7", audio: ln_toefl_c2_1_7, text: "Institutions can alter payoffs through monitoring, sanctions, and credible commitments.", meaning: "Thể chế có thể thay đổi lợi ích qua giám sát, chế tài và cam kết đáng tin.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
      { id: "ln-toefl-c2-1-8", audio: ln_toefl_c2_1_8, text: "Thus cooperation is less a moral mystery than a problem of incentive design.", meaning: "Vì vậy hợp tác ít là bí ẩn đạo đức hơn là vấn đề thiết kế khuyến khích.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
      { id: "ln-toefl-c2-1-9", audio: ln_toefl_c2_1_9, text: "The framework illuminates everything from arms races to climate negotiations.", meaning: "Khung này soi sáng mọi thứ từ chạy đua vũ trang đến đàm phán khí hậu.", focus: "TOEFL kinh tế học nâng cao", topic: "TOEFL Listening", level: "C2" },
    ],
  },
  {
    id: "new-med-a1-1",
    cat: "medical",
    title: "At the Clinic Reception",
    level: "A1",
    focus: "Tiếp đón bệnh nhân cơ bản",
    items: [
      { id: "ln-med-a1-1-0", audio: ln_med_a1_1_0, text: "Good morning. What is your name?", meaning: "Chào buổi sáng. Tên bạn là gì?", focus: "Tiếp đón bệnh nhân cơ bản", topic: "Medical English (OET)", level: "A1" },
      { id: "ln-med-a1-1-1", audio: ln_med_a1_1_1, text: "My name is Sarah Jones.", meaning: "Tên tôi là Sarah Jones.", focus: "Tiếp đón bệnh nhân cơ bản", topic: "Medical English (OET)", level: "A1" },
      { id: "ln-med-a1-1-2", audio: ln_med_a1_1_2, text: "Do you have an appointment today?", meaning: "Bạn có lịch hẹn hôm nay không?", focus: "Tiếp đón bệnh nhân cơ bản", topic: "Medical English (OET)", level: "A1" },
      { id: "ln-med-a1-1-3", audio: ln_med_a1_1_3, text: "Yes, at ten o'clock with Doctor Brown.", meaning: "Có, lúc mười giờ với Bác sĩ Brown.", focus: "Tiếp đón bệnh nhân cơ bản", topic: "Medical English (OET)", level: "A1" },
      { id: "ln-med-a1-1-4", audio: ln_med_a1_1_4, text: "Please sit in the waiting room.", meaning: "Hãy ngồi trong phòng chờ.", focus: "Tiếp đón bệnh nhân cơ bản", topic: "Medical English (OET)", level: "A1" },
      { id: "ln-med-a1-1-5", audio: ln_med_a1_1_5, text: "The nurse will call your name soon.", meaning: "Y tá sẽ gọi tên bạn sớm.", focus: "Tiếp đón bệnh nhân cơ bản", topic: "Medical English (OET)", level: "A1" },
      { id: "ln-med-a1-1-6", audio: ln_med_a1_1_6, text: "Thank you very much.", meaning: "Cảm ơn rất nhiều.", focus: "Tiếp đón bệnh nhân cơ bản", topic: "Medical English (OET)", level: "A1" },
      { id: "ln-med-a1-1-7", audio: ln_med_a1_1_7, text: "You are welcome.", meaning: "Không có gì.", focus: "Tiếp đón bệnh nhân cơ bản", topic: "Medical English (OET)", level: "A1" },
    ],
  },
  {
    id: "new-med-a2-1",
    cat: "medical",
    title: "Describing a Cold",
    level: "A2",
    focus: "Mô tả triệu chứng cảm",
    items: [
      { id: "ln-med-a2-1-0", audio: ln_med_a2_1_0, text: "I have had a cough for three days.", meaning: "Tôi ho ba ngày rồi.", focus: "Mô tả triệu chứng cảm", topic: "Medical English (OET)", level: "A2" },
      { id: "ln-med-a2-1-1", audio: ln_med_a2_1_1, text: "Do you have a fever as well?", meaning: "Bạn cũng sốt không?", focus: "Mô tả triệu chứng cảm", topic: "Medical English (OET)", level: "A2" },
      { id: "ln-med-a2-1-2", audio: ln_med_a2_1_2, text: "Yes, my temperature was thirty-eight degrees last night.", meaning: "Có, nhiệt độ tối qua ba mươi tám độ.", focus: "Mô tả triệu chứng cảm", topic: "Medical English (OET)", level: "A2" },
      { id: "ln-med-a2-1-3", audio: ln_med_a2_1_3, text: "Are you taking any medicine at the moment?", meaning: "Bạn đang uống thuốc gì không?", focus: "Mô tả triệu chứng cảm", topic: "Medical English (OET)", level: "A2" },
      { id: "ln-med-a2-1-4", audio: ln_med_a2_1_4, text: "Only vitamin C and some cough syrup.", meaning: "Chỉ vitamin C và ít siro ho.", focus: "Mô tả triệu chứng cảm", topic: "Medical English (OET)", level: "A2" },
      { id: "ln-med-a2-1-5", audio: ln_med_a2_1_5, text: "You should rest and drink plenty of water.", meaning: "Bạn nên nghỉ ngơi và uống nhiều nước.", focus: "Mô tả triệu chứng cảm", topic: "Medical English (OET)", level: "A2" },
      { id: "ln-med-a2-1-6", audio: ln_med_a2_1_6, text: "Come back if breathing becomes difficult.", meaning: "Quay lại nếu khó thở.", focus: "Mô tả triệu chứng cảm", topic: "Medical English (OET)", level: "A2" },
      { id: "ln-med-a2-1-7", audio: ln_med_a2_1_7, text: "Thank you, doctor. I will.", meaning: "Cảm ơn bác sĩ. Tôi sẽ làm vậy.", focus: "Mô tả triệu chứng cảm", topic: "Medical English (OET)", level: "A2" },
    ],
  },
  {
    id: "new-med-b1-1",
    cat: "medical",
    title: "Taking a Patient History",
    level: "B1",
    focus: "Khai thác bệnh sử",
    items: [
      { id: "ln-med-b1-1-0", audio: ln_med_b1_1_0, text: "When did the stomach pain first begin?", meaning: "Cơn đau bụng bắt đầu khi nào?", focus: "Khai thác bệnh sử", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-1-1", audio: ln_med_b1_1_1, text: "It started after dinner two nights ago.", meaning: "Nó bắt đầu sau bữa tối hai đêm trước.", focus: "Khai thác bệnh sử", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-1-2", audio: ln_med_b1_1_2, text: "Does the pain move to your back or shoulder?", meaning: "Cơn đau lan đến lưng hoặc vai không?", focus: "Khai thác bệnh sử", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-1-3", audio: ln_med_b1_1_3, text: "No, it stays on the right side of my abdomen.", meaning: "Không, nó ở bên phải bụng.", focus: "Khai thác bệnh sử", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-1-4", audio: ln_med_b1_1_4, text: "Have you noticed fever, nausea, or loss of appetite?", meaning: "Bạn có sốt, buồn nôn hoặc chán ăn không?", focus: "Khai thác bệnh sử", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-1-5", audio: ln_med_b1_1_5, text: "I felt nauseous this morning and could not eat breakfast.", meaning: "Sáng nay tôi buồn nôn và không ăn sáng được.", focus: "Khai thác bệnh sử", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-1-6", audio: ln_med_b1_1_6, text: "We will arrange blood tests and an ultrasound scan.", meaning: "Chúng tôi sẽ sắp xếp xét nghiệm máu và siêu âm.", focus: "Khai thác bệnh sử", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-1-7", audio: ln_med_b1_1_7, text: "Please avoid eating until we have the results.", meaning: "Hãy tránh ăn đến khi có kết quả.", focus: "Khai thác bệnh sử", topic: "Medical English (OET)", level: "B1" },
    ],
  },
  {
    id: "new-med-b1-2",
    cat: "medical",
    title: "Explaining Blood Pressure",
    level: "B1",
    focus: "Giải thích cho bệnh nhân",
    items: [
      { id: "ln-med-b1-2-0", audio: ln_med_b1_2_0, text: "Your blood pressure is higher than we would like.", meaning: "Huyết áp của bạn cao hơn mức mong muốn.", focus: "Giải thích cho bệnh nhân", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-2-1", audio: ln_med_b1_2_1, text: "Does that mean I need medicine immediately?", meaning: "Điều đó nghĩa tôi cần thuốc ngay không?", focus: "Giải thích cho bệnh nhân", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-2-2", audio: ln_med_b1_2_2, text: "Not necessarily. We will measure it again over several visits.", meaning: "Không nhất thiết. Chúng ta đo lại qua vài lần khám.", focus: "Giải thích cho bệnh nhân", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-2-3", audio: ln_med_b1_2_3, text: "Reducing salt and walking daily can make a real difference.", meaning: "Giảm muối và đi bộ hằng ngày tạo khác biệt thật.", focus: "Giải thích cho bệnh nhân", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-2-4", audio: ln_med_b1_2_4, text: "I also drink two cups of coffee every morning.", meaning: "Tôi cũng uống hai tách cà phê mỗi sáng.", focus: "Giải thích cho bệnh nhân", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-2-5", audio: ln_med_b1_2_5, text: "Try reducing that gradually and monitor your readings at home.", meaning: "Thử giảm dần và theo dõi số đo tại nhà.", focus: "Giải thích cho bệnh nhân", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-2-6", audio: ln_med_b1_2_6, text: "If headaches or chest pain occur, seek help urgently.", meaning: "Nếu đau đầu hoặc đau ngực, tìm trợ giúp khẩn cấp.", focus: "Giải thích cho bệnh nhân", topic: "Medical English (OET)", level: "B1" },
      { id: "ln-med-b1-2-7", audio: ln_med_b1_2_7, text: "We will review your diary together next month.", meaning: "Chúng ta xem nhật ký cùng nhau tháng tới.", focus: "Giải thích cho bệnh nhân", topic: "Medical English (OET)", level: "B1" },
    ],
  },
  {
    id: "new-med-b2-1",
    cat: "medical",
    title: "Discussing Diabetes Management",
    level: "B2",
    focus: "Tư vấn bệnh mạn tính",
    items: [
      { id: "ln-med-b2-1-0", audio: ln_med_b2_1_0, text: "Your recent blood tests show that glucose control has improved.", meaning: "Xét nghiệm gần đây cho thấy kiểm soát đường huyết đã cải thiện.", focus: "Tư vấn bệnh mạn tính", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-1-1", audio: ln_med_b2_1_1, text: "That is reassuring, although I still struggle with evening meals.", meaning: "Điều đó yên tâm, dù tôi vẫn khó khăn bữa tối.", focus: "Tư vấn bệnh mạn tính", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-1-2", audio: ln_med_b2_1_2, text: "Portion size matters as much as the type of carbohydrate.", meaning: "Kích thước khẩu phần quan trọng như loại carbohydrate.", focus: "Tư vấn bệnh mạn tính", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-1-3", audio: ln_med_b2_1_3, text: "A dietitian can help you design meals that fit your routine.", meaning: "Chuyên gia dinh dưỡng giúp thiết kế bữa ăn phù hợp thói quen.", focus: "Tư vấn bệnh mạn tính", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-1-4", audio: ln_med_b2_1_4, text: "Should I check my glucose before driving long distances?", meaning: "Tôi có nên kiểm tra đường huyết trước lái xe đường dài không?", focus: "Tư vấn bệnh mạn tính", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-1-5", audio: ln_med_b2_1_5, text: "Yes, particularly while your medication dose is being adjusted.", meaning: "Có, nhất là khi liều thuốc đang điều chỉnh.", focus: "Tư vấn bệnh mạn tính", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-1-6", audio: ln_med_b2_1_6, text: "We also need annual eye, kidney, and foot examinations.", meaning: "Chúng ta cũng cần khám mắt, thận và chân hằng năm.", focus: "Tư vấn bệnh mạn tính", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-1-7", audio: ln_med_b2_1_7, text: "Small consistent changes are more sustainable than strict short-term diets.", meaning: "Thay đổi nhỏ nhất quán bền vững hơn ăn kiêng nghiêm ngặt ngắn hạn.", focus: "Tư vấn bệnh mạn tính", topic: "Medical English (OET)", level: "B2" },
    ],
  },
  {
    id: "new-med-b2-2",
    cat: "medical",
    title: "Handover on the Ward",
    level: "B2",
    focus: "Bàn giao ca bệnh viện",
    items: [
      { id: "ln-med-b2-2-0", audio: ln_med_b2_2_0, text: "Mrs Carter was admitted overnight with worsening breathlessness.", meaning: "Bà Carter nhập viện qua đêm với khó thở tăng.", focus: "Bàn giao ca bệnh viện", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-2-1", audio: ln_med_b2_2_1, text: "Her oxygen saturation improved after nebulised treatment.", meaning: "Độ bão hòa oxy cải thiện sau khí dung.", focus: "Bàn giao ca bệnh viện", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-2-2", audio: ln_med_b2_2_2, text: "Chest imaging shows fluid at the base of the left lung.", meaning: "Hình ảnh ngực cho thấy dịch đáy phổi trái.", focus: "Bàn giao ca bệnh viện", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-2-3", audio: ln_med_b2_2_3, text: "We have started antibiotics and are awaiting culture results.", meaning: "Chúng tôi bắt đầu kháng sinh và chờ kết quả cấy.", focus: "Bàn giao ca bệnh viện", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-2-4", audio: ln_med_b2_2_4, text: "Her blood pressure remains stable, but urine output is low.", meaning: "Huyết áp ổn định, nhưng lượng nước tiểu thấp.", focus: "Bàn giao ca bệnh viện", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-2-5", audio: ln_med_b2_2_5, text: "Please repeat kidney function tests this afternoon.", meaning: "Hãy lặp lại xét nghiệm chức năng thận chiều nay.", focus: "Bàn giao ca bệnh viện", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-2-6", audio: ln_med_b2_2_6, text: "The family has been updated and will visit at four.", meaning: "Gia đình đã được cập nhật và sẽ thăm lúc bốn giờ.", focus: "Bàn giao ca bệnh viện", topic: "Medical English (OET)", level: "B2" },
      { id: "ln-med-b2-2-7", audio: ln_med_b2_2_7, text: "Escalate to the registrar if oxygen requirements increase.", meaning: "Báo bác sĩ nội trú nếu nhu cầu oxy tăng.", focus: "Bàn giao ca bệnh viện", topic: "Medical English (OET)", level: "B2" },
    ],
  },
  {
    id: "new-med-c1-1",
    cat: "medical",
    title: "Breaking Difficult News",
    level: "C1",
    focus: "Giao tiếp nhạy cảm OET",
    items: [
      { id: "ln-med-c1-1-0", audio: ln_med_c1_1_0, text: "Thank you for coming in. I have the results of your biopsy.", meaning: "Cảm ơn bạn đã đến. Tôi có kết quả sinh thiết.", focus: "Giao tiếp nhạy cảm OET", topic: "Medical English (OET)", level: "C1" },
      { id: "ln-med-c1-1-1", audio: ln_med_c1_1_1, text: "I am afraid the findings confirm a malignant tumour.", meaning: "Tôi e rằng kết quả xác nhận khối u ác tính.", focus: "Giao tiếp nhạy cảm OET", topic: "Medical English (OET)", level: "C1" },
      { id: "ln-med-c1-1-2", audio: ln_med_c1_1_2, text: "I know this is not the news you were hoping to hear.", meaning: "Tôi biết đây không phải tin bạn hy vọng nghe.", focus: "Giao tiếp nhạy cảm OET", topic: "Medical English (OET)", level: "C1" },
      { id: "ln-med-c1-1-3", audio: ln_med_c1_1_3, text: "We will take this one step at a time and involve the specialist team.", meaning: "Chúng ta từng bước và mời đội chuyên khoa.", focus: "Giao tiếp nhạy cảm OET", topic: "Medical English (OET)", level: "C1" },
      { id: "ln-med-c1-1-4", audio: ln_med_c1_1_4, text: "The next scan will establish whether the disease has spread.", meaning: "Chụp tiếp theo xác định bệnh đã lan chưa.", focus: "Giao tiếp nhạy cảm OET", topic: "Medical English (OET)", level: "C1" },
      { id: "ln-med-c1-1-5", audio: ln_med_c1_1_5, text: "Treatment options may include surgery, chemotherapy, or a combination.", meaning: "Lựa chọn điều trị có thể gồm phẫu thuật, hóa trị hoặc kết hợp.", focus: "Giao tiếp nhạy cảm OET", topic: "Medical English (OET)", level: "C1" },
      { id: "ln-med-c1-1-6", audio: ln_med_c1_1_6, text: "You do not need to decide everything today.", meaning: "Bạn không cần quyết định mọi thứ hôm nay.", focus: "Giao tiếp nhạy cảm OET", topic: "Medical English (OET)", level: "C1" },
      { id: "ln-med-c1-1-7", audio: ln_med_c1_1_7, text: "I will arrange for a specialist nurse to contact you this afternoon.", meaning: "Tôi sắp xếp y tá chuyên khoa liên hệ chiều nay.", focus: "Giao tiếp nhạy cảm OET", topic: "Medical English (OET)", level: "C1" },
    ],
  },
  {
    id: "new-med-c2-1",
    cat: "medical",
    title: "Ethics of Resource Allocation",
    level: "C2",
    focus: "Đạo đức y tế nâng cao",
    items: [
      { id: "ln-med-c2-1-0", audio: ln_med_c2_1_0, text: "Resource allocation in intensive care exposes tensions between utility and equity.", meaning: "Phân bổ nguồn lực hồi sức tích cực lộ căng thẳng giữa hữu ích và công bằng.", focus: "Đạo đức y tế nâng cao", topic: "Medical English (OET)", level: "C2" },
      { id: "ln-med-c2-1-1", audio: ln_med_c2_1_1, text: "Prognostic scores can inform judgement but cannot replace it.", meaning: "Điểm tiên lượng thông tin phán đoán nhưng không thay thế nó.", focus: "Đạo đức y tế nâng cao", topic: "Medical English (OET)", level: "C2" },
      { id: "ln-med-c2-1-2", audio: ln_med_c2_1_2, text: "Clinicians must guard against biases that devalue disability or age.", meaning: "Bác sĩ phải đề phòng thiên kiến hạ thấp khuyết tật hoặc tuổi.", focus: "Đạo đức y tế nâng cao", topic: "Medical English (OET)", level: "C2" },
      { id: "ln-med-c2-1-3", audio: ln_med_c2_1_3, text: "Transparent criteria sustain public trust during periods of scarcity.", meaning: "Tiêu chí minh bạch duy trì niềm tin công chúng thời khan hiếm.", focus: "Đạo đức y tế nâng cao", topic: "Medical English (OET)", level: "C2" },
      { id: "ln-med-c2-1-4", audio: ln_med_c2_1_4, text: "Families deserve explanations that are honest without being brutal.", meaning: "Gia đình xứng đáng giải thích trung thực mà không tàn nhẫn.", focus: "Đạo đức y tế nâng cao", topic: "Medical English (OET)", level: "C2" },
      { id: "ln-med-c2-1-5", audio: ln_med_c2_1_5, text: "Moral distress arises when professionals feel constrained from acting as they believe right.", meaning: "Căng thẳng đạo đức nảy sinh khi chuyên gia cảm thấy bị ngăn hành động đúng niềm tin.", focus: "Đạo đức y tế nâng cao", topic: "Medical English (OET)", level: "C2" },
      { id: "ln-med-c2-1-6", audio: ln_med_c2_1_6, text: "Institutions should therefore provide structured forums for ethical reflection.", meaning: "Thể chế vì thế nên cung cấp diễn đàn có cấu trúc cho phản tư đạo đức.", focus: "Đạo đức y tế nâng cao", topic: "Medical English (OET)", level: "C2" },
      { id: "ln-med-c2-1-7", audio: ln_med_c2_1_7, text: "Scarcity does not abolish compassion; it makes its disciplined expression more necessary.", meaning: "Khan hiếm không bãi bỏ lòng trắc ẩn; nó khiến biểu hiện kỷ luật của nó cần thiết hơn.", focus: "Đạo đức y tế nâng cao", topic: "Medical English (OET)", level: "C2" },
    ],
  },
  {
    id: "new-video-a1-1",
    cat: "random-videos",
    title: "A Morning at the Market",
    level: "A1",
    focus: "Video slide: chợ buổi sáng",
    items: [
      { id: "ln-video-a1-1-0", audio: ln_video_a1_1_0, text: "The market opens early in the morning.", meaning: "Chợ mở sớm buổi sáng.", focus: "Video slide: chợ buổi sáng", topic: "Random Videos", level: "A1" },
      { id: "ln-video-a1-1-1", audio: ln_video_a1_1_1, text: "A woman sells fresh bread and fruit.", meaning: "Một người phụ nữ bán bánh mì tươi và trái cây.", focus: "Video slide: chợ buổi sáng", topic: "Random Videos", level: "A1" },
      { id: "ln-video-a1-1-2", audio: ln_video_a1_1_2, text: "Children choose red apples and yellow bananas.", meaning: "Trẻ em chọn táo đỏ và chuối vàng.", focus: "Video slide: chợ buổi sáng", topic: "Random Videos", level: "A1" },
      { id: "ln-video-a1-1-3", audio: ln_video_a1_1_3, text: "An old man drinks tea near the flowers.", meaning: "Một ông lão uống trà gần hoa.", focus: "Video slide: chợ buổi sáng", topic: "Random Videos", level: "A1" },
      { id: "ln-video-a1-1-4", audio: ln_video_a1_1_4, text: "The market is busy and friendly.", meaning: "Chợ bận rộn và thân thiện.", focus: "Video slide: chợ buổi sáng", topic: "Random Videos", level: "A1" },
      { id: "ln-video-a1-1-5", audio: ln_video_a1_1_5, text: "Everyone smiles and says good morning.", meaning: "Mọi người mỉm cười và chào buổi sáng.", focus: "Video slide: chợ buổi sáng", topic: "Random Videos", level: "A1" },
      { id: "ln-video-a1-1-6", audio: ln_video_a1_1_6, text: "Bags are full of vegetables and eggs.", meaning: "Túi đầy rau và trứng.", focus: "Video slide: chợ buổi sáng", topic: "Random Videos", level: "A1" },
      { id: "ln-video-a1-1-7", audio: ln_video_a1_1_7, text: "The sun shines over the colourful market.", meaning: "Mặt trời chiếu trên chợ nhiều màu.", focus: "Video slide: chợ buổi sáng", topic: "Random Videos", level: "A1" },
    ],
  },
  {
    id: "new-video-a2-1",
    cat: "random-videos",
    title: "How to Make a Paper Plane",
    level: "A2",
    focus: "Video slide: hướng dẫn gấp giấy",
    items: [
      { id: "ln-video-a2-1-0", audio: ln_video_a2_1_0, text: "Take a clean sheet of paper and fold it in half.", meaning: "Lấy tờ giấy sạch và gấp đôi.", focus: "Video slide: hướng dẫn gấp giấy", topic: "Random Videos", level: "A2" },
      { id: "ln-video-a2-1-1", audio: ln_video_a2_1_1, text: "Open it again so you can see the centre line.", meaning: "Mở lại để thấy đường giữa.", focus: "Video slide: hướng dẫn gấp giấy", topic: "Random Videos", level: "A2" },
      { id: "ln-video-a2-1-2", audio: ln_video_a2_1_2, text: "Fold the top corners toward the middle.", meaning: "Gấp góc trên về giữa.", focus: "Video slide: hướng dẫn gấp giấy", topic: "Random Videos", level: "A2" },
      { id: "ln-video-a2-1-3", audio: ln_video_a2_1_3, text: "Now fold the new edges toward the centre as well.", meaning: "Giờ gấp cạnh mới về giữa nữa.", focus: "Video slide: hướng dẫn gấp giấy", topic: "Random Videos", level: "A2" },
      { id: "ln-video-a2-1-4", audio: ln_video_a2_1_4, text: "Fold the plane in half along the first line.", meaning: "Gấp máy bay đôi dọc đường đầu tiên.", focus: "Video slide: hướng dẫn gấp giấy", topic: "Random Videos", level: "A2" },
      { id: "ln-video-a2-1-5", audio: ln_video_a2_1_5, text: "Make two wings of equal size.", meaning: "Làm hai cánh bằng nhau.", focus: "Video slide: hướng dẫn gấp giấy", topic: "Random Videos", level: "A2" },
      { id: "ln-video-a2-1-6", audio: ln_video_a2_1_6, text: "Hold the plane gently and throw it forward.", meaning: "Cầm máy bay nhẹ và ném về phía trước.", focus: "Video slide: hướng dẫn gấp giấy", topic: "Random Videos", level: "A2" },
      { id: "ln-video-a2-1-7", audio: ln_video_a2_1_7, text: "If it turns left, adjust the wings slightly.", meaning: "Nếu nó rẽ trái, điều chỉnh cánh một chút.", focus: "Video slide: hướng dẫn gấp giấy", topic: "Random Videos", level: "A2" },
    ],
  },
  {
    id: "new-video-b1-1",
    cat: "random-videos",
    title: "Inside a Mountain Observatory",
    level: "B1",
    focus: "Video slide: đài quan sát",
    items: [
      { id: "ln-video-b1-1-0", audio: ln_video_b1_1_0, text: "High above the clouds, astronomers work through the cold night.", meaning: "Cao trên mây, nhà thiên văn làm việc qua đêm lạnh.", focus: "Video slide: đài quan sát", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-1-1", audio: ln_video_b1_1_1, text: "Their telescope collects light from galaxies millions of years old.", meaning: "Kính thiên văn thu ánh sáng từ thiên hà hàng triệu năm tuổi.", focus: "Video slide: đài quan sát", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-1-2", audio: ln_video_b1_1_2, text: "Computers control the dome and track objects across the sky.", meaning: "Máy tính điều khiển mái vòm và theo dõi vật thể trên trời.", focus: "Video slide: đài quan sát", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-1-3", audio: ln_video_b1_1_3, text: "Even moonlight can interfere with sensitive observations.", meaning: "Ngay ánh trăng có thể cản trở quan sát nhạy.", focus: "Video slide: đài quan sát", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-1-4", audio: ln_video_b1_1_4, text: "Researchers therefore plan projects around the lunar cycle.", meaning: "Nhà nghiên cứu vì thế lên kế hoạch dự án quanh chu kỳ trăng.", focus: "Video slide: đài quan sát", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-1-5", audio: ln_video_b1_1_5, text: "Data travels instantly to universities around the world.", meaning: "Dữ liệu truyền tức thì đến đại học khắp thế giới.", focus: "Video slide: đài quan sát", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-1-6", audio: ln_video_b1_1_6, text: "At dawn, the team closes the dome and reviews the night's images.", meaning: "Lúc bình minh, đội đóng mái vòm và xem ảnh đêm.", focus: "Video slide: đài quan sát", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-1-7", audio: ln_video_b1_1_7, text: "Each clear night adds another piece to our map of the universe.", meaning: "Mỗi đêm quang thêm một mảnh vào bản đồ vũ trụ.", focus: "Video slide: đài quan sát", topic: "Random Videos", level: "B1" },
    ],
  },
  {
    id: "new-video-b1-2",
    cat: "random-videos",
    title: "The Life of a Beekeeper",
    level: "B1",
    focus: "Video slide: nuôi ong",
    items: [
      { id: "ln-video-b1-2-0", audio: ln_video_b1_2_0, text: "Maria keeps forty hives on a hillside covered with wild flowers.", meaning: "Maria nuôi bốn mươi tổ ong trên sườn đồi đầy hoa dại.", focus: "Video slide: nuôi ong", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-2-1", audio: ln_video_b1_2_1, text: "She visits them weekly to check the health of each colony.", meaning: "Cô thăm hằng tuần kiểm tra sức khỏe mỗi đàn.", focus: "Video slide: nuôi ong", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-2-2", audio: ln_video_b1_2_2, text: "Smoke calms the bees before she opens a hive.", meaning: "Khói làm ong bình tĩnh trước khi cô mở tổ.", focus: "Video slide: nuôi ong", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-2-3", audio: ln_video_b1_2_3, text: "A healthy queen can lay more than a thousand eggs a day.", meaning: "Ong chúa khỏe đẻ hơn một nghìn trứng mỗi ngày.", focus: "Video slide: nuôi ong", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-2-4", audio: ln_video_b1_2_4, text: "Maria never takes all the honey, because bees need food for winter.", meaning: "Maria không bao giờ lấy hết mật, vì ong cần thức ăn mùa đông.", focus: "Video slide: nuôi ong", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-2-5", audio: ln_video_b1_2_5, text: "Local farmers rent her hives to pollinate fruit trees.", meaning: "Nông dân địa phương thuê tổ ong thụ phấn cây ăn quả.", focus: "Video slide: nuôi ong", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-2-6", audio: ln_video_b1_2_6, text: "Pesticides remain the greatest threat to her colonies.", meaning: "Thuốc trừ sâu vẫn là mối đe dọa lớn nhất với đàn ong.", focus: "Video slide: nuôi ong", topic: "Random Videos", level: "B1" },
      { id: "ln-video-b1-2-7", audio: ln_video_b1_2_7, text: "She says beekeeping teaches patience better than any book.", meaning: "Cô nói nuôi ong dạy kiên nhẫn tốt hơn mọi cuốn sách.", focus: "Video slide: nuôi ong", topic: "Random Videos", level: "B1" },
    ],
  },
  {
    id: "new-video-b2-1",
    cat: "random-videos",
    title: "Restoring a Wetland",
    level: "B2",
    focus: "Video slide: phục hồi đất ngập nước",
    items: [
      { id: "ln-video-b2-1-0", audio: ln_video_b2_1_0, text: "A decade ago, this wetland was drained for grazing land.", meaning: "Một thập kỷ trước, đất ngập nước này bị thoát nước làm đồng cỏ.", focus: "Video slide: phục hồi đất ngập nước", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-1-1", audio: ln_video_b2_1_1, text: "Conservationists blocked the drainage channels and allowed water to return.", meaning: "Nhà bảo tồn chặn kênh thoát nước và để nước trở lại.", focus: "Video slide: phục hồi đất ngập nước", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-1-2", audio: ln_video_b2_1_2, text: "Within two years, frogs and dragonflies had recolonised the pools.", meaning: "Trong hai năm, ếch và chuồn chuồn tái định cư các ao.", focus: "Video slide: phục hồi đất ngập nước", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-1-3", audio: ln_video_b2_1_3, text: "Migratory birds now stop here during their long journeys.", meaning: "Chim di cư giờ dừng ở đây trong hành trình dài.", focus: "Video slide: phục hồi đất ngập nước", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-1-4", audio: ln_video_b2_1_4, text: "The wetland also filters agricultural runoff before it reaches the river.", meaning: "Đất ngập nước cũng lọc dòng chảy nông nghiệp trước khi đến sông.", focus: "Video slide: phục hồi đất ngập nước", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-1-5", audio: ln_video_b2_1_5, text: "Nearby villages report fewer floods after heavy rain.", meaning: "Làng gần báo ít lũ hơn sau mưa lớn.", focus: "Video slide: phục hồi đất ngập nước", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-1-6", audio: ln_video_b2_1_6, text: "Volunteers monitor water levels and remove invasive plants.", meaning: "Tình nguyện viên theo dõi mực nước và loại bỏ cây xâm lấn.", focus: "Video slide: phục hồi đất ngập nước", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-1-7", audio: ln_video_b2_1_7, text: "Restoration, the project shows, can benefit wildlife and people simultaneously.", meaning: "Phục hồi, dự án cho thấy, có thể lợi cho động vật hoang dã và con người cùng lúc.", focus: "Video slide: phục hồi đất ngập nước", topic: "Random Videos", level: "B2" },
    ],
  },
  {
    id: "new-video-b2-2",
    cat: "random-videos",
    title: "How Bridges Are Inspected",
    level: "B2",
    focus: "Video slide: kiểm tra cầu",
    items: [
      { id: "ln-video-b2-2-0", audio: ln_video_b2_2_0, text: "Bridge inspectors examine structures that most drivers never notice.", meaning: "Thanh tra cầu kiểm tra công trình hầu hết tài xế không nhận thấy.", focus: "Video slide: kiểm tra cầu", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-2-1", audio: ln_video_b2_2_1, text: "They look for cracks, corrosion, and movement in expansion joints.", meaning: "Họ tìm vết nứt, ăn mòn và chuyển động khớp giãn nở.", focus: "Video slide: kiểm tra cầu", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-2-2", audio: ln_video_b2_2_2, text: "Drones now reach areas that once required scaffolding and road closures.", meaning: "Drone giờ đến khu vực từng cần giàn giáo và đóng đường.", focus: "Video slide: kiểm tra cầu", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-2-3", audio: ln_video_b2_2_3, text: "Sensors embedded in concrete report strain in real time.", meaning: "Cảm biến trong bê tông báo biến dạng thời gian thực.", focus: "Video slide: kiểm tra cầu", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-2-4", audio: ln_video_b2_2_4, text: "Nevertheless, experienced inspectors still tap steel and listen for hollow sounds.", meaning: "Tuy vậy, thanh tra giàu kinh nghiệm vẫn gõ thép và nghe tiếng rỗng.", focus: "Video slide: kiểm tra cầu", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-2-5", audio: ln_video_b2_2_5, text: "Their reports determine whether repairs are urgent or routine.", meaning: "Báo cáo của họ quyết định sửa chữa khẩn cấp hay thường xuyên.", focus: "Video slide: kiểm tra cầu", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-2-6", audio: ln_video_b2_2_6, text: "Postponing maintenance rarely saves money in the long term.", meaning: "Trì hoãn bảo trì hiếm khi tiết kiệm tiền dài hạn.", focus: "Video slide: kiểm tra cầu", topic: "Random Videos", level: "B2" },
      { id: "ln-video-b2-2-7", audio: ln_video_b2_2_7, text: "A safe bridge is the product of invisible, repetitive care.", meaning: "Cầu an toàn là sản phẩm của chăm sóc vô hình, lặp lại.", focus: "Video slide: kiểm tra cầu", topic: "Random Videos", level: "B2" },
    ],
  },
  {
    id: "new-video-c1-1",
    cat: "random-videos",
    title: "The Archive of Vanishing Sounds",
    level: "C1",
    focus: "Video slide: lưu trữ âm thanh",
    items: [
      { id: "ln-video-c1-1-0", audio: ln_video_c1_1_0, text: "Sound archivists travel the world recording noises that are about to disappear.", meaning: "Nhà lưu trữ âm thanh đi khắp thế giới ghi tiếng sắp biến mất.", focus: "Video slide: lưu trữ âm thanh", topic: "Random Videos", level: "C1" },
      { id: "ln-video-c1-1-1", audio: ln_video_c1_1_1, text: "Their collection includes mechanical clocks, ferry horns, and markets before dawn.", meaning: "Bộ sưu tập gồm đồng hồ cơ, còi phà và chợ trước bình minh.", focus: "Video slide: lưu trữ âm thanh", topic: "Random Videos", level: "C1" },
      { id: "ln-video-c1-1-2", audio: ln_video_c1_1_2, text: "A recording preserves more than acoustics; it captures social rhythms and vanished technologies.", meaning: "Bản ghi lưu giữ hơn âm học; nó bắt nhịp xã hội và công nghệ biến mất.", focus: "Video slide: lưu trữ âm thanh", topic: "Random Videos", level: "C1" },
      { id: "ln-video-c1-1-3", audio: ln_video_c1_1_3, text: "Researchers compare soundscapes across decades to study urban transformation.", meaning: "Nhà nghiên cứu so sánh cảnh quan âm thanh qua thập kỷ nghiên cứu biến đổi đô thị.", focus: "Video slide: lưu trữ âm thanh", topic: "Random Videos", level: "C1" },
      { id: "ln-video-c1-1-4", audio: ln_video_c1_1_4, text: "Some contributors donate voicemail messages from relatives who have died.", meaning: "Một số người đóng góp tin nhắn thoại từ người thân đã mất.", focus: "Video slide: lưu trữ âm thanh", topic: "Random Videos", level: "C1" },
      { id: "ln-video-c1-1-5", audio: ln_video_c1_1_5, text: "Ethical questions arise about consent and the ownership of memory.", meaning: "Câu hỏi đạo đức nảy sinh về đồng ý và sở hữu ký ức.", focus: "Video slide: lưu trữ âm thanh", topic: "Random Videos", level: "C1" },
      { id: "ln-video-c1-1-6", audio: ln_video_c1_1_6, text: "The archive therefore restricts access to sensitive recordings.", meaning: "Kho lưu trữ vì thế hạn chế truy cập bản ghi nhạy cảm.", focus: "Video slide: lưu trữ âm thanh", topic: "Random Videos", level: "C1" },
      { id: "ln-video-c1-1-7", audio: ln_video_c1_1_7, text: "Listening, its curators argue, is a form of historical attention.", meaning: "Lắng nghe, người phụ trách lập luận, là hình thức chú ý lịch sử.", focus: "Video slide: lưu trữ âm thanh", topic: "Random Videos", level: "C1" },
    ],
  },
  {
    id: "new-video-c2-1",
    cat: "random-videos",
    title: "Cartography of the Deep Ocean",
    level: "C2",
    focus: "Video slide: bản đồ đáy biển",
    items: [
      { id: "ln-video-c2-1-0", audio: ln_video_c2_1_0, text: "More of the Moon's surface has been mapped in detail than the floor of Earth's oceans.", meaning: "Bề mặt Mặt Trăng được lập bản đồ chi tiết nhiều hơn đáy đại dương Trái Đất.", focus: "Video slide: bản đồ đáy biển", topic: "Random Videos", level: "C2" },
      { id: "ln-video-c2-1-1", audio: ln_video_c2_1_1, text: "Multibeam sonar now reveals submarine canyons, seamounts, and hydrothermal vent fields.", meaning: "Sonar đa tia giờ lộ hẻm núi dưới biển, núi biển và trường lỗ thủy nhiệt.", focus: "Video slide: bản đồ đáy biển", topic: "Random Videos", level: "C2" },
      { id: "ln-video-c2-1-2", audio: ln_video_c2_1_2, text: "Autonomous vehicles descend where pressure would crush conventional equipment.", meaning: "Phương tiện tự hành xuống nơi áp suất nghiền thiết bị thông thường.", focus: "Video slide: bản đồ đáy biển", topic: "Random Videos", level: "C2" },
      { id: "ln-video-c2-1-3", audio: ln_video_c2_1_3, text: "Their maps inform cable routes, conservation zones, and assessments of geological hazard.", meaning: "Bản đồ của chúng thông tin tuyến cáp, khu bảo tồn và đánh giá nguy hiểm địa chất.", focus: "Video slide: bản đồ đáy biển", topic: "Random Videos", level: "C2" },
      { id: "ln-video-c2-1-4", audio: ln_video_c2_1_4, text: "Yet commercial interest in deep-sea minerals complicates the politics of exploration.", meaning: "Nhưng lợi ích thương mại khoáng sản biển sâu làm phức tạp chính trị khám phá.", focus: "Video slide: bản đồ đáy biển", topic: "Random Videos", level: "C2" },
      { id: "ln-video-c2-1-5", audio: ln_video_c2_1_5, text: "Scientists warn that ecosystems adapted to darkness recover with glacial slowness.", meaning: "Nhà khoa học cảnh báo hệ sinh thái thích nghi bóng tối phục hồi chậm như băng hà.", focus: "Video slide: bản đồ đáy biển", topic: "Random Videos", level: "C2" },
      { id: "ln-video-c2-1-6", audio: ln_video_c2_1_6, text: "Mapping, in this context, is never a neutral act.", meaning: "Lập bản đồ, trong bối cảnh này, không bao giờ là hành động trung lập.", focus: "Video slide: bản đồ đáy biển", topic: "Random Videos", level: "C2" },
      { id: "ln-video-c2-1-7", audio: ln_video_c2_1_7, text: "To render the abyss legible is also to render it available for exploitation.", meaning: "Làm vực thẳm dễ đọc cũng là làm nó sẵn sàng cho khai thác.", focus: "Video slide: bản đồ đáy biển", topic: "Random Videos", level: "C2" },
    ],
  },
  {
    id: "new-num-a1-1",
    cat: "numbers",
    title: "Numbers 1 to 20",
    level: "A1",
    focus: "Số đếm cơ bản",
    items: [
      { id: "ln-num-a1-1-0", audio: ln_num_a1_1_0, text: "One, two, three, four, five.", meaning: "Một, hai, ba, bốn, năm.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-1-1", audio: ln_num_a1_1_1, text: "Six, seven, eight, nine, ten.", meaning: "Sáu, bảy, tám, chín, mười.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-1-2", audio: ln_num_a1_1_2, text: "Eleven, twelve, thirteen, fourteen, fifteen.", meaning: "Mười một, mười hai, mười ba, mười bốn, mười lăm.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-1-3", audio: ln_num_a1_1_3, text: "Sixteen, seventeen, eighteen, nineteen, twenty.", meaning: "Mười sáu, mười bảy, mười tám, mười chín, hai mươi.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-1-4", audio: ln_num_a1_1_4, text: "I have three apples and seven oranges.", meaning: "Tôi có ba quả táo và bảy quả cam.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-1-5", audio: ln_num_a1_1_5, text: "There are twelve students in the class.", meaning: "Có mười hai học sinh trong lớp.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-1-6", audio: ln_num_a1_1_6, text: "She is eighteen years old.", meaning: "Cô ấy mười tám tuổi.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-1-7", audio: ln_num_a1_1_7, text: "The bus number is fifteen.", meaning: "Số xe buýt là mười lăm.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-1-8", audio: ln_num_a1_1_8, text: "We need twenty chairs for the party.", meaning: "Chúng ta cần hai mươi ghế cho bữa tiệc.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-1-9", audio: ln_num_a1_1_9, text: "He bought nine eggs at the market.", meaning: "Anh ấy mua chín quả trứng ở chợ.", focus: "Số đếm cơ bản", topic: "Numbers", level: "A1" },
    ],
  },
  {
    id: "new-num-a1-2",
    cat: "numbers",
    title: "Prices and Money",
    level: "A1",
    focus: "Giá tiền",
    items: [
      { id: "ln-num-a1-2-0", audio: ln_num_a1_2_0, text: "This notebook costs five dollars.", meaning: "Cuốn sổ này tốn năm đô la.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-2-1", audio: ln_num_a1_2_1, text: "The ticket is twelve dollars and fifty cents.", meaning: "Vé là mười hai đô la năm mươi xu.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-2-2", audio: ln_num_a1_2_2, text: "A cup of coffee costs three dollars seventy-five.", meaning: "Một tách cà phê tốn ba đô la bảy mươi lăm.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-2-3", audio: ln_num_a1_2_3, text: "These shoes are forty-nine dollars.", meaning: "Đôi giày này bốn mươi chín đô la.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-2-4", audio: ln_num_a1_2_4, text: "The hotel room is eighty dollars a night.", meaning: "Phòng khách sạn tám mươi đô la một đêm.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-2-5", audio: ln_num_a1_2_5, text: "She paid twenty dollars and received five dollars change.", meaning: "Cô ấy trả hai mươi đô la và nhận năm đô la tiền thừa.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-2-6", audio: ln_num_a1_2_6, text: "Two sandwiches cost fifteen dollars in total.", meaning: "Hai bánh sandwich tốn tổng mười lăm đô la.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-2-7", audio: ln_num_a1_2_7, text: "The book was twenty-five dollars, but now it is eighteen.", meaning: "Cuốn sách từng hai mươi lăm đô la, giờ mười tám.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-2-8", audio: ln_num_a1_2_8, text: "I need one hundred dollars for the trip.", meaning: "Tôi cần một trăm đô la cho chuyến đi.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-2-9", audio: ln_num_a1_2_9, text: "The phone costs three hundred and ninety-nine dollars.", meaning: "Điện thoại tốn ba trăm chín mươi chín đô la.", focus: "Giá tiền", topic: "Numbers", level: "A1" },
    ],
  },
  {
    id: "new-num-a1-3",
    cat: "numbers",
    title: "Time and Dates",
    level: "A1",
    focus: "Giờ và ngày tháng",
    items: [
      { id: "ln-num-a1-3-0", audio: ln_num_a1_3_0, text: "The meeting starts at nine thirty.", meaning: "Cuộc họp bắt đầu lúc chín giờ ba mươi.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-3-1", audio: ln_num_a1_3_1, text: "My train leaves at seven fifteen in the morning.", meaning: "Tàu của tôi rời lúc bảy giờ mười lăm sáng.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-3-2", audio: ln_num_a1_3_2, text: "Lunch is at twelve forty-five.", meaning: "Bữa trưa lúc mười hai giờ bốn mươi lăm.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-3-3", audio: ln_num_a1_3_3, text: "Her birthday is on March third.", meaning: "Sinh nhật cô ấy ngày ba tháng ba.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-3-4", audio: ln_num_a1_3_4, text: "We arrived on June twenty-first.", meaning: "Chúng tôi đến ngày hai mươi mốt tháng sáu.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-3-5", audio: ln_num_a1_3_5, text: "The shop closes at eight o'clock tonight.", meaning: "Cửa hàng đóng lúc tám giờ tối nay.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-3-6", audio: ln_num_a1_3_6, text: "He wakes up at six oh five every day.", meaning: "Anh ấy dậy lúc sáu giờ năm mỗi ngày.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-3-7", audio: ln_num_a1_3_7, text: "The film begins at seven twenty in the evening.", meaning: "Phim bắt đầu lúc bảy giờ hai mươi tối.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-3-8", audio: ln_num_a1_3_8, text: "Today is Friday, October tenth.", meaning: "Hôm nay thứ sáu, ngày mười tháng mười.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-3-9", audio: ln_num_a1_3_9, text: "The class finishes at four fifty.", meaning: "Lớp kết thúc lúc bốn giờ năm mươi.", focus: "Giờ và ngày tháng", topic: "Numbers", level: "A1" },
    ],
  },
  {
    id: "new-num-a1-4",
    cat: "numbers",
    title: "Phone Numbers and Addresses",
    level: "A1",
    focus: "Số điện thoại và địa chỉ",
    items: [
      { id: "ln-num-a1-4-0", audio: ln_num_a1_4_0, text: "My phone number is zero nine one, two three four, five six seven.", meaning: "Số điện thoại của tôi là không chín một, hai ba bốn, năm sáu bảy.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-4-1", audio: ln_num_a1_4_1, text: "Call me at eight eight eight, one two three four.", meaning: "Gọi tôi số tám tám tám, một hai ba bốn.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-4-2", audio: ln_num_a1_4_2, text: "She lives at twenty-five Green Street.", meaning: "Cô ấy sống ở số hai mươi lăm phố Green.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-4-3", audio: ln_num_a1_4_3, text: "The office is on the fourteenth floor.", meaning: "Văn phòng ở tầng mười bốn.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-4-4", audio: ln_num_a1_4_4, text: "Room three hundred and two is on your left.", meaning: "Phòng ba trăm lẻ hai bên trái bạn.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-4-5", audio: ln_num_a1_4_5, text: "His address is one hundred and ten River Road.", meaning: "Địa chỉ anh ấy một trăm mười đường River.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-4-6", audio: ln_num_a1_4_6, text: "The postcode is one zero two three four.", meaning: "Mã bưu điện một không hai ba bốn.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-4-7", audio: ln_num_a1_4_7, text: "Take bus number forty-seven to the station.", meaning: "Đi xe buýt số bốn mươi bảy đến ga.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-4-8", audio: ln_num_a1_4_8, text: "Gate nineteen is at the end of the hall.", meaning: "Cổng mười chín cuối sảnh.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
      { id: "ln-num-a1-4-9", audio: ln_num_a1_4_9, text: "My room number is seven zero six.", meaning: "Số phòng tôi bảy không sáu.", focus: "Số điện thoại và địa chỉ", topic: "Numbers", level: "A1" },
    ],
  },
  {
    id: "new-num-a2-1",
    cat: "numbers",
    title: "Large Numbers and Quantities",
    level: "A2",
    focus: "Số lớn và số lượng",
    items: [
      { id: "ln-num-a2-1-0", audio: ln_num_a2_1_0, text: "The stadium can hold sixty-five thousand people.", meaning: "Sân vận động chứa sáu mươi lăm nghìn người.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-1-1", audio: ln_num_a2_1_1, text: "About two million tourists visit the city each year.", meaning: "Khoảng hai triệu du khách thăm thành phố mỗi năm.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-1-2", audio: ln_num_a2_1_2, text: "The company sold three hundred and fifty thousand phones last month.", meaning: "Công ty bán ba trăm năm mươi nghìn điện thoại tháng trước.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-1-3", audio: ln_num_a2_1_3, text: "This bridge is one thousand two hundred metres long.", meaning: "Cây cầu này dài một nghìn hai trăm mét.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-1-4", audio: ln_num_a2_1_4, text: "The population grew from nine hundred thousand to one point two million.", meaning: "Dân số tăng từ chín trăm nghìn lên một phẩy hai triệu.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-1-5", audio: ln_num_a2_1_5, text: "She read four hundred and eighty pages in a week.", meaning: "Cô ấy đọc bốn trăm tám mươi trang trong một tuần.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-1-6", audio: ln_num_a2_1_6, text: "The mountain is two thousand five hundred metres high.", meaning: "Ngọn núi cao hai nghìn năm trăm mét.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-1-7", audio: ln_num_a2_1_7, text: "We received one thousand and twenty applications.", meaning: "Chúng tôi nhận một nghìn không trăm hai mươi đơn.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-1-8", audio: ln_num_a2_1_8, text: "The budget is fifteen million dollars.", meaning: "Ngân sách mười lăm triệu đô la.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-1-9", audio: ln_num_a2_1_9, text: "Nearly seventy-five percent of students passed the exam.", meaning: "Gần bảy mươi lăm phần trăm học sinh đậu kỳ thi.", focus: "Số lớn và số lượng", topic: "Numbers", level: "A2" },
    ],
  },
  {
    id: "new-num-a2-2",
    cat: "numbers",
    title: "Fractions, Decimals and Percentages",
    level: "A2",
    focus: "Phân số và phần trăm",
    items: [
      { id: "ln-num-a2-2-0", audio: ln_num_a2_2_0, text: "Half of the students arrived early.", meaning: "Một nửa học sinh đến sớm.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-2-1", audio: ln_num_a2_2_1, text: "A quarter of the cake is left.", meaning: "Một phần tư bánh còn lại.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-2-2", audio: ln_num_a2_2_2, text: "Three quarters of the work is finished.", meaning: "Ba phần tư công việc đã xong.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-2-3", audio: ln_num_a2_2_3, text: "The price increased by two point five percent.", meaning: "Giá tăng hai phẩy năm phần trăm.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-2-4", audio: ln_num_a2_2_4, text: "Only one third of the seats were occupied.", meaning: "Chỉ một phần ba ghế có người ngồi.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-2-5", audio: ln_num_a2_2_5, text: "Sales rose from ten percent to eighteen percent.", meaning: "Doanh số tăng từ mười phần trăm lên mười tám phần trăm.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-2-6", audio: ln_num_a2_2_6, text: "The temperature is thirty-six point five degrees.", meaning: "Nhiệt độ ba mươi sáu phẩy năm độ.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-2-7", audio: ln_num_a2_2_7, text: "About sixty percent of employees work from home twice a week.", meaning: "Khoảng sáu mươi phần trăm nhân viên làm tại nhà hai lần tuần.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-2-8", audio: ln_num_a2_2_8, text: "The recipe needs one and a half cups of flour.", meaning: "Công thức cần một cốc rưỡi bột.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
      { id: "ln-num-a2-2-9", audio: ln_num_a2_2_9, text: "Interest rates fell by zero point two five percent.", meaning: "Lãi suất giảm không phẩy hai mươi lăm phần trăm.", focus: "Phân số và phần trăm", topic: "Numbers", level: "A2" },
    ],
  },
  {
    id: "new-spell-a1-1",
    cat: "spelling-names",
    title: "Spelling First Names",
    level: "A1",
    focus: "Đánh vần tên",
    items: [
      { id: "ln-spell-a1-1-0", audio: ln_spell_a1_1_0, text: "My name is Emma, E-M-M-A.", meaning: "Tên tôi là Emma, E-M-M-A.", focus: "Đánh vần tên", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-1-1", audio: ln_spell_a1_1_1, text: "This is Liam, L-I-A-M.", meaning: "Đây là Liam, L-I-A-M.", focus: "Đánh vần tên", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-1-2", audio: ln_spell_a1_1_2, text: "Her name is Sofia, S-O-F-I-A.", meaning: "Tên cô ấy Sofia, S-O-F-I-A.", focus: "Đánh vần tên", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-1-3", audio: ln_spell_a1_1_3, text: "He is Noah, N-O-A-H.", meaning: "Anh ấy là Noah, N-O-A-H.", focus: "Đánh vần tên", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-1-4", audio: ln_spell_a1_1_4, text: "Please spell Ava: A-V-A.", meaning: "Hãy đánh vần Ava: A-V-A.", focus: "Đánh vần tên", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-1-5", audio: ln_spell_a1_1_5, text: "My friend is Ethan, E-T-H-A-N.", meaning: "Bạn tôi Ethan, E-T-H-A-N.", focus: "Đánh vần tên", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-1-6", audio: ln_spell_a1_1_6, text: "She is Mia, M-I-A.", meaning: "Cô ấy Mia, M-I-A.", focus: "Đánh vần tên", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-1-7", audio: ln_spell_a1_1_7, text: "His name is Lucas, L-U-C-A-S.", meaning: "Tên anh ấy Lucas, L-U-C-A-S.", focus: "Đánh vần tên", topic: "Spelling Names", level: "A1" },
    ],
  },
  {
    id: "new-spell-a1-2",
    cat: "spelling-names",
    title: "Spelling Family Names",
    level: "A1",
    focus: "Đánh vần họ",
    items: [
      { id: "ln-spell-a1-2-0", audio: ln_spell_a1_2_0, text: "My family name is Smith, S-M-I-T-H.", meaning: "Họ tôi Smith, S-M-I-T-H.", focus: "Đánh vần họ", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-2-1", audio: ln_spell_a1_2_1, text: "Mrs Johnson, J-O-H-N-S-O-N, is our teacher.", meaning: "Bà Johnson, J-O-H-N-S-O-N, là giáo viên.", focus: "Đánh vần họ", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-2-2", audio: ln_spell_a1_2_2, text: "He is Mr Brown, B-R-O-W-N.", meaning: "Ông ấy là ông Brown, B-R-O-W-N.", focus: "Đánh vần họ", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-2-3", audio: ln_spell_a1_2_3, text: "Her surname is Taylor, T-A-Y-L-O-R.", meaning: "Họ cô ấy Taylor, T-A-Y-L-O-R.", focus: "Đánh vần họ", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-2-4", audio: ln_spell_a1_2_4, text: "Please write Wilson: W-I-L-S-O-N.", meaning: "Hãy viết Wilson: W-I-L-S-O-N.", focus: "Đánh vần họ", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-2-5", audio: ln_spell_a1_2_5, text: "Doctor Davies, D-A-V-I-E-S, will see you now.", meaning: "Bác sĩ Davies, D-A-V-I-E-S, sẽ khám bạn ngay.", focus: "Đánh vần họ", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-2-6", audio: ln_spell_a1_2_6, text: "My name is Anna Evans, E-V-A-N-S.", meaning: "Tên tôi Anna Evans, E-V-A-N-S.", focus: "Đánh vần họ", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-2-7", audio: ln_spell_a1_2_7, text: "Mr Thomas, T-H-O-M-A-S, works in sales.", meaning: "Ông Thomas, T-H-O-M-A-S, làm bán hàng.", focus: "Đánh vần họ", topic: "Spelling Names", level: "A1" },
    ],
  },
  {
    id: "new-spell-a1-3",
    cat: "spelling-names",
    title: "Names at the Hotel Desk",
    level: "A1",
    focus: "Đánh vần khi nhận phòng",
    items: [
      { id: "ln-spell-a1-3-0", audio: ln_spell_a1_3_0, text: "Good evening. May I have your name, please?", meaning: "Chào buổi tối. Cho tôi xin tên bạn?", focus: "Đánh vần khi nhận phòng", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-3-1", audio: ln_spell_a1_3_1, text: "It is Oliver Reed, R-E-E-D.", meaning: "Là Oliver Reed, R-E-E-D.", focus: "Đánh vần khi nhận phòng", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-3-2", audio: ln_spell_a1_3_2, text: "Your room is booked under Grace Hall, H-A-L-L.", meaning: "Phòng đặt dưới tên Grace Hall, H-A-L-L.", focus: "Đánh vần khi nhận phòng", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-3-3", audio: ln_spell_a1_3_3, text: "Is that King with a K, K-I-N-G?", meaning: "King với K, K-I-N-G phải không?", focus: "Đánh vần khi nhận phòng", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-3-4", audio: ln_spell_a1_3_4, text: "Yes, and my first name is Henry.", meaning: "Đúng, tên tôi Henry.", focus: "Đánh vần khi nhận phòng", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-3-5", audio: ln_spell_a1_3_5, text: "Miss Wright, W-R-I-G-H-T, your key is ready.", meaning: "Cô Wright, W-R-I-G-H-T, chìa khóa sẵn sàng.", focus: "Đánh vần khi nhận phòng", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-3-6", audio: ln_spell_a1_3_6, text: "The booking name is Carter, C-A-R-T-E-R.", meaning: "Tên đặt phòng Carter, C-A-R-T-E-R.", focus: "Đánh vần khi nhận phòng", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-3-7", audio: ln_spell_a1_3_7, text: "Thank you, Mr Hughes, H-U-G-H-E-S.", meaning: "Cảm ơn ông Hughes, H-U-G-H-E-S.", focus: "Đánh vần khi nhận phòng", topic: "Spelling Names", level: "A1" },
    ],
  },
  {
    id: "new-spell-a1-4",
    cat: "spelling-names",
    title: "Tricky Spellings",
    level: "A1",
    focus: "Tên dễ nhầm",
    items: [
      { id: "ln-spell-a1-4-0", audio: ln_spell_a1_4_0, text: "My name is Catherine with a C, C-A-T-H-E-R-I-N-E.", meaning: "Tên tôi Catherine với C, C-A-T-H-E-R-I-N-E.", focus: "Tên dễ nhầm", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-4-1", audio: ln_spell_a1_4_1, text: "He is Stephen, S-T-E-P-H-E-N, not Steven.", meaning: "Anh ấy Stephen, S-T-E-P-H-E-N, không phải Steven.", focus: "Tên dễ nhầm", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-4-2", audio: ln_spell_a1_4_2, text: "Her name is Phoebe, P-H-O-E-B-E.", meaning: "Tên cô ấy Phoebe, P-H-O-E-B-E.", focus: "Tên dễ nhầm", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-4-3", audio: ln_spell_a1_4_3, text: "Please spell Knight: K-N-I-G-H-T.", meaning: "Hãy đánh vần Knight: K-N-I-G-H-T.", focus: "Tên dễ nhầm", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-4-4", audio: ln_spell_a1_4_4, text: "I am Sean, S-E-A-N.", meaning: "Tôi là Sean, S-E-A-N.", focus: "Tên dễ nhầm", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-4-5", audio: ln_spell_a1_4_5, text: "Her surname is Nguyen, N-G-U-Y-E-N.", meaning: "Họ cô ấy Nguyen, N-G-U-Y-E-N.", focus: "Tên dễ nhầm", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-4-6", audio: ln_spell_a1_4_6, text: "He is Jacques, J-A-C-Q-U-E-S.", meaning: "Anh ấy Jacques, J-A-C-Q-U-E-S.", focus: "Tên dễ nhầm", topic: "Spelling Names", level: "A1" },
      { id: "ln-spell-a1-4-7", audio: ln_spell_a1_4_7, text: "My name is Zoe, Z-O-E.", meaning: "Tên tôi Zoe, Z-O-E.", focus: "Tên dễ nhầm", topic: "Spelling Names", level: "A1" },
    ],
  },
  {
    id: "new-spell-a2-1",
    cat: "spelling-names",
    title: "Email Addresses and Usernames",
    level: "A2",
    focus: "Đánh vần email",
    items: [
      { id: "ln-spell-a2-1-0", audio: ln_spell_a2_1_0, text: "My email is emma dot reed at example dot com.", meaning: "Email tôi emma chấm reed at example chấm com.", focus: "Đánh vần email", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-1-1", audio: ln_spell_a2_1_1, text: "Please write j-a-m-e-s underscore lee.", meaning: "Hãy viết j-a-m-e-s gạch dưới lee.", focus: "Đánh vần email", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-1-2", audio: ln_spell_a2_1_2, text: "Her username is Sofia twenty twenty-six.", meaning: "Tên người dùng cô ấy Sofia hai mươi hai mươi sáu.", focus: "Đánh vần email", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-1-3", audio: ln_spell_a2_1_3, text: "The address starts with k-a-t-e, then dot, then brown.", meaning: "Địa chỉ bắt đầu k-a-t-e, rồi chấm, rồi brown.", focus: "Đánh vần email", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-1-4", audio: ln_spell_a2_1_4, text: "Is that double L in Miller, M-I-L-L-E-R?", meaning: "Miller hai L, M-I-L-L-E-R phải không?", focus: "Đánh vần email", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-1-5", audio: ln_spell_a2_1_5, text: "Yes, and the domain is mail dot org.", meaning: "Đúng, miền mail chấm org.", focus: "Đánh vần email", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-1-6", audio: ln_spell_a2_1_6, text: "My email has a hyphen between anna and marie.", meaning: "Email tôi có gạch nối giữa anna và marie.", focus: "Đánh vần email", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-1-7", audio: ln_spell_a2_1_7, text: "Please read it back to check the spelling.", meaning: "Hãy đọc lại kiểm tra chính tả.", focus: "Đánh vần email", topic: "Spelling Names", level: "A2" },
    ],
  },
  {
    id: "new-spell-a2-2",
    cat: "spelling-names",
    title: "Cities and Street Names",
    level: "A2",
    focus: "Đánh vần địa danh",
    items: [
      { id: "ln-spell-a2-2-0", audio: ln_spell_a2_2_0, text: "She comes from Edinburgh, E-D-I-N-B-U-R-G-H.", meaning: "Cô ấy đến từ Edinburgh, E-D-I-N-B-U-R-G-H.", focus: "Đánh vần địa danh", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-2-1", audio: ln_spell_a2_2_1, text: "We live on Gloucester Road, G-L-O-U-C-E-S-T-E-R.", meaning: "Chúng tôi sống đường Gloucester, G-L-O-U-C-E-S-T-E-R.", focus: "Đánh vần địa danh", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-2-2", audio: ln_spell_a2_2_2, text: "The train goes to Leicester, L-E-I-C-E-S-T-E-R.", meaning: "Tàu đi Leicester, L-E-I-C-E-S-T-E-R.", focus: "Đánh vần địa danh", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-2-3", audio: ln_spell_a2_2_3, text: "His office is in Worcester, W-O-R-C-E-S-T-E-R.", meaning: "Văn phòng anh ấy ở Worcester, W-O-R-C-E-S-T-E-R.", focus: "Đánh vần địa danh", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-2-4", audio: ln_spell_a2_2_4, text: "Please spell Norwich: N-O-R-W-I-C-H.", meaning: "Hãy đánh vần Norwich: N-O-R-W-I-C-H.", focus: "Đánh vần địa danh", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-2-5", audio: ln_spell_a2_2_5, text: "They moved to Cambridge, C-A-M-B-R-I-D-G-E.", meaning: "Họ chuyển đến Cambridge, C-A-M-B-R-I-D-G-E.", focus: "Đánh vần địa danh", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-2-6", audio: ln_spell_a2_2_6, text: "The hotel is on Buchanan Street, B-U-C-H-A-N-A-N.", meaning: "Khách sạn phố Buchanan, B-U-C-H-A-N-A-N.", focus: "Đánh vần địa danh", topic: "Spelling Names", level: "A2" },
      { id: "ln-spell-a2-2-7", audio: ln_spell_a2_2_7, text: "Her address is in Greenwich, G-R-E-E-N-W-I-C-H.", meaning: "Địa chỉ cô ấy ở Greenwich, G-R-E-E-N-W-I-C-H.", focus: "Đánh vần địa danh", topic: "Spelling Names", level: "A2" },
    ],
  },
  {
    id: "new-conv-a1-1",
    cat: "conversations",
    title: "At the Coffee Shop",
    level: "A1",
    focus: "Gọi đồ uống",
    items: [
      { id: "ln-conv-a1-1-0", audio: ln_conv_a1_1_0, text: "Good morning. What would you like?", meaning: "Chào buổi sáng. Bạn muốn gì?", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-1-1", audio: ln_conv_a1_1_1, text: "I would like a cup of tea, please.", meaning: "Tôi muốn một tách trà.", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Man" },
      { id: "ln-conv-a1-1-2", audio: ln_conv_a1_1_2, text: "Would you like milk or sugar?", meaning: "Bạn muốn sữa hay đường?", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-1-3", audio: ln_conv_a1_1_3, text: "Milk, please, but no sugar.", meaning: "Sữa, không đường.", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Man" },
      { id: "ln-conv-a1-1-4", audio: ln_conv_a1_1_4, text: "Anything to eat with your tea?", meaning: "Bạn ăn gì kèm trà không?", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-1-5", audio: ln_conv_a1_1_5, text: "Yes, a cheese sandwich, please.", meaning: "Có, một bánh sandwich phô mai.", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Man" },
      { id: "ln-conv-a1-1-6", audio: ln_conv_a1_1_6, text: "That is six dollars in total.", meaning: "Tổng sáu đô la.", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-1-7", audio: ln_conv_a1_1_7, text: "Here you are. Thank you.", meaning: "Đây ạ. Cảm ơn.", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Man" },
      { id: "ln-conv-a1-1-8", audio: ln_conv_a1_1_8, text: "Your order will be ready in five minutes.", meaning: "Đơn của bạn sẵn sàng trong năm phút.", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-1-9", audio: ln_conv_a1_1_9, text: "Great. I will sit near the window.", meaning: "Tuyệt. Tôi ngồi gần cửa sổ.", focus: "Gọi đồ uống", topic: "Conversations", level: "A1", speaker: "Man" },
    ],
  },
  {
    id: "new-conv-a1-2",
    cat: "conversations",
    title: "Asking for Directions",
    level: "A1",
    focus: "Hỏi đường",
    items: [
      { id: "ln-conv-a1-2-0", audio: ln_conv_a1_2_0, text: "Excuse me, where is the train station?", meaning: "Xin lỗi, ga tàu ở đâu?", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-2-1", audio: ln_conv_a1_2_1, text: "Go straight and turn left at the bank.", meaning: "Đi thẳng và rẽ trái tại ngân hàng.", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Man" },
      { id: "ln-conv-a1-2-2", audio: ln_conv_a1_2_2, text: "Is it far from here?", meaning: "Có xa đây không?", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-2-3", audio: ln_conv_a1_2_3, text: "No, it is about five minutes on foot.", meaning: "Không, khoảng năm phút đi bộ.", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Man" },
      { id: "ln-conv-a1-2-4", audio: ln_conv_a1_2_4, text: "Is there a bus stop near the station?", meaning: "Có trạm xe buýt gần ga không?", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-2-5", audio: ln_conv_a1_2_5, text: "Yes, right in front of the entrance.", meaning: "Có, ngay trước lối vào.", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Man" },
      { id: "ln-conv-a1-2-6", audio: ln_conv_a1_2_6, text: "Thank you very much for your help.", meaning: "Cảm ơn rất nhiều vì giúp đỡ.", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-2-7", audio: ln_conv_a1_2_7, text: "You are welcome. Have a good trip.", meaning: "Không có gì. Chúc chuyến đi vui.", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Man" },
      { id: "ln-conv-a1-2-8", audio: ln_conv_a1_2_8, text: "Oh, one more question. Where can I buy tickets?", meaning: "Ồ, một câu nữa. Mua vé ở đâu?", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Woman" },
      { id: "ln-conv-a1-2-9", audio: ln_conv_a1_2_9, text: "Inside the station, next to the coffee shop.", meaning: "Trong ga, cạnh quán cà phê.", focus: "Hỏi đường", topic: "Conversations", level: "A1", speaker: "Man" },
    ],
  },
  {
    id: "new-conv-c1-1",
    cat: "conversations",
    title: "Negotiating a Project Deadline",
    level: "C1",
    focus: "Đàm phán công việc",
    items: [
      { id: "ln-conv-c1-1-0", audio: ln_conv_c1_1_0, text: "I am concerned that the current deadline leaves no room for proper testing.", meaning: "Tôi lo hạn chót hiện tại không có chỗ kiểm thử đúng.", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-1-1", audio: ln_conv_c1_1_1, text: "The client has already announced the launch date publicly.", meaning: "Khách hàng đã công bố ngày ra mắt công khai.", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Man" },
      { id: "ln-conv-c1-1-2", audio: ln_conv_c1_1_2, text: "Then we need to reduce the scope rather than compromise quality.", meaning: "Vậy cần giảm phạm vi thay vì thỏa hiệp chất lượng.", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-1-3", audio: ln_conv_c1_1_3, text: "Which features could we postpone to the second release?", meaning: "Tính năng nào hoãn sang bản phát hành thứ hai?", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Man" },
      { id: "ln-conv-c1-1-4", audio: ln_conv_c1_1_4, text: "The reporting dashboard is valuable but not essential for launch.", meaning: "Bảng điều khiển báo cáo giá trị nhưng không thiết yếu ra mắt.", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-1-5", audio: ln_conv_c1_1_5, text: "If we defer it, the team gains at least ten days.", meaning: "Nếu hoãn, đội có thêm ít nhất mười ngày.", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Man" },
      { id: "ln-conv-c1-1-6", audio: ln_conv_c1_1_6, text: "I will need a written summary to persuade the steering committee.", meaning: "Tôi cần tóm tắt văn bản thuyết phục ủy ban chỉ đạo.", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-1-7", audio: ln_conv_c1_1_7, text: "I can prepare a risk assessment by tomorrow morning.", meaning: "Tôi chuẩn bị đánh giá rủi ro trước sáng mai.", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Man" },
      { id: "ln-conv-c1-1-8", audio: ln_conv_c1_1_8, text: "Make sure it quantifies the cost of a failed launch.", meaning: "Đảm bảo nó định lượng chi phí ra mắt thất bại.", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-1-9", audio: ln_conv_c1_1_9, text: "Agreed. Transparency now is cheaper than apologies later.", meaning: "Đồng ý. Minh bạch giờ rẻ hơn xin lỗi sau.", focus: "Đàm phán công việc", topic: "Conversations", level: "C1", speaker: "Man" },
    ],
  },
  {
    id: "new-conv-c1-2",
    cat: "conversations",
    title: "Discussing a Museum Exhibition",
    level: "C1",
    focus: "Nghệ thuật và phê bình",
    items: [
      { id: "ln-conv-c1-2-0", audio: ln_conv_c1_2_0, text: "What did you make of the exhibition's final room?", meaning: "Bạn nghĩ gì phòng cuối triển lãm?", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-2-1", audio: ln_conv_c1_2_1, text: "It was deliberately unsettling, which suited the artist's theme.", meaning: "Nó cố ý gây bất an, phù hợp chủ đề nghệ sĩ.", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Man" },
      { id: "ln-conv-c1-2-2", audio: ln_conv_c1_2_2, text: "I found the lighting almost theatrical in its intensity.", meaning: "Tôi thấy ánh sáng gần như sân khấu về cường độ.", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-2-3", audio: ln_conv_c1_2_3, text: "That contrast emphasised how fragile the paper sculptures were.", meaning: "Tương phản nhấn mạnh điêu khắc giấy mong manh thế nào.", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Man" },
      { id: "ln-conv-c1-2-4", audio: ln_conv_c1_2_4, text: "The catalogue essay, however, overexplained what the works suggested.", meaning: "Nhưng bài luận catalogue giải thích quá mức điều tác phẩm gợi ý.", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-2-5", audio: ln_conv_c1_2_5, text: "Curators often fear silence more than ambiguity.", meaning: "Người phụ trách thường sợ im lặng hơn mơ hồ.", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Man" },
      { id: "ln-conv-c1-2-6", audio: ln_conv_c1_2_6, text: "Perhaps visitors need some guidance with unfamiliar materials.", meaning: "Có lẽ khách cần hướng dẫn với vật liệu lạ.", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-2-7", audio: ln_conv_c1_2_7, text: "Guidance, yes, but not a single authorised interpretation.", meaning: "Hướng dẫn, đúng, nhưng không phải một diễn giải được phép duy nhất.", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Man" },
      { id: "ln-conv-c1-2-8", audio: ln_conv_c1_2_8, text: "We should recommend it to the design students.", meaning: "Chúng ta nên giới thiệu cho sinh viên thiết kế.", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Woman" },
      { id: "ln-conv-c1-2-9", audio: ln_conv_c1_2_9, text: "Absolutely, especially the section on recycled textiles.", meaning: "Chắc chắn, nhất là phần dệt tái chế.", focus: "Nghệ thuật và phê bình", topic: "Conversations", level: "C1", speaker: "Man" },
    ],
  },
  {
    id: "new-conv-c2-1",
    cat: "conversations",
    title: "Debating Remote Work Policy",
    level: "C2",
    focus: "Tranh luận chính sách",
    items: [
      { id: "ln-conv-c2-1-0", audio: ln_conv_c2_1_0, text: "Mandating office attendance mistakes visibility for productivity.", meaning: "Bắt buộc đến văn phòng nhầm lẫn hiện diện với năng suất.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-1-1", audio: ln_conv_c2_1_1, text: "Yet spontaneous collaboration is difficult to schedule over video calls.", meaning: "Nhưng hợp tác tự phát khó lên lịch qua cuộc gọi video.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Man" },
      { id: "ln-conv-c2-1-2", audio: ln_conv_c2_1_2, text: "Spontaneity can be cultivated without surrendering flexibility entirely.", meaning: "Tự phát có thể nuôi dưỡng mà không từ bỏ linh hoạt hoàn toàn.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-1-3", audio: ln_conv_c2_1_3, text: "Junior employees, though, learn by overhearing experienced colleagues.", meaning: "Nhưng nhân viên trẻ học bằng nghe lỏm đồng nghiệp giàu kinh nghiệm.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Man" },
      { id: "ln-conv-c2-1-4", audio: ln_conv_c2_1_4, text: "That argument assumes offices are designed for mentorship rather than surveillance.", meaning: "Lập luận đó giả định văn phòng thiết kế cho cố vấn thay vì giám sát.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-1-5", audio: ln_conv_c2_1_5, text: "Hybrid arrangements seem to capture benefits from both models.", meaning: "Sắp xếp lai dường như nắm lợi ích cả hai mô hình.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Man" },
      { id: "ln-conv-c2-1-6", audio: ln_conv_c2_1_6, text: "Provided the days in office serve a genuine collective purpose.", meaning: "Miễn ngày văn phòng phục vụ mục đích tập thể thật.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-1-7", audio: ln_conv_c2_1_7, text: "Otherwise commuting becomes a ritual of compliance.", meaning: "Nếu không đi làm thành nghi thức tuân thủ.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Man" },
      { id: "ln-conv-c2-1-8", audio: ln_conv_c2_1_8, text: "We should measure outcomes over a year before revising policy.", meaning: "Chúng ta đo kết quả một năm trước sửa chính sách.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-1-9", audio: ln_conv_c2_1_9, text: "And publish the criteria in advance, so the experiment is credible.", meaning: "Và công bố tiêu chí trước, để thử nghiệm đáng tin.", focus: "Tranh luận chính sách", topic: "Conversations", level: "C2", speaker: "Man" },
    ],
  },
  {
    id: "new-conv-c2-2",
    cat: "conversations",
    title: "Planning a Documentary",
    level: "C2",
    focus: "Sản xuất phim tài liệu",
    items: [
      { id: "ln-conv-c2-2-0", audio: ln_conv_c2_2_0, text: "Our subject is compelling, but the narrative still lacks a turning point.", meaning: "Chủ đề hấp dẫn, nhưng câu chuyện vẫn thiếu bước ngoặt.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-2-1", audio: ln_conv_c2_2_1, text: "The archive footage from the harbour strike could provide it.", meaning: "Cảnh lưu trữ đình công bến cảng có thể cung cấp.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Man" },
      { id: "ln-conv-c2-2-2", audio: ln_conv_c2_2_2, text: "Rights clearance may prove prohibitively expensive.", meaning: "Giải phóng quyền có thể đắt đến mức không kham nổi.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-2-3", audio: ln_conv_c2_2_3, text: "We could license thirty seconds and build the sequence around testimony.", meaning: "Chúng ta cấp phép ba mươi giây và xây chuỗi quanh lời chứng.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Man" },
      { id: "ln-conv-c2-2-4", audio: ln_conv_c2_2_4, text: "Interviewees must not feel their memories are merely illustrative.", meaning: "Người phỏng vấn không được cảm thấy ký ức chỉ minh họa.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-2-5", audio: ln_conv_c2_2_5, text: "Agreed; their voices should structure the film, not decorate it.", meaning: "Đồng ý; giọng họ cấu trúc phim, không trang trí.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Man" },
      { id: "ln-conv-c2-2-6", audio: ln_conv_c2_2_6, text: "The composer proposes using harbour sounds instead of a conventional score.", meaning: "Nhạc sĩ đề xuất dùng âm thanh bến cảng thay nhạc nền thông thường.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-2-7", audio: ln_conv_c2_2_7, text: "That restraint could heighten the emotional impact.", meaning: "Sự kiềm chế đó tăng tác động cảm xúc.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Man" },
      { id: "ln-conv-c2-2-8", audio: ln_conv_c2_2_8, text: "Let us test a rough cut with a small audience next month.", meaning: "Thử bản cắt thô với khán giả nhỏ tháng tới.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Woman" },
      { id: "ln-conv-c2-2-9", audio: ln_conv_c2_2_9, text: "And resist explaining what the images already make unmistakable.", meaning: "Và chống giải thích điều hình ảnh đã làm rõ.", focus: "Sản xuất phim tài liệu", topic: "Conversations", level: "C2", speaker: "Man" },
    ],
  },
  {
    id: "new-rand-a1-1",
    cat: "random-sentences",
    title: "Everyday Sentences 1",
    level: "A1",
    focus: "Câu sinh hoạt cơ bản",
    items: [
      { id: "ln-rand-a1-1-0", audio: ln_rand_a1_1_0, text: "I get up at six every morning.", meaning: "Tôi dậy lúc sáu giờ mỗi sáng.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-1", audio: ln_rand_a1_1_1, text: "She drinks coffee without sugar.", meaning: "Cô ấy uống cà phê không đường.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-2", audio: ln_rand_a1_1_2, text: "The children are playing in the garden.", meaning: "Trẻ em đang chơi trong vườn.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-3", audio: ln_rand_a1_1_3, text: "We need some bread and milk.", meaning: "Chúng ta cần ít bánh mì và sữa.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-4", audio: ln_rand_a1_1_4, text: "He works in a bank near his house.", meaning: "Anh ấy làm ngân hàng gần nhà.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-5", audio: ln_rand_a1_1_5, text: "My sister speaks English very well.", meaning: "Chị tôi nói tiếng Anh rất tốt.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-6", audio: ln_rand_a1_1_6, text: "They watched a film last night.", meaning: "Họ xem phim tối qua.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-7", audio: ln_rand_a1_1_7, text: "Please close the window. It is cold.", meaning: "Hãy đóng cửa sổ. Trời lạnh.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-8", audio: ln_rand_a1_1_8, text: "The cat is sleeping under the table.", meaning: "Mèo đang ngủ dưới bàn.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-9", audio: ln_rand_a1_1_9, text: "I will call you after dinner.", meaning: "Tôi sẽ gọi bạn sau bữa tối.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-10", audio: ln_rand_a1_1_10, text: "This book is interesting and easy to read.", meaning: "Cuốn sách này thú vị và dễ đọc.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-1-11", audio: ln_rand_a1_1_11, text: "We are going to the beach tomorrow.", meaning: "Chúng ta đi biển ngày mai.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
    ],
  },
  {
    id: "new-rand-a1-2",
    cat: "random-sentences",
    title: "Everyday Sentences 2",
    level: "A1",
    focus: "Câu sinh hoạt cơ bản",
    items: [
      { id: "ln-rand-a1-2-0", audio: ln_rand_a1_2_0, text: "She bought a new dress yesterday.", meaning: "Cô ấy mua váy mới hôm qua.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-1", audio: ln_rand_a1_2_1, text: "The bus is late this morning.", meaning: "Xe buýt trễ sáng nay.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-2", audio: ln_rand_a1_2_2, text: "I like listening to music while I cook.", meaning: "Tôi thích nghe nhạc khi nấu ăn.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-3", audio: ln_rand_a1_2_3, text: "He does not eat meat.", meaning: "Anh ấy không ăn thịt.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-4", audio: ln_rand_a1_2_4, text: "Our teacher is kind and patient.", meaning: "Giáo viên chúng tôi tốt bụng và kiên nhẫn.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-5", audio: ln_rand_a1_2_5, text: "They live in a small apartment downtown.", meaning: "Họ sống căn hộ nhỏ trung tâm.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-6", audio: ln_rand_a1_2_6, text: "Can you help me with this bag?", meaning: "Bạn giúp tôi túi này được không?", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-7", audio: ln_rand_a1_2_7, text: "It rained all day on Sunday.", meaning: "Mưa cả ngày chủ nhật.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-8", audio: ln_rand_a1_2_8, text: "She writes emails in the afternoon.", meaning: "Cô ấy viết email buổi chiều.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-9", audio: ln_rand_a1_2_9, text: "The dog runs faster than the cat.", meaning: "Chó chạy nhanh hơn mèo.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-10", audio: ln_rand_a1_2_10, text: "We had soup and salad for lunch.", meaning: "Chúng tôi ăn súp và salad trưa.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
      { id: "ln-rand-a1-2-11", audio: ln_rand_a1_2_11, text: "He is learning to drive a car.", meaning: "Anh ấy đang học lái xe.", focus: "Câu sinh hoạt cơ bản", topic: "Random Sentences", level: "A1" },
    ],
  },
  {
    id: "new-rand-c1-1",
    cat: "random-sentences",
    title: "Advanced Sentences 1",
    level: "C1",
    focus: "Câu phức nâng cao",
    items: [
      { id: "ln-rand-c1-1-0", audio: ln_rand_c1_1_0, text: "The committee postponed its decision pending further evidence.", meaning: "Ủy ban hoãn quyết định chờ bằng chứng thêm.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-1", audio: ln_rand_c1_1_1, text: "Although the proposal was ambitious, it lacked a credible funding model.", meaning: "Dù đề xuất tham vọng, nó thiếu mô hình tài trợ đáng tin.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-2", audio: ln_rand_c1_1_2, text: "Her argument rests on an assumption that deserves scrutiny.", meaning: "Lập luận cô ấy dựa giả định đáng xem xét kỹ.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-3", audio: ln_rand_c1_1_3, text: "The report highlights disparities that aggregate statistics tend to conceal.", meaning: "Báo cáo nêu chênh lệch thống kê tổng hợp có xu hướng che giấu.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-4", audio: ln_rand_c1_1_4, text: "Had the warning been heeded, the accident might have been avoided.", meaning: "Nếu cảnh báo được chú ý, tai nạn có thể tránh.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-5", audio: ln_rand_c1_1_5, text: "The novel explores memory through a deliberately fragmented narrative.", meaning: "Tiểu thuyết khám phá ký ức qua câu chuyện cố ý phân mảnh.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-6", audio: ln_rand_c1_1_6, text: "Investors reacted cautiously to the unexpectedly weak sales figures.", meaning: "Nhà đầu tư phản ứng thận trọng số bán hàng yếu bất ngờ.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-7", audio: ln_rand_c1_1_7, text: "The policy's success depends on consistent enforcement at local level.", meaning: "Thành công chính sách phụ thuộc thực thi nhất quán địa phương.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-8", audio: ln_rand_c1_1_8, text: "She speaks with an authority derived from decades of fieldwork.", meaning: "Cô ấy nói với thẩm quyền từ nhiều thập kỷ thực địa.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-9", audio: ln_rand_c1_1_9, text: "The exhibition juxtaposes medieval manuscripts with contemporary photography.", meaning: "Triển lãm đặt cạnh bản thảo trung cổ với nhiếp ảnh đương đại.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-10", audio: ln_rand_c1_1_10, text: "Negotiations stalled over the wording of a single clause.", meaning: "Đàm phán đình trệ vì cách diễn đạt một điều khoản.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-1-11", audio: ln_rand_c1_1_11, text: "The findings challenge a theory long considered settled.", meaning: "Phát hiện thách thức lý thuyết lâu coi là đã giải quyết.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
    ],
  },
  {
    id: "new-rand-c1-2",
    cat: "random-sentences",
    title: "Advanced Sentences 2",
    level: "C1",
    focus: "Câu phức nâng cao",
    items: [
      { id: "ln-rand-c1-2-0", audio: ln_rand_c1_2_0, text: "The architect designed the building to maximise natural light.", meaning: "Kiến trúc sư thiết kế tòa nhà tối đa ánh sáng tự nhiên.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-1", audio: ln_rand_c1_2_1, text: "Rising rents have displaced many long-established local businesses.", meaning: "Tiền thuê tăng đẩy nhiều doanh nghiệp địa phương lâu năm.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-2", audio: ln_rand_c1_2_2, text: "His resignation came as a surprise to colleagues and investors alike.", meaning: "Việc từ chức bất ngờ với đồng nghiệp và nhà đầu tư.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-3", audio: ln_rand_c1_2_3, text: "The documentary gives voice to communities rarely heard in mainstream media.", meaning: "Phim tài liệu cho tiếng nói cộng đồng hiếm nghe truyền thông chính thống.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-4", audio: ln_rand_c1_2_4, text: "Effective leadership requires balancing conviction with a willingness to listen.", meaning: "Lãnh đạo hiệu quả cần cân bằng niềm tin với sẵn sàng lắng nghe.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-5", audio: ln_rand_c1_2_5, text: "The vaccine proved highly effective in large-scale clinical trials.", meaning: "Vắc xin chứng minh hiệu quả cao thử nghiệm lâm sàng quy mô lớn.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-6", audio: ln_rand_c1_2_6, text: "She attributed her success to meticulous preparation rather than luck.", meaning: "Cô ấy cho thành công nhờ chuẩn bị tỉ mỉ thay vì may mắn.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-7", audio: ln_rand_c1_2_7, text: "The contract includes provisions for renegotiation after two years.", meaning: "Hợp đồng gồm điều khoản đàm phán lại sau hai năm.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-8", audio: ln_rand_c1_2_8, text: "Urban green spaces mitigate the effects of extreme heat.", meaning: "Không gian xanh đô thị giảm tác động nhiệt cực đoan.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-9", audio: ln_rand_c1_2_9, text: "The author's prose is distinguished by precision and restraint.", meaning: "Văn xuôi tác giả nổi bật chính xác và kiềm chế.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-10", audio: ln_rand_c1_2_10, text: "Consumers increasingly expect transparency about supply chains.", meaning: "Người tiêu dùng ngày càng kỳ vọng minh bạch chuỗi cung ứng.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
      { id: "ln-rand-c1-2-11", audio: ln_rand_c1_2_11, text: "The museum's collection spans five centuries of maritime history.", meaning: "Bộ sưu tập bảo tàng trải năm thế kỷ lịch sử hàng hải.", focus: "Câu phức nâng cao", topic: "Random Sentences", level: "C1" },
    ],
  },
  {
    id: "new-rand-c2-1",
    cat: "random-sentences",
    title: "Mastery Sentences 1",
    level: "C2",
    focus: "Câu học thuật C2",
    items: [
      { id: "ln-rand-c2-1-0", audio: ln_rand_c2_1_0, text: "The argument, though elegantly constructed, ultimately begs the question it purports to answer.", meaning: "Lập luận, dù xây dựng thanh lịch, cuối cùng vòng vo câu hỏi nó tuyên bố trả lời.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-1", audio: ln_rand_c2_1_1, text: "Her memoir resists the consolations of a neatly redemptive arc.", meaning: "Hồi ký cô ấy chống an ủi vòng cung cứu chuộc gọn gàng.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-2", audio: ln_rand_c2_1_2, text: "Scarcity, paradoxically, can engender both innovation and hoarding.", meaning: "Khan hiếm, nghịch lý, có thể sinh đổi mới và tích trữ.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-3", audio: ln_rand_c2_1_3, text: "The treaty was less a settlement than a postponement of hostilities.", meaning: "Hiệp ước ít là giải quyết hơn hoãn thù địch.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-4", audio: ln_rand_c2_1_4, text: "He possessed the rare ability to make complexity intelligible without trivialising it.", meaning: "Anh ấy có khả năng hiếm làm phức tạp dễ hiểu không tầm thường hóa.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-5", audio: ln_rand_c2_1_5, text: "Institutional inertia often masquerades as prudence.", meaning: "Quán tính thể chế thường ngụy trang thận trọng.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-6", audio: ln_rand_c2_1_6, text: "The poem's final image retroactively transforms everything that precedes it.", meaning: "Hình ảnh cuối bài thơ biến đổi hồi tố mọi thứ trước nó.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-7", audio: ln_rand_c2_1_7, text: "Market confidence, once squandered, is painstakingly rebuilt.", meaning: "Niềm tin thị trường, một khi phung phí, được xây lại công phu.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-8", audio: ln_rand_c2_1_8, text: "She greeted the proposal with a scepticism bordering on contempt.", meaning: "Cô ấy đón đề xuất hoài nghi gần khinh miệt.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-9", audio: ln_rand_c2_1_9, text: "The city's prosperity rested on foundations that were already crumbling.", meaning: "Thịnh vượng thành phố dựa nền móng đã sụp đổ.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-10", audio: ln_rand_c2_1_10, text: "To describe the policy as merely flawed is to understate its perversity.", meaning: "Mô tả chính sách chỉ khiếm khuyết là nói giảm sự đồi bại.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-1-11", audio: ln_rand_c2_1_11, text: "His silence conveyed more than any denunciation could have.", meaning: "Im lặng anh ấy truyền đạt hơn mọi tố cáo.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
    ],
  },
  {
    id: "new-rand-c2-2",
    cat: "random-sentences",
    title: "Mastery Sentences 2",
    level: "C2",
    focus: "Câu học thuật C2",
    items: [
      { id: "ln-rand-c2-2-0", audio: ln_rand_c2_2_0, text: "The historian's revisionism provoked outrage precisely because it was so well documented.", meaning: "Chủ nghĩa xét lại nhà sử học gây phẫn nộ chính vì tài liệu tốt.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-1", audio: ln_rand_c2_2_1, text: "Austerity, its critics argue, punishes the vulnerable for the excesses of the privileged.", meaning: "Thắt lưng buộc bụng, nhà phê bình lập luận, trừng phạt người dễ tổn thương vì thừa thãi đặc quyền.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-2", audio: ln_rand_c2_2_2, text: "The symphony's dissonances resolve only in its closing bars.", meaning: "Nghịch âm giao hưởng chỉ giải quyết nhịp cuối.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-3", audio: ln_rand_c2_2_3, text: "She cultivated an indifference to fashion that was itself a kind of statement.", meaning: "Cô ấy nuôi dưỡng thờ ơ thời trang tự nó là tuyên bố.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-4", audio: ln_rand_c2_2_4, text: "The data, albeit incomplete, point unmistakably in one direction.", meaning: "Dữ liệu, dù không đầy đủ, chỉ rõ một hướng.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-5", audio: ln_rand_c2_2_5, text: "His apology was so hedged with qualifications as to be meaningless.", meaning: "Lời xin lỗi rào đón điều kiện đến vô nghĩa.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-6", audio: ln_rand_c2_2_6, text: "The novel anatomises ambition with surgical detachment.", meaning: "Tiểu thuyết mổ xẻ tham vọng tách biệt phẫu thuật.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-7", audio: ln_rand_c2_2_7, text: "Bureaucracy expands to fill the resources available to it.", meaning: "Quan liêu mở rộng lấp nguồn lực sẵn có.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-8", audio: ln_rand_c2_2_8, text: "Her intervention, though belated, proved decisive.", meaning: "Can thiệp cô ấy, dù muộn, chứng minh quyết định.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-9", audio: ln_rand_c2_2_9, text: "The landscape bore the scars of industrial extraction.", meaning: "Phong cảnh mang vết sẹo khai thác công nghiệp.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-10", audio: ln_rand_c2_2_10, text: "To mistake correlation for causation is the statistician's cardinal sin.", meaning: "Nhầm tương quan nhân quả là tội chính nhà thống kê.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
      { id: "ln-rand-c2-2-11", audio: ln_rand_c2_2_11, text: "The committee's report was a masterclass in equivocation.", meaning: "Báo cáo ủy ban là bài học bậc thầy nước đôi.", focus: "Câu học thuật C2", topic: "Random Sentences", level: "C2" },
    ],
  },
  {
    id: "new-toeic-a1-1",
    cat: "toeic",
    title: "Office Basics",
    level: "A1",
    focus: "TOEIC văn phòng cơ bản",
    items: [
      { id: "ln-toeic-a1-1-0", audio: ln_toeic_a1_1_0, text: "The meeting is at ten o'clock.", meaning: "Cuộc họp lúc mười giờ.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
      { id: "ln-toeic-a1-1-1", audio: ln_toeic_a1_1_1, text: "Please send me the report today.", meaning: "Hãy gửi tôi báo cáo hôm nay.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
      { id: "ln-toeic-a1-1-2", audio: ln_toeic_a1_1_2, text: "My office is on the second floor.", meaning: "Văn phòng tôi tầng hai.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
      { id: "ln-toeic-a1-1-3", audio: ln_toeic_a1_1_3, text: "She answers emails in the morning.", meaning: "Cô ấy trả lời email buổi sáng.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
      { id: "ln-toeic-a1-1-4", audio: ln_toeic_a1_1_4, text: "We need more paper for the printer.", meaning: "Chúng ta cần thêm giấy máy in.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
      { id: "ln-toeic-a1-1-5", audio: ln_toeic_a1_1_5, text: "He has a new computer on his desk.", meaning: "Anh ấy có máy tính mới trên bàn.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
      { id: "ln-toeic-a1-1-6", audio: ln_toeic_a1_1_6, text: "The manager is talking to a customer.", meaning: "Quản lý đang nói khách hàng.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
      { id: "ln-toeic-a1-1-7", audio: ln_toeic_a1_1_7, text: "Please write your name on the form.", meaning: "Hãy viết tên bạn vào mẫu.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
      { id: "ln-toeic-a1-1-8", audio: ln_toeic_a1_1_8, text: "Lunch break starts at twelve thirty.", meaning: "Giờ nghỉ trưa bắt đầu mười hai ba mươi.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
      { id: "ln-toeic-a1-1-9", audio: ln_toeic_a1_1_9, text: "The office closes at six in the evening.", meaning: "Văn phòng đóng sáu giờ tối.", focus: "TOEIC văn phòng cơ bản", topic: "TOEIC Listening", level: "A1" },
    ],
  },
  {
    id: "new-toeic-c1-1",
    cat: "toeic",
    title: "Strategic Business Meeting",
    level: "C1",
    focus: "TOEIC họp chiến lược",
    items: [
      { id: "ln-toeic-c1-1-0", audio: ln_toeic_c1_1_0, text: "Quarterly revenue exceeded projections despite supply chain disruptions.", meaning: "Doanh thu quý vượt dự báo dù gián đoạn chuỗi cung ứng.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
      { id: "ln-toeic-c1-1-1", audio: ln_toeic_c1_1_1, text: "We should allocate additional resources to customer retention.", meaning: "Chúng ta phân bổ thêm nguồn lực giữ chân khách hàng.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
      { id: "ln-toeic-c1-1-2", audio: ln_toeic_c1_1_2, text: "The merger requires approval from regulatory authorities.", meaning: "Sáp nhập cần phê duyệt cơ quan quản lý.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
      { id: "ln-toeic-c1-1-3", audio: ln_toeic_c1_1_3, text: "Stakeholders expect a detailed implementation timeline.", meaning: "Bên liên quan kỳ vọng lịch trình triển khai chi tiết.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
      { id: "ln-toeic-c1-1-4", audio: ln_toeic_c1_1_4, text: "Our competitors have reduced prices to capture market share.", meaning: "Đối thủ giảm giá chiếm thị phần.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
      { id: "ln-toeic-c1-1-5", audio: ln_toeic_c1_1_5, text: "The proposal outlines cost-saving measures across departments.", meaning: "Đề xuất nêu biện pháp tiết kiệm chi phí các phòng ban.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
      { id: "ln-toeic-c1-1-6", audio: ln_toeic_c1_1_6, text: "Employee turnover remains a significant operational concern.", meaning: "Luân chuyển nhân viên vẫn lo ngại vận hành đáng kể.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
      { id: "ln-toeic-c1-1-7", audio: ln_toeic_c1_1_7, text: "We will pilot the programme before company-wide adoption.", meaning: "Chúng ta thí điểm chương trình trước áp dụng toàn công ty.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
      { id: "ln-toeic-c1-1-8", audio: ln_toeic_c1_1_8, text: "Transparent communication is essential during organisational change.", meaning: "Giao tiếp minh bạch thiết yếu thay đổi tổ chức.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
      { id: "ln-toeic-c1-1-9", audio: ln_toeic_c1_1_9, text: "Please circulate the minutes to all attendees.", meaning: "Hãy gửi biên bản mọi người tham dự.", focus: "TOEIC họp chiến lược", topic: "TOEIC Listening", level: "C1" },
    ],
  },
  {
    id: "new-toeic-c2-1",
    cat: "toeic",
    title: "Executive Briefing",
    level: "C2",
    focus: "TOEIC điều hành nâng cao",
    items: [
      { id: "ln-toeic-c2-1-0", audio: ln_toeic_c2_1_0, text: "The board convened to assess exposure to volatile commodity markets.", meaning: "Hội đồng họp đánh giá phơi nhiễm thị trường hàng hóa biến động.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
      { id: "ln-toeic-c2-1-1", audio: ln_toeic_c2_1_1, text: "Hedging strategies have mitigated, though not eliminated, currency risk.", meaning: "Chiến lược phòng hộ giảm, dù không loại bỏ, rủi ro tiền tệ.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
      { id: "ln-toeic-c2-1-2", audio: ln_toeic_c2_1_2, text: "Shareholder value must be balanced against long-term sustainability.", meaning: "Giá trị cổ đông cân bằng bền vững dài hạn.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
      { id: "ln-toeic-c2-1-3", audio: ln_toeic_c2_1_3, text: "The audit revealed discrepancies in inventory valuation.", meaning: "Kiểm toán lộ chênh lệch định giá hàng tồn kho.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
      { id: "ln-toeic-c2-1-4", audio: ln_toeic_c2_1_4, text: "Executive compensation will be tied to measurable performance indicators.", meaning: "Lương điều hành gắn chỉ số hiệu suất đo được.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
      { id: "ln-toeic-c2-1-5", audio: ln_toeic_c2_1_5, text: "Our expansion into emerging markets demands localised expertise.", meaning: "Mở rộng thị trường mới nổi đòi chuyên môn địa phương hóa.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
      { id: "ln-toeic-c2-1-6", audio: ln_toeic_c2_1_6, text: "Regulatory scrutiny of data practices continues to intensify.", meaning: "Giám sát quy định thực hành dữ liệu tiếp tục tăng.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
      { id: "ln-toeic-c2-1-7", audio: ln_toeic_c2_1_7, text: "The chief executive emphasised resilience over short-term profitability.", meaning: "Giám đốc điều hành nhấn mạnh khả năng phục hồi hơn lợi nhuận ngắn hạn.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
      { id: "ln-toeic-c2-1-8", audio: ln_toeic_c2_1_8, text: "Succession planning remains a priority for the nominating committee.", meaning: "Kế hoạch kế nhiệm vẫn ưu tiên ủy ban đề cử.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
      { id: "ln-toeic-c2-1-9", audio: ln_toeic_c2_1_9, text: "The briefing concluded with a cautious outlook for the fiscal year.", meaning: "Buổi báo cáo kết thúc triển vọng thận trọng năm tài chính.", focus: "TOEIC điều hành nâng cao", topic: "TOEIC Listening", level: "C2" },
    ],
  },
  {
    id: "new-story-a1-1",
    cat: "short-stories",
    title: "The Lost Umbrella",
    level: "A1",
    focus: "Quá khứ đơn và từ chỉ thời tiết",
    items: [
      { id: "ln-story-a1-1-0", audio: ln_story_a1_1_0, text: "Mia has a red umbrella.", meaning: "Mia có một chiếc ô màu đỏ.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-1-1", audio: ln_story_a1_1_1, text: "One rainy morning, she takes it to school.", meaning: "Một buổi sáng mưa, cô bé mang ô đến trường.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-1-2", audio: ln_story_a1_1_2, text: "After class, the umbrella is not under her desk.", meaning: "Sau giờ học, chiếc ô không còn dưới bàn của cô bé.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-1-3", audio: ln_story_a1_1_3, text: "Mia looks in the library and the garden.", meaning: "Mia tìm trong thư viện và khu vườn.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-1-4", audio: ln_story_a1_1_4, text: "Her friend Ben finds it near the school gate.", meaning: "Bạn Ben của cô bé tìm thấy ô gần cổng trường.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-1-5", audio: ln_story_a1_1_5, text: "A small cat is sleeping under the umbrella.", meaning: "Một chú mèo nhỏ đang ngủ dưới chiếc ô.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-1-6", audio: ln_story_a1_1_6, text: "Mia laughs and picks up the umbrella gently.", meaning: "Mia cười và nhẹ nhàng nhặt chiếc ô lên.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-1-7", audio: ln_story_a1_1_7, text: "The cat follows her to the classroom door.", meaning: "Chú mèo đi theo cô bé đến cửa lớp.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-1-8", audio: ln_story_a1_1_8, text: "Her teacher gives the cat some warm milk.", meaning: "Cô giáo cho chú mèo một ít sữa ấm.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-1-9", audio: ln_story_a1_1_9, text: "Now Mia always checks her umbrella before she leaves.", meaning: "Giờ Mia luôn kiểm tra ô trước khi ra về.", focus: "Quá khứ đơn và từ chỉ thời tiết", topic: "Short Stories", level: "A1" },
    ],
  },
  {
    id: "new-story-a1-2",
    cat: "short-stories",
    title: "Tom and the Big Box",
    level: "A1",
    focus: "Giới từ vị trí in, on, under",
    items: [
      { id: "ln-story-a1-2-0", audio: ln_story_a1_2_0, text: "Tom finds a big box in the garage.", meaning: "Tom tìm thấy một chiếc hộp lớn trong gara.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-2-1", audio: ln_story_a1_2_1, text: "The box is brown and very heavy.", meaning: "Chiếc hộp màu nâu và rất nặng.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-2-2", audio: ln_story_a1_2_2, text: "He opens it slowly with his sister.", meaning: "Cậu mở hộp từ từ cùng chị gái.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-2-3", audio: ln_story_a1_2_3, text: "Inside, there are old toys and picture books.", meaning: "Bên trong có đồ chơi cũ và sách tranh.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-2-4", audio: ln_story_a1_2_4, text: "A toy train is under a blue blanket.", meaning: "Một chiếc tàu đồ chơi nằm dưới tấm chăn xanh.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-2-5", audio: ln_story_a1_2_5, text: "Tom puts the train on the kitchen table.", meaning: "Tom đặt chiếc tàu lên bàn bếp.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-2-6", audio: ln_story_a1_2_6, text: "His sister reads a story about a brave dog.", meaning: "Chị gái đọc một câu chuyện về chú chó dũng cảm.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-2-7", audio: ln_story_a1_2_7, text: "Their mother smiles at the happy children.", meaning: "Mẹ của họ mỉm cười nhìn hai đứa trẻ vui vẻ.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-2-8", audio: ln_story_a1_2_8, text: "They clean the toys and share them with friends.", meaning: "Họ lau sạch đồ chơi và chia sẻ với bạn bè.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
      { id: "ln-story-a1-2-9", audio: ln_story_a1_2_9, text: "The big box becomes a small house for play.", meaning: "Chiếc hộp lớn trở thành ngôi nhà nhỏ để chơi.", focus: "Giới từ vị trí in, on, under", topic: "Short Stories", level: "A1" },
    ],
  },
  {
    id: "new-story-a2-1",
    cat: "short-stories",
    title: "The Night Train",
    level: "A2",
    focus: "Quá khứ tiếp diễn và trình tự sự kiện",
    items: [
      { id: "ln-story-a2-1-0", audio: ln_story_a2_1_0, text: "Lucas was travelling home on the night train.", meaning: "Lucas đang đi tàu đêm về nhà.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-1-1", audio: ln_story_a2_1_1, text: "Outside the window, small villages were passing quickly.", meaning: "Ngoài cửa sổ, những ngôi làng nhỏ lướt qua nhanh.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-1-2", audio: ln_story_a2_1_2, text: "An old woman sat down beside him with a basket.", meaning: "Một bà lão ngồi xuống cạnh anh với một chiếc giỏ.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-1-3", audio: ln_story_a2_1_3, text: "She offered him an orange and told him about her garden.", meaning: "Bà mời anh một quả cam và kể về khu vườn của bà.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-1-4", audio: ln_story_a2_1_4, text: "Lucas listened while the train crossed a long bridge.", meaning: "Lucas lắng nghe khi tàu đi qua một cây cầu dài.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-1-5", audio: ln_story_a2_1_5, text: "Suddenly, the lights went out for a few seconds.", meaning: "Đột nhiên, đèn tắt trong vài giây.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-1-6", audio: ln_story_a2_1_6, text: "Everyone laughed when the lights came back on.", meaning: "Mọi người cười khi đèn sáng trở lại.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-1-7", audio: ln_story_a2_1_7, text: "The woman gave Lucas some seeds for his balcony.", meaning: "Bà lão cho Lucas ít hạt giống cho ban công của anh.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-1-8", audio: ln_story_a2_1_8, text: "He thanked her and promised to water them every day.", meaning: "Anh cảm ơn bà và hứa tưới nước mỗi ngày.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-1-9", audio: ln_story_a2_1_9, text: "When he arrived home, the sky was already bright.", meaning: "Khi anh về đến nhà, bầu trời đã sáng.", focus: "Quá khứ tiếp diễn và trình tự sự kiện", topic: "Short Stories", level: "A2" },
    ],
  },
  {
    id: "new-story-a2-2",
    cat: "short-stories",
    title: "A Letter from the Sea",
    level: "A2",
    focus: "Hiện tại hoàn thành và thư từ",
    items: [
      { id: "ln-story-a2-2-0", audio: ln_story_a2_2_0, text: "Emma works in a small cafe near the harbour.", meaning: "Emma làm việc trong một quán cà phê nhỏ gần bến cảng.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-2-1", audio: ln_story_a2_2_1, text: "One morning, she found a bottle beside the door.", meaning: "Một buổi sáng, cô tìm thấy một chiếc chai cạnh cửa.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-2-2", audio: ln_story_a2_2_2, text: "Inside the bottle, there was a short letter.", meaning: "Bên trong chai có một lá thư ngắn.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-2-3", audio: ln_story_a2_2_3, text: "A sailor had written it during a storm at sea.", meaning: "Một thủy thủ đã viết nó trong cơn bão trên biển.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-2-4", audio: ln_story_a2_2_4, text: "He thanked the lighthouse keeper for saving his ship.", meaning: "Anh cảm ơn người giữ hải đăng vì đã cứu con tàu.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-2-5", audio: ln_story_a2_2_5, text: "Emma showed the letter to her grandfather.", meaning: "Emma đưa lá thư cho ông của cô.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-2-6", audio: ln_story_a2_2_6, text: "He smiled because he had been the lighthouse keeper.", meaning: "Ông mỉm cười vì ông từng là người giữ hải đăng.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-2-7", audio: ln_story_a2_2_7, text: "They decided to put the letter in the town museum.", meaning: "Họ quyết định đặt lá thư vào bảo tàng thị trấn.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-2-8", audio: ln_story_a2_2_8, text: "Many visitors now stop to read the sailor's words.", meaning: "Nhiều du khách giờ dừng lại đọc lời của thủy thủ.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
      { id: "ln-story-a2-2-9", audio: ln_story_a2_2_9, text: "Emma feels proud every time she passes the museum.", meaning: "Emma cảm thấy tự hào mỗi khi đi qua bảo tàng.", focus: "Hiện tại hoàn thành và thư từ", topic: "Short Stories", level: "A2" },
    ],
  },
  {
    id: "new-story-b1-1",
    cat: "short-stories",
    title: "The Clockmaker's Daughter",
    level: "B1",
    focus: "Mệnh đề quan hệ và kể chuyện",
    items: [
      { id: "ln-story-b1-1-0", audio: ln_story_b1_1_0, text: "In a narrow street lived a clockmaker who repaired watches for the whole town.", meaning: "Trong một con phố hẹp sống một người thợ đồng hồ sửa đồng hồ cho cả thị trấn.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-1-1", audio: ln_story_b1_1_1, text: "His daughter Anna loved listening to the ticking sounds in his workshop.", meaning: "Con gái ông, Anna, thích nghe tiếng tích tắc trong xưởng.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-1-2", audio: ln_story_b1_1_2, text: "One winter evening, a stranger brought in a silver clock that never showed the right time.", meaning: "Một buổi tối mùa đông, một người lạ mang đến chiếc đồng hồ bạc không bao giờ chỉ đúng giờ.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-1-3", audio: ln_story_b1_1_3, text: "Anna opened the back and discovered a tiny key hidden inside.", meaning: "Anna mở mặt sau và phát hiện một chiếc chìa khóa nhỏ giấu bên trong.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-1-4", audio: ln_story_b1_1_4, text: "The key opened a drawer filled with letters from the stranger's youth.", meaning: "Chiếc chìa khóa mở một ngăn kéo đầy thư từ thời trẻ của người lạ.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-1-5", audio: ln_story_b1_1_5, text: "He had left the town forty years earlier without saying goodbye.", meaning: "Ông đã rời thị trấn bốn mươi năm trước mà không nói lời tạm biệt.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-1-6", audio: ln_story_b1_1_6, text: "Anna helped him find the house where his sister still lived.", meaning: "Anna giúp ông tìm ngôi nhà nơi chị gái ông vẫn sống.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-1-7", audio: ln_story_b1_1_7, text: "When they met, both of them cried and then laughed for a long time.", meaning: "Khi gặp nhau, cả hai khóc rồi cười rất lâu.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-1-8", audio: ln_story_b1_1_8, text: "The silver clock finally began to keep perfect time.", meaning: "Chiếc đồng hồ bạc cuối cùng bắt đầu chạy đúng giờ.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-1-9", audio: ln_story_b1_1_9, text: "Anna understood that some machines only need a reason to start again.", meaning: "Anna hiểu rằng một số cỗ máy chỉ cần một lý do để bắt đầu lại.", focus: "Mệnh đề quan hệ và kể chuyện", topic: "Short Stories", level: "B1" },
    ],
  },
  {
    id: "new-story-b1-2",
    cat: "short-stories",
    title: "The Last Bus to the Mountains",
    level: "B1",
    focus: "Điều kiện và quyết định",
    items: [
      { id: "ln-story-b1-2-0", audio: ln_story_b1_2_0, text: "Daniel missed the last bus to the mountain village where his parents lived.", meaning: "Daniel lỡ chuyến xe buýt cuối đến ngôi làng miền núi nơi bố mẹ anh sống.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-2-1", audio: ln_story_b1_2_1, text: "If he waited until morning, he would miss his mother's birthday breakfast.", meaning: "Nếu chờ đến sáng, anh sẽ lỡ bữa sáng sinh nhật của mẹ.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-2-2", audio: ln_story_b1_2_2, text: "A delivery driver offered him a ride as far as the river bridge.", meaning: "Một tài xế giao hàng cho anh đi nhờ đến cầu qua sông.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-2-3", audio: ln_story_b1_2_3, text: "From there, Daniel walked along a dark road with only his phone light.", meaning: "Từ đó, Daniel đi bộ dọc con đường tối chỉ với đèn điện thoại.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-2-4", audio: ln_story_b1_2_4, text: "Halfway up the hill, he met a farmer who was returning from the market.", meaning: "Giữa đường lên đồi, anh gặp một người nông dân đang trở về từ chợ.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-2-5", audio: ln_story_b1_2_5, text: "The farmer lent him a bicycle and refused to take any money.", meaning: "Người nông dân cho anh mượn xe đạp và từ chối nhận tiền.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-2-6", audio: ln_story_b1_2_6, text: "Daniel arrived just as his mother was putting candles on the cake.", meaning: "Daniel đến đúng lúc mẹ anh đang cắm nến lên bánh.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-2-7", audio: ln_story_b1_2_7, text: "She pretended to be surprised, although she had heard the bicycle bell.", meaning: "Bà giả vờ ngạc nhiên dù đã nghe tiếng chuông xe đạp.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-2-8", audio: ln_story_b1_2_8, text: "Later, Daniel returned the bicycle with a basket of fresh bread.", meaning: "Sau đó, Daniel trả xe đạp kèm một giỏ bánh mì tươi.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
      { id: "ln-story-b1-2-9", audio: ln_story_b1_2_9, text: "He learned that a missed bus can still lead to a good story.", meaning: "Anh học được rằng lỡ xe buýt vẫn có thể dẫn đến một câu chuyện hay.", focus: "Điều kiện và quyết định", topic: "Short Stories", level: "B1" },
    ],
  },
  {
    id: "new-story-b2-1",
    cat: "short-stories",
    title: "The Archivist",
    level: "B2",
    focus: "Từ vựng học thuật và suy luận",
    items: [
      { id: "ln-story-b2-1-0", audio: ln_story_b2_1_0, text: "Helen had spent thirty years cataloguing photographs in the city archive.", meaning: "Helen đã dành ba mươi năm phân loại ảnh trong kho lưu trữ thành phố.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-1-1", audio: ln_story_b2_1_1, text: "Most people assumed the work was dull, yet every box contained a forgotten argument, celebration, or farewell.", meaning: "Hầu hết mọi người cho rằng công việc nhàm chán, nhưng mỗi chiếc hộp chứa một cuộc tranh cãi, lễ kỷ niệm hay lời chia tay bị lãng quên.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-1-2", audio: ln_story_b2_1_2, text: "While digitising images of the old market, she noticed the same man appearing in photographs taken decades apart.", meaning: "Khi số hóa ảnh chợ cũ, bà nhận thấy cùng một người đàn ông xuất hiện trong ảnh chụp cách nhau nhiều thập kỷ.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-1-3", audio: ln_story_b2_1_3, text: "He always stood beside the fountain, wearing an identical grey coat.", meaning: "Ông luôn đứng cạnh đài phun nước, mặc chiếc áo khoác xám giống hệt.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-1-4", audio: ln_story_b2_1_4, text: "Helen traced the images to three generations of photographers from one family.", meaning: "Helen truy ra các bức ảnh thuộc về ba thế hệ nhiếp ảnh gia trong một gia đình.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-1-5", audio: ln_story_b2_1_5, text: "The man, it turned out, had asked each photographer to record him on the anniversary of his wedding.", meaning: "Hóa ra người đàn ông đã nhờ mỗi nhiếp ảnh gia chụp ông vào ngày kỷ niệm cưới.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-1-6", audio: ln_story_b2_1_6, text: "After his wife died, he continued the ritual alone for another twenty years.", meaning: "Sau khi vợ mất, ông tiếp tục nghi thức ấy một mình thêm hai mươi năm.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-1-7", audio: ln_story_b2_1_7, text: "Helen organised a small exhibition around the sequence of portraits.", meaning: "Helen tổ chức một triển lãm nhỏ quanh chuỗi chân dung.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-1-8", audio: ln_story_b2_1_8, text: "Visitors who expected nostalgia instead found a lesson in quiet devotion.", meaning: "Khách tham quan mong đợi hoài niệm lại tìm thấy bài học về sự tận tụy lặng lẽ.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-1-9", audio: ln_story_b2_1_9, text: "On the final day, Helen placed her own photograph beside the fountain.", meaning: "Vào ngày cuối, Helen đặt ảnh của chính bà cạnh đài phun nước.", focus: "Từ vựng học thuật và suy luận", topic: "Short Stories", level: "B2" },
    ],
  },
  {
    id: "new-story-b2-2",
    cat: "short-stories",
    title: "Salt and Cinder",
    level: "B2",
    focus: "Ẩn dụ và văn phong miêu tả",
    items: [
      { id: "ln-story-b2-2-0", audio: ln_story_b2_2_0, text: "The fishing village had survived storms, debt, and the slow departure of its young people.", meaning: "Ngôi làng chài đã vượt qua bão tố, nợ nần và sự ra đi chậm rãi của người trẻ.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-2-1", audio: ln_story_b2_2_1, text: "When the cannery closed, Mara refused to sell the building her grandfather had built.", meaning: "Khi nhà máy đóng hộp đóng cửa, Mara từ chối bán tòa nhà ông cô đã xây.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-2-2", audio: ln_story_b2_2_2, text: "Instead, she converted one hall into a kitchen where retired fishermen taught teenagers to cook.", meaning: "Thay vào đó, cô biến một sảnh thành bếp nơi ngư dân về hưu dạy thiếu niên nấu ăn.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-2-3", audio: ln_story_b2_2_3, text: "At first, the teenagers complained that everything smelled of salt and smoke.", meaning: "Ban đầu, các thiếu niên phàn nàn mọi thứ đều có mùi muối và khói.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-2-4", audio: ln_story_b2_2_4, text: "Gradually, they began recording recipes that had never been written down.", meaning: "Dần dần, họ bắt đầu ghi lại những công thức chưa từng được viết ra.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-2-5", audio: ln_story_b2_2_5, text: "A food writer from the capital visited and described the project as edible history.", meaning: "Một nhà văn ẩm thực từ thủ đô đến thăm và mô tả dự án là lịch sử có thể ăn được.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-2-6", audio: ln_story_b2_2_6, text: "Orders arrived from restaurants that wanted the village's smoked fish and seaweed bread.", meaning: "Đơn hàng đến từ các nhà hàng muốn cá hun khói và bánh rong biển của làng.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-2-7", audio: ln_story_b2_2_7, text: "Mara hired six of the teenagers and repaired the cannery roof with the profits.", meaning: "Mara thuê sáu thiếu niên và sửa mái nhà máy bằng lợi nhuận.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-2-8", audio: ln_story_b2_2_8, text: "The building still bore scorch marks from a fire in her grandfather's time.", meaning: "Tòa nhà vẫn mang vết cháy từ vụ hỏa hoạn thời ông cô.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
      { id: "ln-story-b2-2-9", audio: ln_story_b2_2_9, text: "She left them visible, because survival, she said, should not be polished away.", meaning: "Cô để chúng hiện rõ vì sự sống sót, theo cô, không nên bị đánh bóng mất.", focus: "Ẩn dụ và văn phong miêu tả", topic: "Short Stories", level: "B2" },
    ],
  },
  {
    id: "new-story-c1-1",
    cat: "short-stories",
    title: "The Cartographer's Error",
    level: "C1",
    focus: "Cấu trúc phức và sắc thái nghĩa",
    items: [
      { id: "ln-story-c1-1-0", audio: ln_story_c1_1_0, text: "For decades, maps of the northern coast contained an island that no sailor had ever visited.", meaning: "Trong nhiều thập kỷ, bản đồ bờ biển phía bắc chứa một hòn đảo chưa thủy thủ nào từng đến.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-1-1", audio: ln_story_c1_1_1, text: "The error originated with a cartographer who, misreading a smudge on his survey, mistook it for land.", meaning: "Lỗi bắt nguồn từ một nhà vẽ bản đồ, đọc nhầm vết bẩn trên bản khảo sát thành đất liền.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-1-2", audio: ln_story_c1_1_2, text: "Rather than admit the mistake, subsequent mapmakers copied the island, each adding harbours and hills of their own invention.", meaning: "Thay vì thừa nhận sai lầm, các nhà vẽ bản đồ sau sao chép hòn đảo, mỗi người thêm bến cảng và đồi do mình bịa ra.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-1-3", audio: ln_story_c1_1_3, text: "By the time satellites exposed the fiction, the island had acquired a flag, an anthem, and a football team in a popular novel.", meaning: "Khi vệ tinh phơi bày điều hư cấu, hòn đảo đã có cờ, quốc ca và đội bóng trong một tiểu thuyết nổi tiếng.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-1-4", audio: ln_story_c1_1_4, text: "A young geographer named Ines was assigned the apparently simple task of deleting it.", meaning: "Một nhà địa lý trẻ tên Ines được giao nhiệm vụ tưởng đơn giản là xóa nó.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-1-5", audio: ln_story_c1_1_5, text: "She hesitated, not because she doubted the evidence, but because she understood what the island had come to represent.", meaning: "Cô do dự, không phải vì nghi ngờ bằng chứng, mà vì hiểu hòn đảo đã tượng trưng cho điều gì.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-1-6", audio: ln_story_c1_1_6, text: "For coastal communities, it embodied every place that official records had overlooked.", meaning: "Với cộng đồng ven biển, nó thể hiện mọi nơi hồ sơ chính thức đã bỏ qua.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-1-7", audio: ln_story_c1_1_7, text: "Ines published the corrected map alongside an atlas of the island's imaginary history.", meaning: "Ines xuất bản bản đồ đã sửa cùng một tập bản đồ lịch sử tưởng tượng của hòn đảo.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-1-8", audio: ln_story_c1_1_8, text: "Critics accused her of confusing science with storytelling.", meaning: "Các nhà phê bình buộc tội cô lẫn lộn khoa học với kể chuyện.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-1-9", audio: ln_story_c1_1_9, text: "She replied that a map which hides its own errors teaches nothing about the world.", meaning: "Cô đáp rằng bản đồ che giấu lỗi của chính nó không dạy được gì về thế giới.", focus: "Cấu trúc phức và sắc thái nghĩa", topic: "Short Stories", level: "C1" },
    ],
  },
  {
    id: "new-story-c1-2",
    cat: "short-stories",
    title: "What the Violin Remembered",
    level: "C1",
    focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật",
    items: [
      { id: "ln-story-c1-2-0", audio: ln_story_c1_2_0, text: "The violin arrived at the repair shop without a case, its varnish dulled by years of neglect.", meaning: "Cây vĩ cầm đến tiệm sửa chữa không có hộp, lớp vecni xỉn đi vì nhiều năm bị bỏ bê.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-2-1", audio: ln_story_c1_2_1, text: "Only when the luthier removed the strings did she notice initials carved beneath the bridge.", meaning: "Chỉ khi thợ đàn tháo dây, cô mới nhận thấy chữ viết tắt khắc dưới ngựa đàn.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-2-2", audio: ln_story_c1_2_2, text: "They belonged to a street musician who had played outside the station during the war.", meaning: "Chúng thuộc về một nhạc công đường phố từng chơi ngoài ga trong chiến tranh.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-2-3", audio: ln_story_c1_2_3, text: "Archival recordings captured his performances between announcements of departing trains.", meaning: "Bản ghi lưu trữ ghi lại buổi biểu diễn của ông giữa thông báo tàu khởi hành.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-2-4", audio: ln_story_c1_2_4, text: "The luthier restored the instrument without erasing the scratches left by his rings.", meaning: "Thợ đàn phục hồi nhạc cụ mà không xóa vết xước do nhẫn của ông để lại.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-2-5", audio: ln_story_c1_2_5, text: "She argued that damage, when honestly acquired, forms part of an object's testimony.", meaning: "Cô lập luận rằng hư hại, khi có được một cách trung thực, là một phần chứng cứ của vật thể.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-2-6", audio: ln_story_c1_2_6, text: "A conservatory student borrowed the violin for a concert of rediscovered works.", meaning: "Một sinh viên nhạc viện mượn cây vĩ cầm cho buổi hòa nhạc các tác phẩm được tìm lại.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-2-7", audio: ln_story_c1_2_7, text: "In the audience sat the musician's granddaughter, hearing the instrument for the first time.", meaning: "Trong khán giả có cháu gái của nhạc công, lần đầu nghe nhạc cụ ấy.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-2-8", audio: ln_story_c1_2_8, text: "Afterwards, she donated family letters that completed the archive's incomplete record.", meaning: "Sau đó, cô tặng thư gia đình hoàn thiện hồ sơ còn thiếu của kho lưu trữ.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
      { id: "ln-story-c1-2-9", audio: ln_story_c1_2_9, text: "The violin now rests in a glass case, silent but no longer anonymous.", meaning: "Cây vĩ cầm giờ nằm trong tủ kính, im lặng nhưng không còn vô danh.", focus: "Đảo ngữ nhẹ và từ vựng nghệ thuật", topic: "Short Stories", level: "C1" },
    ],
  },
  {
    id: "new-story-c2-1",
    cat: "short-stories",
    title: "The Glass Observatory",
    level: "C2",
    focus: "Văn phong văn học và hàm ý",
    items: [
      { id: "ln-story-c2-1-0", audio: ln_story_c2_1_0, text: "Perched above the fog line, the observatory had been built less for astronomy than for the vanity of its founder.", meaning: "Nằm trên tầng sương mù, đài quan sát được xây ít vì thiên văn hơn là vì sự hư vinh của người sáng lập.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-1-1", audio: ln_story_c2_1_1, text: "Its dome, fashioned from glass rather than steel, promised unobstructed heavens and delivered, in practice, unbearable glare.", meaning: "Mái vòm bằng kính thay vì thép hứa hẹn bầu trời không bị che khuất và thực tế mang lại ánh chói không chịu nổi.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-1-2", audio: ln_story_c2_1_2, text: "Generations of astronomers nevertheless adapted, conducting their observations in the brief mercy of dusk.", meaning: "Tuy vậy, nhiều thế hệ nhà thiên văn đã thích nghi, quan sát trong khoảnh khắc hoàng hôn khoan dung ngắn ngủi.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-1-3", audio: ln_story_c2_1_3, text: "When funding was withdrawn, the last director refused to surrender the keys.", meaning: "Khi nguồn tài trợ bị cắt, giám đốc cuối cùng từ chối giao chìa khóa.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-1-4", audio: ln_story_c2_1_4, text: "She maintained the instruments herself, bartering repairs for lodging in the caretaker's cottage.", meaning: "Bà tự bảo trì thiết bị, đổi việc sửa chữa lấy chỗ ở trong căn nhà của người trông coi.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-1-5", audio: ln_story_c2_1_5, text: "Schoolchildren who climbed the mountain were rewarded with stories no textbook would have dared to print.", meaning: "Học sinh leo núi được thưởng những câu chuyện không sách giáo khoa nào dám in.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-1-6", audio: ln_story_c2_1_6, text: "Among them was a boy who later designed telescopes for a space agency.", meaning: "Trong số đó có một cậu bé sau này thiết kế kính thiên văn cho một cơ quan vũ trụ.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-1-7", audio: ln_story_c2_1_7, text: "He returned, decades on, with a proposal to restore the dome using materials its founder could not have imagined.", meaning: "Nhiều thập kỷ sau, anh trở lại với đề xuất phục hồi mái vòm bằng vật liệu người sáng lập không thể tưởng tượng.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-1-8", audio: ln_story_c2_1_8, text: "The director, by then nearly ninety, inspected the drawings with characteristic suspicion.", meaning: "Giám đốc, lúc ấy gần chín mươi, xem bản vẽ với sự nghi ngờ đặc trưng.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-1-9", audio: ln_story_c2_1_9, text: "At last she nodded, conceding that even vanity, given sufficient time, may ripen into heritage.", meaning: "Cuối cùng bà gật đầu, thừa nhận rằng ngay cả hư vinh, cho đủ thời gian, cũng có thể chín thành di sản.", focus: "Văn phong văn học và hàm ý", topic: "Short Stories", level: "C2" },
    ],
  },
  {
    id: "new-story-c2-2",
    cat: "short-stories",
    title: "An Inventory of Silences",
    level: "C2",
    focus: "Từ vựng trừu tượng và nhịp câu",
    items: [
      { id: "ln-story-c2-2-0", audio: ln_story_c2_2_0, text: "The translator kept a notebook in which she recorded not words, but the silences between them.", meaning: "Người dịch giữ một cuốn sổ ghi không phải từ ngữ, mà những khoảng lặng giữa chúng.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-2-1", audio: ln_story_c2_2_1, text: "There was the silence of a witness deciding how much truth the court could bear.", meaning: "Có khoảng lặng của nhân chứng quyết định tòa án chịu được bao nhiêu sự thật.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-2-2", audio: ln_story_c2_2_2, text: "There was the silence of lovers who had exhausted apology and arrived, at last, at understanding.", meaning: "Có khoảng lặng của những người yêu đã cạn lời xin lỗi và cuối cùng đến được sự thấu hiểu.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-2-3", audio: ln_story_c2_2_3, text: "Her editors considered the notebook an indulgence, irrelevant to the manuscripts she was paid to render.", meaning: "Biên tập viên coi cuốn sổ là sự nuông chiều bản thân, không liên quan đến bản thảo cô được trả tiền để dịch.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-2-4", audio: ln_story_c2_2_4, text: "Yet whenever a sentence resisted her, she consulted those pauses as other translators consulted dictionaries.", meaning: "Nhưng mỗi khi một câu chống lại cô, cô tra cứu những khoảng dừng ấy như người dịch khác tra từ điển.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-2-5", audio: ln_story_c2_2_5, text: "A pause, she believed, could qualify a declaration more radically than any adverb.", meaning: "Một khoảng dừng, cô tin, có thể bổ nghĩa cho lời tuyên bố triệt để hơn bất kỳ trạng từ nào.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-2-6", audio: ln_story_c2_2_6, text: "When she retired, a young colleague asked permission to copy the notebook.", meaning: "Khi cô nghỉ hưu, một đồng nghiệp trẻ xin phép sao chép cuốn sổ.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-2-7", audio: ln_story_c2_2_7, text: "She refused, gently, explaining that attention cannot be inherited, only practised.", meaning: "Cô nhẹ nhàng từ chối, giải thích rằng sự chú ý không thể thừa hưởng, chỉ có thể rèn luyện.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-2-8", audio: ln_story_c2_2_8, text: "The notebook remains in her desk, its final page deliberately blank.", meaning: "Cuốn sổ vẫn trong bàn của cô, trang cuối cố ý để trống.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
      { id: "ln-story-c2-2-9", audio: ln_story_c2_2_9, text: "Some silences, after all, are not omissions but destinations.", meaning: "Suy cho cùng, một số khoảng lặng không phải sự bỏ sót mà là điểm đến.", focus: "Từ vựng trừu tượng và nhịp câu", topic: "Short Stories", level: "C2" },
    ],
  },
];
