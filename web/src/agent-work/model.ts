export const providers = ["Codex CLI", "Claude Code"] as const;
export type Provider = typeof providers[number];
export const roleNames = { ba: "BA", dev: "Dev", qa: "QA" } as const;
export type Role = keyof typeof roleNames;
export type Roles = Record<Role, Provider>;
export const roleKeys = Object.keys(roleNames) as Role[];
export const defaultRoles: Roles = { ba: "Codex CLI", dev: "Claude Code", qa: "Codex CLI" };
export type Start = "talk" | "auto";
export type Handover = "manual" | "auto";
export type Phase = "queue" | "ba" | "brief" | "dev" | "qa" | "approval" | "pack" | "done" | "stop" | "blocked";
export const phaseLabels: Record<Phase, string> = {
  queue: "Xếp hàng", ba: "BA đang phân tích", brief: "Chờ chốt đầu bài",
  dev: "Dev đang làm", qa: "QA đang kiểm tra", approval: "Chờ bạn duyệt",
  pack: "Đang đóng gói", done: "Đã bàn giao", stop: "Đã dừng", blocked: "Tạm chặn",
};
export const requiresAttention = (phase: Phase) => ["brief", "approval", "blocked"].includes(phase);
const phaseDuration: Partial<Record<Phase, number>> = { queue: 650, ba: 1200, dev: 2200, qa: 1800, pack: 900 };

export interface Project { id: string; name: string }
export interface Entry { from: string; to: string; text: string }
export interface Brief { title: string; criterion: string; start: Start; handover: Handover; roles: Roles }
export interface Job extends Brief {
  id: string;
  project: string;
  phase: Phase;
  version: number;
  calls: number;
  fixes: number;
  entries: Entry[];
  due: number;
  previous?: string;
  demoQaRework?: boolean;
}
export interface State { projects: Project[]; project: string; next: number; jobs: Job[] }
const storageKey = "hub.agent-work.demo.v1";
const msg = (from: string, to: string, text: string): Entry => ({ from, to, text });

const titleSeed = "Quản lý";
const exampleProject = { id: "ghi-chu", name: "Ghi chú cá nhân" };
function initialState(): State {
  const initial = msg(titleSeed, "BA", "Giao bài toán và điều kiện hoàn thành.");
  const shared = { project: exampleProject.id, roles: defaultRoles, start: "talk" as const, handover: "manual" as const, version: 1, calls: 1, fixes: 0, due: 0 };
  return {
    project: exampleProject.id,
    projects: [exampleProject],
    next: 104,
    jobs: [
      { ...shared, id: "101", title: "Giữ bộ lọc sau khi tải lại", phase: "approval", calls: 3,
        criterion: "Bộ lọc đã chọn vẫn hiển thị đúng sau khi tải lại trang.",
        entries: [initial, msg("BA", "Dev", "Đã chuyển đặc tả v1."),
          msg("Dev", "QA", "Đã chuyển bản sửa v1 và cách kiểm tra."),
          msg("QA", titleSeed, "Hai tiêu chí đạt trên v1. Bản này chờ bạn duyệt.")] },
      { ...shared, id: "102", title: "Lọc ghi chú theo thời gian", phase: "brief",
        criterion: "Chỉ hiện ghi chú trong khoảng thời gian đã chọn.",
        entries: [initial, msg("BA", titleSeed, "Nếu chưa có dữ liệu phù hợp, bạn muốn hiển thị gì?")] },
      { ...shared, id: "103", title: "Đổi tên ghi chú ngay trong danh sách", phase: "done", handover: "auto", start: "auto",
        version: 2, calls: 5, fixes: 1, demoQaRework: true, criterion: "Tên mới được giữ sau khi mở lại danh sách.",
        entries: [initial, msg("BA", "Dev", "Đã chuyển đặc tả v1."), msg("Dev", "QA", "Đã chuyển bản sửa v1."),
          msg("QA", "Dev", "AC-01 chưa đạt ở v1. Tên cũ xuất hiện sau khi tải lại."),
          msg("Dev", "QA", "Đã chuyển bản sửa v2 để kiểm lại AC-01."),
          msg("QA", "Điều phối", "AC-01 và AC-02 đạt trên v2. Đã tự bàn giao.")] },
    ],
  };
}

export function readState(): State {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null") as State | null;
    if (saved?.projects.length && Array.isArray(saved.jobs)) return saved;
  } catch { /* A tab without storage still supports the simulated journey. */ }
  return initialState();
}

export function storeState(state: State) {
  try { sessionStorage.setItem(storageKey, JSON.stringify(state)); }
  catch { /* Continue using the current tab's in-memory state. */ }
}

export function projectSlug(name: string) {
  return name.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48).replace(/-+$/, "");
}

export function enter(job: Job, phase: Phase, time = Date.now()): Job {
  const duration = phaseDuration[phase];
  return { ...job, phase, due: duration ? time + duration : 0, calls: job.calls + (["ba", "dev", "qa"].includes(phase) ? 1 : 0) };
}

function record(job: Job, ...entries: Entry[]): Job {
  return { ...job, entries: [...job.entries, ...entries] };
}

function advance(job: Job, time: number): Job {
  if (job.phase === "queue") return enter(job, "ba", time);
  if (job.phase === "ba") {
    return job.start === "talk"
      ? enter(record(job, msg("BA", titleSeed, "Cần chốt cách hiển thị khi chưa có dữ liệu.")), "brief", time)
      : enter(record(job, msg("BA", "Dev", "Đã chuyển đặc tả v1. Giả định dùng trạng thái trống hiện có.")), "dev", time);
  }
  if (job.phase === "dev") return enter(record(job, msg("Dev", "QA", `Đã chuyển bản sửa v${job.version} và tiêu chí kiểm tra.`)), "qa", time);
  if (job.phase === "qa") {
    if (job.demoQaRework && job.version === 1) {
      return enter(record({ ...job, fixes: job.fixes + 1, version: job.version + 1 },
        msg("QA", "Dev", "AC-01 chưa đạt trên v1. Tên cũ xuất hiện sau khi tải lại. Sửa và gửi lại để QA chạy cùng phép thử.")), "dev", time);
    }
    const manual = job.handover === "manual";
    return enter(record(job, msg("QA", manual ? titleSeed : "Điều phối", `Hai tiêu chí đạt trên bản v${job.version}.`)), manual ? "approval" : "pack", time);
  }
  if (job.phase === "pack") return enter(record(job, msg("Điều phối", titleSeed, `Đã lập biên bản bàn giao bản v${job.version}.`)), "done", time);
  return job;
}

export function progress(state: State, time: number): State {
  return { ...state, jobs: state.jobs.map(job => job.due > 0 && job.due <= time ? advance(job, time) : job) };
}

export function createJob(state: State, brief: Brief, project: string, previous?: Job): State {
  const job = enter({
    title: brief.title, criterion: brief.criterion, start: brief.start, handover: brief.handover, roles: brief.roles,
    project, id: String(state.next), phase: "queue", version: 1, calls: 0, fixes: 0, due: 0,
    entries: [msg(titleSeed, "BA", "Đã giao bài toán cùng hai lựa chọn.")],
    previous: previous?.id, demoQaRework: previous?.demoQaRework,
  }, "queue");
  return { ...state, project, next: state.next + 1, jobs: [job, ...state.jobs] };
}

export function answerBrief(job: Job, answer: string): Job {
  return enter(record(job, msg(titleSeed, "BA", answer), msg("BA", "Dev", "Đã chuyển đặc tả v1 có câu trả lời của bạn.")), "dev");
}

export function approveJob(job: Job): Job {
  return enter(record(job, msg(titleSeed, "Điều phối", `Đã duyệt bản v${job.version}.`)), "pack");
}

export function fixJob(job: Job, reason: string): Job {
  if (job.fixes >= 1) return enter(record(job, msg(titleSeed, "Điều phối", "Đã hết vòng sửa. " + reason)), "blocked");
  return enter(record({ ...job, fixes: job.fixes + 1, version: job.version + 1 }, msg(titleSeed, "Dev", reason)), "dev");
}

export function stopJob(job: Job): Job {
  return enter(record(job, msg(titleSeed, "Điều phối", "Đã dừng việc trong bản mô phỏng.")), "stop");
}
