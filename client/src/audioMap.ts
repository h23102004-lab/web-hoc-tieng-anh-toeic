// Audio phát âm tự thu cho từ vựng, ví dụ và từ cơ bản.
import basic_answer from "./assets/basic-answer.mp3";
import basic_busy from "./assets/basic-busy.mp3";
import basic_early from "./assets/basic-early.mp3";
import basic_finish from "./assets/basic-finish.mp3";
import basic_help from "./assets/basic-help.mp3";
import basic_important from "./assets/basic-important.mp3";
import basic_late from "./assets/basic-late.mp3";
import basic_learn from "./assets/basic-learn.mp3";
import basic_meet from "./assets/basic-meet.mp3";
import basic_office from "./assets/basic-office.mp3";
import basic_question from "./assets/basic-question.mp3";
import basic_ready from "./assets/basic-ready.mp3";
import basic_send from "./assets/basic-send.mp3";
import basic_start from "./assets/basic-start.mp3";
import basic_team from "./assets/basic-team.mp3";
import basic_work from "./assets/basic-work.mp3";
import example_advertise from "./assets/example-advertise.mp3";
import example_agenda from "./assets/example-agenda.mp3";
import example_announce from "./assets/example-announce.mp3";
import example_approve from "./assets/example-approve.mp3";
import example_assign from "./assets/example-assign.mp3";
import example_attend from "./assets/example-attend.mp3";
import example_audience from "./assets/example-audience.mp3";
import example_available from "./assets/example-available.mp3";
import example_brand from "./assets/example-brand.mp3";
import example_budget from "./assets/example-budget.mp3";
import example_campaign from "./assets/example-campaign.mp3";
import example_candidate from "./assets/example-candidate.mp3";
import example_caption from "./assets/example-caption.mp3";
import example_colleague from "./assets/example-colleague.mp3";
import example_complaint from "./assets/example-complaint.mp3";
import example_confirm from "./assets/example-confirm.mp3";
import example_content from "./assets/example-content.mp3";
import example_contract from "./assets/example-contract.mp3";
import example_customer from "./assets/example-customer.mp3";
import example_deadline from "./assets/example-deadline.mp3";
import example_deliver from "./assets/example-deliver.mp3";
import example_department from "./assets/example-department.mp3";
import example_discount from "./assets/example-discount.mp3";
import example_discuss from "./assets/example-discuss.mp3";
import example_efficient from "./assets/example-efficient.mp3";
import example_engagement from "./assets/example-engagement.mp3";
import example_feedback from "./assets/example-feedback.mp3";
import example_follower from "./assets/example-follower.mp3";
import example_invoice from "./assets/example-invoice.mp3";
import example_negotiate from "./assets/example-negotiate.mp3";
import example_overtime from "./assets/example-overtime.mp3";
import example_postpone from "./assets/example-postpone.mp3";
import example_present from "./assets/example-present.mp3";
import example_promote from "./assets/example-promote.mp3";
import example_promotion from "./assets/example-promotion.mp3";
import example_proposal from "./assets/example-proposal.mp3";
import example_purchase from "./assets/example-purchase.mp3";
import example_refund from "./assets/example-refund.mp3";
import example_require from "./assets/example-require.mp3";
import example_resign from "./assets/example-resign.mp3";
import example_revenue from "./assets/example-revenue.mp3";
import example_schedule from "./assets/example-schedule.mp3";
import example_strategy from "./assets/example-strategy.mp3";
import example_submit from "./assets/example-submit.mp3";
import example_suggest from "./assets/example-suggest.mp3";
import example_trend from "./assets/example-trend.mp3";
import example_viral from "./assets/example-viral.mp3";
import example_workload from "./assets/example-workload.mp3";
import word_advertise from "./assets/word-advertise.mp3";
import word_agenda from "./assets/word-agenda.mp3";
import word_announce from "./assets/word-announce.mp3";
import word_approve from "./assets/word-approve.mp3";
import word_assign from "./assets/word-assign.mp3";
import word_attend from "./assets/word-attend.mp3";
import word_audience from "./assets/word-audience.mp3";
import word_available from "./assets/word-available.mp3";
import word_brand from "./assets/word-brand.mp3";
import word_budget from "./assets/word-budget.mp3";
import word_campaign from "./assets/word-campaign.mp3";
import word_candidate from "./assets/word-candidate.mp3";
import word_caption from "./assets/word-caption.mp3";
import word_colleague from "./assets/word-colleague.mp3";
import word_complaint from "./assets/word-complaint.mp3";
import word_confirm from "./assets/word-confirm.mp3";
import word_content from "./assets/word-content.mp3";
import word_contract from "./assets/word-contract.mp3";
import word_customer from "./assets/word-customer.mp3";
import word_deadline from "./assets/word-deadline.mp3";
import word_deliver from "./assets/word-deliver.mp3";
import word_department from "./assets/word-department.mp3";
import word_discount from "./assets/word-discount.mp3";
import word_discuss from "./assets/word-discuss.mp3";
import word_efficient from "./assets/word-efficient.mp3";
import word_engagement from "./assets/word-engagement.mp3";
import word_feedback from "./assets/word-feedback.mp3";
import word_follower from "./assets/word-follower.mp3";
import word_invoice from "./assets/word-invoice.mp3";
import word_negotiate from "./assets/word-negotiate.mp3";
import word_overtime from "./assets/word-overtime.mp3";
import word_postpone from "./assets/word-postpone.mp3";
import word_present from "./assets/word-present.mp3";
import word_promote from "./assets/word-promote.mp3";
import word_promotion from "./assets/word-promotion.mp3";
import word_proposal from "./assets/word-proposal.mp3";
import word_purchase from "./assets/word-purchase.mp3";
import word_refund from "./assets/word-refund.mp3";
import word_require from "./assets/word-require.mp3";
import word_resign from "./assets/word-resign.mp3";
import word_revenue from "./assets/word-revenue.mp3";
import word_schedule from "./assets/word-schedule.mp3";
import word_strategy from "./assets/word-strategy.mp3";
import word_submit from "./assets/word-submit.mp3";
import word_suggest from "./assets/word-suggest.mp3";
import word_trend from "./assets/word-trend.mp3";
import word_viral from "./assets/word-viral.mp3";
import word_workload from "./assets/word-workload.mp3";

export const WORD_AUDIO: Record<string, string> = {
  "advertise": word_advertise,
  "agenda": word_agenda,
  "announce": word_announce,
  "approve": word_approve,
  "assign": word_assign,
  "attend": word_attend,
  "audience": word_audience,
  "available": word_available,
  "brand": word_brand,
  "budget": word_budget,
  "campaign": word_campaign,
  "candidate": word_candidate,
  "caption": word_caption,
  "colleague": word_colleague,
  "complaint": word_complaint,
  "confirm": word_confirm,
  "content": word_content,
  "contract": word_contract,
  "customer": word_customer,
  "deadline": word_deadline,
  "deliver": word_deliver,
  "department": word_department,
  "discount": word_discount,
  "discuss": word_discuss,
  "efficient": word_efficient,
  "engagement": word_engagement,
  "feedback": word_feedback,
  "follower": word_follower,
  "invoice": word_invoice,
  "negotiate": word_negotiate,
  "overtime": word_overtime,
  "postpone": word_postpone,
  "present": word_present,
  "promote": word_promote,
  "promotion": word_promotion,
  "proposal": word_proposal,
  "purchase": word_purchase,
  "refund": word_refund,
  "require": word_require,
  "resign": word_resign,
  "revenue": word_revenue,
  "schedule": word_schedule,
  "strategy": word_strategy,
  "submit": word_submit,
  "suggest": word_suggest,
  "trend": word_trend,
  "viral": word_viral,
  "workload": word_workload,
};
export const EXAMPLE_AUDIO: Record<string, string> = {
  "advertise": example_advertise,
  "agenda": example_agenda,
  "announce": example_announce,
  "approve": example_approve,
  "assign": example_assign,
  "attend": example_attend,
  "audience": example_audience,
  "available": example_available,
  "brand": example_brand,
  "budget": example_budget,
  "campaign": example_campaign,
  "candidate": example_candidate,
  "caption": example_caption,
  "colleague": example_colleague,
  "complaint": example_complaint,
  "confirm": example_confirm,
  "content": example_content,
  "contract": example_contract,
  "customer": example_customer,
  "deadline": example_deadline,
  "deliver": example_deliver,
  "department": example_department,
  "discount": example_discount,
  "discuss": example_discuss,
  "efficient": example_efficient,
  "engagement": example_engagement,
  "feedback": example_feedback,
  "follower": example_follower,
  "invoice": example_invoice,
  "negotiate": example_negotiate,
  "overtime": example_overtime,
  "postpone": example_postpone,
  "present": example_present,
  "promote": example_promote,
  "promotion": example_promotion,
  "proposal": example_proposal,
  "purchase": example_purchase,
  "refund": example_refund,
  "require": example_require,
  "resign": example_resign,
  "revenue": example_revenue,
  "schedule": example_schedule,
  "strategy": example_strategy,
  "submit": example_submit,
  "suggest": example_suggest,
  "trend": example_trend,
  "viral": example_viral,
  "workload": example_workload,
};
export const BASIC_AUDIO: Record<string, string> = {
  "answer": basic_answer,
  "busy": basic_busy,
  "early": basic_early,
  "finish": basic_finish,
  "help": basic_help,
  "important": basic_important,
  "late": basic_late,
  "learn": basic_learn,
  "meet": basic_meet,
  "office": basic_office,
  "question": basic_question,
  "ready": basic_ready,
  "send": basic_send,
  "start": basic_start,
  "team": basic_team,
  "work": basic_work,
};
