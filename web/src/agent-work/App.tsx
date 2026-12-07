import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  Accordion, AccordionDetails, AccordionSummary, Alert, AppBar, Badge, BottomNavigation,
  BottomNavigationAction, Box, Button, Card, CardActionArea, Chip, Dialog, DialogActions,
  DialogContent, DialogTitle, Divider, Drawer, IconButton, List, ListItemButton,
  ListItemIcon, ListItemText, Paper, Stack, Step, StepLabel, Stepper, TextField,
  Toolbar, Typography,
} from "@mui/material";
import Add from "@mui/icons-material/Add";
import ArrowBack from "@mui/icons-material/ArrowBack";
import ArrowForward from "@mui/icons-material/ArrowForward";
import AssignmentOutlined from "@mui/icons-material/AssignmentOutlined";
import ChatBubbleOutline from "@mui/icons-material/ChatBubbleOutlineOutlined";
import ChevronRight from "@mui/icons-material/ChevronRight";
import ExpandMore from "@mui/icons-material/ExpandMore";
import FolderOutlined from "@mui/icons-material/FolderOutlined";
import InboxOutlined from "@mui/icons-material/InboxOutlined";
import SmartToyOutlined from "@mui/icons-material/SmartToyOutlined";
import TaskAlt from "@mui/icons-material/TaskAlt";
import JobForm, { emptyDraft } from "./JobForm";
import {
  answerBrief, approveJob, createJob, fixJob, phaseLabels, progress, projectSlug, providers, readState,
  requiresAttention, roleKeys, roleNames, stopJob, storeState,
} from "./model";
import type { Brief, Job, Phase, Project, State } from "./model";

const briefQuestion = "Nếu chưa có dữ liệu phù hợp, bạn muốn hiển thị gì?";
const steps = ["BA", "Dev", "QA", "Bàn giao"];
const pageNames = ["jobs", "project", "new", "inbox", "agents", "job", "brief", "review"] as const;
type Page = typeof pageNames[number];

function currentPage(): [Page, string] {
  const [page, id = ""] = location.hash.slice(1).split("/");
  return [pageNames.find(name => name === page) ?? "jobs", id];
}

function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return <Box><Typography id="page-title" component="h1" variant="h4" tabIndex={-1}>{title}</Typography>
    {children && <Typography component="p" variant="body2" color="text.secondary" sx={{ mt: .75 }}>{children}</Typography>}</Box>;
}

const phaseColors: Partial<Record<Phase, "success" | "warning" | "info" | "error">> = {
  done: "success", approval: "warning", brief: "warning", blocked: "error",
  ba: "info", dev: "info", qa: "info", pack: "info",
};
function Status({ phase }: { phase: Phase }) {
  return <Chip label={phaseLabels[phase]} color={phaseColors[phase] ?? "default"} variant="outlined" size="small" sx={{
    maxWidth: "100%", height: "auto", minHeight: 24, "& .MuiChip-label": { whiteSpace: "normal", py: .25 },
  }} />;
}

function WorkspaceNavigation({ current, waiting }: { current: "jobs" | "inbox" | "agents"; waiting: number }) {
  const items = [
    { id: "jobs", title: "Công việc", icon: <AssignmentOutlined /> },
    { id: "inbox", title: "Hộp chờ", icon: <Badge badgeContent={waiting} color="primary" max={99}><InboxOutlined /></Badge> },
    { id: "agents", title: "Agent", icon: <SmartToyOutlined /> },
  ];
  return <>
    <Drawer variant="permanent" sx={{ display: { xs: "none", md: "block" }, width: 232,
      "& .MuiDrawer-paper": { width: 232, top: 64, p: 2, bgcolor: "background.paper" } }}>
      <List component="nav" aria-label="Điều hướng chính" disablePadding>
        {items.map(item => (
          <ListItemButton key={item.id} component="a" href={"#" + item.id} selected={current === item.id}
            aria-current={current === item.id ? "page" : undefined}
            sx={{ minHeight: 48, borderRadius: 1, mb: 1 }}>
            <ListItemIcon sx={{ minWidth: 40, color: "primary.main" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.title} slotProps={{ primary: { sx: { fontWeight: current === item.id ? 700 : 550 } } }} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
    <Paper component="nav" aria-label="Điều hướng chính" square sx={{
      display: { xs: "block", md: "none" }, position: "sticky", bottom: 0, zIndex: 2,
      borderTop: 1, borderColor: "divider", pb: "env(safe-area-inset-bottom)",
    }}>
      <BottomNavigation showLabels value={current}>
        {items.map(item => <BottomNavigationAction key={item.id} value={item.id} label={item.title}
          component="a" href={"#" + item.id} icon={item.icon} aria-current={current === item.id ? "page" : undefined} />)}
      </BottomNavigation>
    </Paper>
  </>;
}

function JobList({ jobs, projects, showProject = false }: { jobs: Job[]; projects: Project[]; showProject?: boolean }) {
  return (
    <Stack spacing={1.25}>
      {jobs.map(job => (
        <Card key={job.id} variant="outlined">
          <CardActionArea href={"#job/" + job.id} sx={{ px: 2, py: 1.6, minHeight: 72 }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Status phase={job.phase} />
                <Typography component="h2" variant="subtitle1" sx={{ mt: .7 }}>{job.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: .3 }}>
                  {showProject ? (projects.find(project => project.id === job.project)?.name ?? "Project") + " · " : ""}
                  #{job.id} · v{job.version}
                </Typography>
              </Box>
              <ChevronRight color="action" />
            </Stack>
          </CardActionArea>
        </Card>
      ))}
    </Stack>
  );
}

function Jobs({ state, project, choose }: { state: State; project: Project; choose: (id: string) => void }) {
  const jobs = state.jobs.filter(job => job.project === project.id);
  const review = jobs.filter(job => requiresAttention(job.phase)).length;
  return <Stack spacing={2.25}>
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1.5 }}>
      <Heading title="Công việc">{review ? review + " việc đang chờ bạn xử lý" : "Theo dõi công việc của project."}</Heading>
      <Button href="#new" id="quick-action" variant="contained" startIcon={<Add />}>Giao việc</Button>
    </Box>
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <TextField select id="project-picker" label="Project" value={project.id} onChange={event => choose(event.target.value)}
        slotProps={{ select: { native: true } }} fullWidth>
        {state.projects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </TextField>
      <Button href="#project" variant="outlined" startIcon={<Add />} sx={{ flexShrink: 0 }}>Tạo project</Button>
    </Stack>
    {jobs.length ? <JobList jobs={jobs} projects={state.projects} /> : <Alert severity="info">Project chưa có công việc. Chọn Giao việc để bắt đầu.</Alert>}
  </Stack>;
}

function NewProject({ projects, onCreate, online }: { projects: Project[]; onCreate: (project: Project) => void; online: boolean }) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState<string>();
  const [errors, setErrors] = useState({ name: "", slug: "" });
  const nameRef = useRef<HTMLInputElement>(null);
  const slugRef = useRef<HTMLInputElement>(null);
  const id = slug ?? projectSlug(name);
  function submit(event: FormEvent) {
    event.preventDefault();
    const error = {
      name: name.trim() ? "" : "Nhập tên project.",
      slug: !/^[a-z0-9][a-z0-9-]{0,46}[a-z0-9]$/.test(id) ? "Dùng 2–48 chữ thường, chữ số hoặc dấu gạch ngang ở giữa." :
        projects.some(project => project.id === id) ? "Mã repo đã tồn tại. Chọn mã khác." : "",
    };
    setErrors(error);
    if (error.name) nameRef.current?.focus();
    else if (error.slug) slugRef.current?.focus();
    else if (online) onCreate({ name: name.trim(), id });
  }

  return <Stack spacing={2.5}>
    <Heading title="Tạo project">Project mẫu được lưu trong tab đang mở.</Heading>
    <Paper variant="outlined" sx={{ p: 2.25 }}>
      <Stack component="form" id="project-form" noValidate onSubmit={submit} spacing={2.5}>
        <TextField label="Tên project" id="project-name" value={name} inputRef={nameRef} error={!!errors.name}
          helperText={errors.name || "Ví dụ: Sổ công việc"}
          slotProps={{ htmlInput: { maxLength: 80 } }}
          onChange={event => { setName(event.target.value); setErrors({ name: "", slug: "" }); }} />
        <TextField label="Mã repo" id="repo-slug" value={id} inputRef={slugRef} error={!!errors.slug}
          helperText={errors.slug || "Mã được gợi ý từ tên project."}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { maxLength: 48, spellCheck: false, autoCapitalize: "none" } }}
          onChange={event => { setSlug(event.target.value); setErrors({ ...errors, slug: "" }); }} />
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          <Button href="#jobs">Quay lại</Button>
          <Button type="submit" form="project-form" variant="contained" disabled={!online}>Tạo project và giao việc</Button>
        </Stack>
      </Stack>
    </Paper>
  </Stack>;
}

function Workflow({ phase }: { phase: Phase }) {
  const active: Partial<Record<Phase, number>> = { ba: 0, brief: 0, dev: 1, qa: 2, approval: 3, pack: 3, done: 4, blocked: 3 };
  return <Stepper activeStep={active[phase] ?? -1} alternativeLabel aria-label="Tiến trình BA, Dev, QA và bàn giao"
    sx={{ mx: -1.5, "& .MuiStep-root": { px: .35 }, "& .MuiStepLabel-label": { mt: "6px !important", fontSize: ".75rem", overflowWrap: "anywhere" } }}>
    {steps.map((label, index) => <Step key={label} {...(active[phase] === index && { "aria-current": "step" })}><StepLabel>{label}</StepLabel></Step>)}
  </Stepper>;
}

function JobDetail({ job, project, online, dialog, redo }: {
  job: Job; project: Project; online: boolean; dialog: () => void; redo: () => void;
}) {
  const actionable = job.phase === "brief" || job.phase === "approval" || job.phase === "done";
  const nextLink = job.phase === "brief" ? "#brief/" : "#review/";
  const actionLabel = job.phase === "brief" ? "Trả lời BA" : job.phase === "approval" ? "Xem bản chờ duyệt" : "Mở bản đã bàn giao";
  return <Stack spacing={2}>
    <Heading title={job.title}>{project.name} · #{job.id}</Heading>
    <Paper variant="outlined" sx={{ p: { xs: 2, sm: 2.5 } }}>
      <Stack spacing={2}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
          <Status phase={job.phase} />
          <Typography variant="body2" color="text.secondary" role="status">Bản v{job.version} · {job.calls}/8 lượt mẫu</Typography>
        </Stack>
        <Workflow phase={job.phase} />
        <Stack direction="row" sx={{ columnGap: 1, rowGap: .75, flexWrap: 'wrap' }}>
          {actionable && <Button href={nextLink + job.id} endIcon={<ArrowForward />} variant="contained">{actionLabel}</Button>}
          {job.phase !== "done" && job.phase !== "stop" && <Button disabled={!online} color="error" data-action="stop" onClick={dialog}>Dừng việc</Button>}
          {(job.phase === "stop" || job.phase === "blocked" || (job.phase === "done" && job.demoQaRework)) &&
            <Button variant="outlined" disabled={!online} data-action={job.phase === "done" ? "replay-qa" : "rerun"} onClick={redo}>
              {job.phase === "done" ? "Chạy lại tình huống QA yêu cầu sửa" : "Tạo lần chạy kế tiếp"}
            </Button>}
        </Stack>
      </Stack>
    </Paper>
    <Accordion variant="outlined" disableGutters sx={{ "&:before": { display: "none" } }}>
      <AccordionSummary expandIcon={<ExpandMore />} sx={{ minHeight: 48, fontWeight: 700 }} id="job-brief-toggle" aria-controls="detail-collapsed">Đầu bài và phân vai</AccordionSummary>
      <AccordionDetails>
        <Typography variant="body2" sx={{ mb: 1 }}>{job.criterion || "Kết quả đáp ứng bài toán đã giao."}</Typography>
        <Stack direction="row" sx={{ gap: .75, flexWrap: 'wrap' }}>
          {roleKeys.map(role => <Chip key={role} size="small" label={roleNames[role] + " · " + job.roles[role]} />)}
        </Stack>
        {job.previous && <Button href={"#job/" + job.previous}>Lần chạy trước #{job.previous}</Button>}
      </AccordionDetails>
    </Accordion>
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" component="h2" sx={{ mb: 1 }}>Lịch sử trao đổi</Typography>
      <Stack className="timeline" component="ol" divider={<Divider />} spacing={1.25} sx={{ listStyle: "none", m: 0, p: 0 }}>
        {job.entries.map((entry, index) => <Box component="li" key={index}><Typography sx={{ fontWeight: 700 }} variant="body2">{entry.from} → {entry.to}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: .2, whiteSpace: "pre-wrap" }}>{entry.text}</Typography></Box>)}
      </Stack>
    </Paper>
  </Stack>;
}

function BriefPage({ job, project, online, onAnswer }: { job: Job; project: Project; online: boolean; onAnswer: (answer: string) => void }) {
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!answer.trim()) { setError(true); input.current?.focus(); return; }
    if (online) onAnswer(answer.trim());
  }
  return <Stack spacing={2}>
    <Heading title="Chốt đầu bài">{project.name} · #{job.id}</Heading>
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" component="h2">{job.title}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{job.criterion}</Typography>
    </Paper>
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Stack component="form" id="brief-form" spacing={2} noValidate onSubmit={submit}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}><ChatBubbleOutline color="primary" /><Typography sx={{ fontWeight: 700 }}>{briefQuestion}</Typography></Stack>
        <TextField label="Trả lời BA" id="brief-answer" multiline minRows={3} maxRows={10} inputRef={input}
          value={answer} onChange={event => { setAnswer(event.target.value); setError(false); }}
          error={error} helperText={error ? "Nhập câu trả lời trước khi gửi." : undefined} slotProps={{ htmlInput: { maxLength: 500 } }} />
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          <Button href={"#job/" + job.id}>Về việc</Button>
          <Button variant="contained" type="submit" form="brief-form" disabled={!online}>Chốt và giao Dev</Button>
        </Stack>
      </Stack>
    </Paper>
  </Stack>;
}

function Review({ job, project, online, approve, fix }: { job: Job; project: Project; online: boolean; approve: () => void; fix: () => void }) {
  const pending = job.phase === "approval";
  function download() {
    const data = { mota: "Biên bản mô phỏng", project: project.name, baiToan: job.title, phienBan: job.version, tieuChi: job.criterion, phanVai: job.roles, lichSu: job.entries };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const file = document.createElement("a");
    file.href = url;
    file.download = "ban-giao-mau-" + job.id + ".json";
    file.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  return <Stack spacing={2}>
    <Heading title={pending ? "Duyệt bản bàn giao" : "Bản đã bàn giao"}>{project.name} · #{job.id}</Heading>
    <Paper variant="outlined" sx={{ p: 2.25 }}>
      <Stack spacing={1.25}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
          <Typography component="h2" variant="h6">Bản v{job.version}</Typography><Status phase={job.phase} />
        </Stack>
        <Typography>{job.title}</Typography>
        <Typography variant="body2" color="text.secondary">Dev · {job.roles.dev} → QA · {job.roles.qa}</Typography>
      </Stack>
    </Paper>
    <Paper variant="outlined" sx={{ p: 2.25 }}>
      <Stack spacing={1.75}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
          <Typography component="h2" variant="h6">Kết quả QA</Typography><Chip icon={<TaskAlt />} label="2/2 đạt" color="success" size="small" variant="outlined" />
        </Stack>
        <Box><Typography sx={{ fontWeight: 700 }} variant="body2">AC-01 · Nghiệp vụ</Typography>
          <Typography variant="body2" color="text.secondary">{job.criterion || "Kết quả đáp ứng bài toán."}</Typography></Box>
        <Divider />
        <Box><Typography sx={{ fontWeight: 700 }} variant="body2">AC-02 · Trên điện thoại</Typography>
          <Typography variant="body2" color="text.secondary">Thao tác chính hoạt động ở chiều rộng 360 px.</Typography></Box>
        <Typography variant="body2" color="text.secondary">Bằng chứng mô phỏng trên bản v{job.version}.</Typography>
      </Stack>
    </Paper>
    <Stack direction="row" sx={{ columnGap: 1, rowGap: 1, flexWrap: "wrap", position: "sticky", bottom: 0, bgcolor: "background.default", py: 1 }}>
      <Button href={"#job/" + job.id}>Về việc</Button>
      {pending
        ? <><Button disabled={!online} variant="outlined" data-action="fix" onClick={fix}>Yêu cầu sửa</Button>
          <Button disabled={!online} variant="contained" data-action="approve" onClick={approve} sx={{ flexGrow: 1 }}>Duyệt v{job.version}</Button></>
        : <Button variant="contained" data-action="download" onClick={download}>Tải biên bản mẫu</Button>}
    </Stack>
  </Stack>;
}

export default function App() {
  const [state, setState] = useState(readState);
  const [route, setRoute] = useState(currentPage);
  const [online, setOnline] = useState(() => navigator.onLine);
  const [draft, setDraft] = useState(emptyDraft);
  const [dialog, setDialog] = useState<"fix" | "stop" | null>(null);
  const [reason, setReason] = useState("");
  const [dialogError, setDialogError] = useState(false);
  const routeChanged = useRef(false);
  const [page, id] = route;
  const job = state.jobs.find(item => item.id === id);
  const project = state.projects.find(item => item.id === (job?.project ?? state.project)) ?? state.projects[0];
  const waiting = state.jobs.filter(item => requiresAttention(item.phase));
  const formRoute = ["new", "project", "brief", "review"].includes(page);
  const current = page === "inbox" ? "inbox" : page === "agents" ? "agents" : "jobs";

  useEffect(() => {
    function handleRoute() { routeChanged.current = true; setRoute(currentPage()); setDialog(null); }
    function handleNetwork() { setOnline(navigator.onLine); }
    window.addEventListener("hashchange", handleRoute);
    window.addEventListener("online", handleNetwork);
    window.addEventListener("offline", handleNetwork);
    return () => {
      window.removeEventListener("hashchange", handleRoute);
      window.removeEventListener("online", handleNetwork);
      window.removeEventListener("offline", handleNetwork);
    };
  }, []);

  useEffect(() => {
    storeState(state);
    const due = Math.min(...state.jobs.filter(item => item.due > 0).map(item => item.due));
    if (!Number.isFinite(due)) return;
    const timer = window.setTimeout(() => setState(previous => progress(previous, Date.now())), Math.max(0, due - Date.now()));
    return () => clearTimeout(timer);
  }, [state]);

  useLayoutEffect(() => {
    if (routeChanged.current) {
      window.scrollTo(0, 0);
      document.getElementById("page-title")?.focus({ preventScroll: true });
      routeChanged.current = false;
    }
  }, [route]);

  function replaceJob(next: Job) {
    setState(previous => ({ ...previous, project: next.project, jobs: previous.jobs.map(item => item.id === next.id ? next : item) }));
    location.hash = "job/" + next.id;
  }

  function sendBrief(brief: Brief, previous?: Job) {
    if (!online) return;
    setState(createJob(state, brief, project.id, previous));
    setDraft(emptyDraft);
    location.hash = "job/" + state.next;
  }

  function showDialog(action: "fix" | "stop") { setReason(""); setDialogError(false); setDialog(action); }
  function confirm(event: FormEvent) {
    event.preventDefault();
    if (!job || !online) return;
    if (dialog === "fix" && job.phase === "approval") {
      if (!reason.trim()) { setDialogError(true); return; }
      replaceJob(fixJob(job, reason.trim()));
    } else if (dialog === "stop") replaceJob(stopJob(job));
    setDialog(null);
  }

  let content: ReactNode;
  if (page === "jobs") content = <Jobs state={state} project={project} choose={value => setState({ ...state, project: value })} />;
  else if (page === "project") content = <NewProject projects={state.projects} online={online} onCreate={created => {
    setState({ ...state, projects: [...state.projects, created], project: created.id });
    setDraft(emptyDraft);
    location.hash = "new";
  }} />;
  else if (page === "new") content = <JobForm project={project} draft={draft} update={setDraft} onSubmit={sendBrief} online={online} />;
  else if (page === "inbox") content = <Stack spacing={2}><Heading title="Hộp chờ">Các việc đang cần quyết định của bạn.</Heading>
    {waiting.length ? <JobList jobs={waiting} projects={state.projects} showProject /> : <Alert severity="success">Bạn đã xử lý hết các mục đang chờ.</Alert>}</Stack>;
  else if (page === "agents") content = <Stack spacing={2}><Heading title="Agent">Hai CLI có thể được phân vai trong bản mô phỏng.</Heading>
    {providers.map(provider => <Paper key={provider} variant="outlined" sx={{ p: 2 }}>
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
        <Typography variant="h6" component="h2">{provider}</Typography><Chip size="small" label="BA · Dev · QA" />
      </Stack></Paper>)}</Stack>;
  else if (!job) content = <Stack spacing={2}><Heading title="Không tìm thấy công việc">Mở lại việc từ danh sách trong tab này.</Heading><Button href="#jobs">Về công việc</Button></Stack>;
  else if (page === "brief" && job.phase === "brief") content = <BriefPage job={job} project={project} online={online} onAnswer={answer => replaceJob(answerBrief(job, answer))} />;
  else if (page === "review" && (job.phase === "approval" || job.phase === "done")) content = <Review job={job} project={project} online={online}
    approve={() => { if (online) replaceJob(approveJob(job)); }} fix={() => showDialog("fix")} />;
  else content = <JobDetail job={job} project={project} online={online} dialog={() => showDialog("stop")} redo={() => sendBrief(job, job)} />;

  return <Box sx={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
    <Button href="#screen" onClick={event => { event.preventDefault(); document.getElementById("page-title")?.focus(); }}
      sx={{ position: "absolute", zIndex: 5, top: 8, left: 8, "&:not(:focus)": { clipPath: "inset(100%)" } }}>
      Đến nội dung chính
    </Button>
    <AppBar component="header" position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: "divider", zIndex: 3 }}>
      <Toolbar sx={{ minHeight: "64px !important", gap: { xs: 1, sm: 1.5 }, flexWrap: "wrap", py: .5 }}>
        <IconButton aria-label="Về Server Hub" href="/" size="small"><ArrowBack /></IconButton>
        <Typography variant="subtitle1" sx={{ flexGrow: 1 }}>Điều phối agent</Typography>
        <Chip label="Mô phỏng" size="small" color="info" variant="outlined" />
      </Toolbar>
    </AppBar>
    <Box sx={{ display: { xs: "block", md: "flex" }, flex: 1 }}>
      <Box sx={{ flex: 1, ml: { md: "232px" }, minWidth: 0 }}>
        <Box component="main" id="screen" tabIndex={-1} sx={{
          maxWidth: 900, mx: "auto", px: { xs: 2, sm: 3, md: 4 }, pt: { xs: 2.25, md: 4 }, pb: "max(20px, env(safe-area-inset-bottom))",
        }}>
          {!online && <Alert severity="warning" id="network" role="status" sx={{ mb: 2 }}>Đang ngoại tuyến. Thông tin đang nhập được giữ trong tab.</Alert>}
          {content}
        </Box>
      </Box>
    </Box>
    {formRoute ? <Box sx={{ display: { xs: "none", md: "block" } }}><WorkspaceNavigation current={current} waiting={waiting.length} /></Box> :
      <WorkspaceNavigation current={current} waiting={waiting.length} />}
    <Dialog open={!!dialog} onClose={() => setDialog(null)} aria-labelledby="decision-title" fullWidth maxWidth="xs"
      slotProps={{ paper: { id: "decision" } }}>
      <Box component="form" noValidate onSubmit={confirm}>
        <DialogTitle id="decision-title">{dialog === "fix" ? `Yêu cầu sửa bản v${job?.version}` : "Dừng công việc?"}</DialogTitle>
        <DialogContent>
          {dialog === "fix"
            ? <TextField fullWidth autoFocus multiline minRows={3} label="Lý do yêu cầu sửa" id="reason" value={reason}
              error={dialogError} helperText={dialogError ? "Nhập lý do để tiếp tục." : undefined}
              slotProps={{ inputLabel: { shrink: true }, htmlInput: { maxLength: 500 } }}
              onChange={event => { setReason(event.target.value); setDialogError(false); }} sx={{ mt: .75 }} />
            : <Typography variant="body2">Các bước tiếp theo sẽ dừng. Lịch sử đã ghi vẫn mở được.</Typography>}
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2 }}>
          <Button autoFocus={dialog === "stop"} onClick={() => setDialog(null)}>Quay lại</Button>
          <Button variant="contained" color={dialog === "stop" ? "error" : "primary"} id="confirm-decision" type="submit" disabled={!online}>
            {dialog === "fix" ? "Gửi yêu cầu sửa" : "Xác nhận dừng"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  </Box>;
}
