import { useLayoutEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  Accordion, AccordionDetails, AccordionSummary, Alert, Box, Button, Chip, Divider,
  FormControl, FormControlLabel, FormLabel, Paper, Radio, RadioGroup,
  Stack, Step, StepLabel, Stepper, TextField, Typography,
} from "@mui/material";
import ExpandMore from "@mui/icons-material/ExpandMore";
import ArrowForward from "@mui/icons-material/ArrowForward";
import { defaultRoles, providers, roleKeys, roleNames } from "./model";
import type { Brief, Handover, Project, Start } from "./model";

export type Draft = Brief & { manualChoice: boolean };
export const emptyDraft: Draft = { title: "", criterion: "", start: "talk", handover: "manual", manualChoice: false, roles: defaultRoles };
type Choice<T extends string> = { value: T; title: string; description: string };

const starts: Choice<Start>[] = [
  { value: "talk", title: "Trao đổi với BA trước", description: "Bạn chốt đầu bài trước khi Dev làm." },
  { value: "auto", title: "Giao trọn quy trình", description: "BA tự chốt rồi giao cho Dev." },
];
const handovers: Choice<Handover>[] = [
  { value: "manual", title: "Tôi duyệt kết quả", description: "Gửi bản đã kiểm vào Hộp chờ." },
  { value: "auto", title: "Tự bàn giao", description: "Bàn giao ngay bản đã được QA kiểm." },
];

function Options<T extends string>({ name, label, options, value, select }: {
  name: string; label: string; options: Choice<T>[]; value: T; select: (value: T) => void;
}) {
  return (
    <FormControl component="fieldset" fullWidth>
      <FormLabel component="legend" id={name + "-label"} sx={{ typography: "subtitle1", color: "text.primary", mb: 1 }}>{label}</FormLabel>
      <RadioGroup aria-labelledby={name + "-label"} name={name} value={value} onChange={(_, option) => select(option as T)}>
        <Paper variant="outlined" sx={{ overflow: "clip" }}>
          {options.map((item, index) => (
            <Box key={item.value}>
              {index > 0 && <Divider />}
              <FormControlLabel
                value={item.value}
                onClick={() => { if (item.value === value) select(item.value); }}
                control={<Radio size="small" slotProps={{ input: { "aria-describedby": name + "-" + item.value + "-description" } }} />}
                label={
                  <Box>
                    <Typography component="span" variant="body2" sx={{ display: "block", fontWeight: 700 }}>{item.title}</Typography>
                    <Typography component="span" variant="body2" color="text.secondary" sx={{ display: "block" }} id={name + "-" + item.value + "-description"}>{item.description}</Typography>
                  </Box>
                }
                sx={{
                  display: "flex", m: 0, py: 1.15, px: 1,
                  minHeight: 58, alignItems: "center",
                  bgcolor: value === item.value ? "primary.light" : "background.paper",
                  "&:has(input:focus-visible)": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: "-3px" },
                }}
              />
            </Box>
          ))}
        </Paper>
      </RadioGroup>
    </FormControl>
  );
}

export default function JobForm({ project, draft, update, onSubmit, online }: {
  project: Project; draft: Draft; update: (draft: Draft) => void; onSubmit: (brief: Brief) => void; online: boolean;
}) {
  const [step, setStep] = useState(0);
  const [invalid, setInvalid] = useState(false);
  const titleField = useRef<HTMLInputElement>(null);
  const stepTitle = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const steps = ["Bài toán", "Cách thực hiện"];
  const sameProvider = roleKeys.every(role => draft.roles[role] === draft.roles.ba);
  const defaultAssignment = roleKeys.every(role => draft.roles[role] === defaultRoles[role]);
  const assignment = defaultAssignment ? "mixed" : sameProvider ? draft.roles.ba : "custom";

  useLayoutEffect(() => {
    if (moveFocus.current) {
      stepTitle.current?.focus();
      moveFocus.current = false;
    }
  }, [step]);

  function changeStep(value: number) {
    moveFocus.current = true;
    setStep(value);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!draft.title.trim()) {
      setInvalid(true);
      if (step !== 0) setStep(0);
      else titleField.current?.focus();
      return;
    }
    if (step === 0) {
      changeStep(1);
      return;
    }
    if (online) onSubmit({ title: draft.title.trim(), criterion: draft.criterion.trim(), start: draft.start, handover: draft.handover, roles: draft.roles });
  }

  return (
    <Box component="form" id="new-form" noValidate onSubmit={submit}>
      <Stack spacing={2.25}>
        <Box>
          <Typography component="h1" variant="h4" id="page-title" tabIndex={-1}>Giao bài toán</Typography>
          <Typography color="text.secondary" variant="body2" sx={{ mt: .65 }}>Project · {project.name}</Typography>
        </Box>
        <Stepper activeStep={step} aria-label="Tiến độ giao việc" sx={{ py: .5, "& .MuiStepLabel-label": { fontWeight: 650 } }}>
          {steps.map((label, index) => (
            <Step key={label} {...(index === step && { "aria-current": "step" })}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        {step === 0 ? (
          <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
            <Stack spacing={2.25}>
              <Typography component="h2" variant="h6" tabIndex={-1} ref={stepTitle}>Bạn muốn agent làm gì?</Typography>
              <TextField id="problem" label="Bài toán" placeholder="Ví dụ: Giữ bộ lọc trạng thái khi tải lại trang."
                required multiline minRows={3} maxRows={12} inputRef={titleField} value={draft.title}
                error={invalid} helperText={invalid ? "Nhập bài toán để tiếp tục." : "Mô tả kết quả bạn muốn thấy."}
                slotProps={{ inputLabel: { shrink: true }, htmlInput: { maxLength: 2000 } }}
                onChange={event => { setInvalid(false); update({ ...draft, title: event.target.value }); }} />
              <TextField id="criterion" label="Tiêu chí hoàn thành (tùy chọn)" value={draft.criterion}
                placeholder="Ví dụ: Bộ lọc vẫn giữ đúng sau khi tải lại."
                slotProps={{ inputLabel: { shrink: true }, htmlInput: { maxLength: 300 } }}
                onChange={event => update({ ...draft, criterion: event.target.value })} />
            </Stack>
          </Paper>
        ) : (
          <Stack spacing={2}>
            <Typography component="h2" variant="h6" tabIndex={-1} ref={stepTitle}>Khi nào cần bạn tham gia?</Typography>
            <Box sx={{ display: "grid", alignItems: "start", gap: 2, gridTemplateColumns: { xs: "minmax(0,1fr)", md: "repeat(2,minmax(0,1fr))" } }}>
              <Options name="start" label="Trước khi Dev bắt đầu" options={starts} value={draft.start} select={start => {
                update({ ...draft, start, handover: draft.manualChoice ? draft.handover : start === "talk" ? "manual" : "auto" });
              }} />
              <Options name="handover" label="Khi QA đạt" options={handovers} value={draft.handover}
                select={handover => update({ ...draft, handover, manualChoice: true })} />
            </Box>
            <Accordion disableGutters variant="outlined" slotProps={{ transition: { timeout: 0 } }}
              sx={{ borderRadius: "14px !important", "&:before": { display: "none" } }}>
              <AccordionSummary expandIcon={<ExpandMore />} id="assign-roles" aria-controls="roles-panel"
                sx={{ minHeight: 48, px: 2 }}>
                <Stack spacing={.35}>
                  <Typography sx={{ fontWeight: 700 }} variant="body2">Phân vai agent</Typography>
                  <Stack direction="row" sx={{ columnGap: .75, rowGap: .5, flexWrap: 'wrap' }}>
                    {roleKeys.map(role => <Chip key={role} size="small" label={roleNames[role] + " · " + draft.roles[role]} />)}
                  </Stack>
                </Stack>
              </AccordionSummary>
              <AccordionDetails>
                <Stack spacing={2}>
                  <TextField select fullWidth id="agent-preset" label="Cấu hình phân vai" value={assignment}
                    slotProps={{ select: { native: true } }} onChange={event => {
                    const value = event.target.value;
                    const provider = providers.find(item => item === value);
                    if (value === "mixed") update({ ...draft, roles: defaultRoles });
                    else if (provider) update({ ...draft, roles: { ba: provider, dev: provider, qa: provider } });
                  }}>
                    <option value="mixed">Phối hợp Codex và Claude</option>
                    {providers.map(provider => <option key={provider} value={provider}>{provider} cho cả ba vai</option>)}
                    {assignment === "custom" && <option value="custom" disabled>Tùy chỉnh theo vai</option>}
                  </TextField>
                  <Stack spacing={1.5} direction={{ xs: "column", sm: "row" }}>
                    {roleKeys.map(role => (
                      <TextField key={role} select fullWidth id={"role-" + role} label={roleNames[role]}
                        slotProps={{ select: { native: true } }}
                        value={draft.roles[role]} onChange={event => {
                          const provider = providers.find(item => item === event.target.value);
                          if (provider) update({ ...draft, roles: { ...draft.roles, [role]: provider } });
                        }}>
                        {providers.map(provider => <option key={provider} value={provider}>{provider}</option>)}
                      </TextField>
                    ))}
                  </Stack>
                </Stack>
              </AccordionDetails>
            </Accordion>
            <Alert severity="info" variant="outlined" sx={{ bgcolor: "background.paper" }}>
              {draft.start === "talk" ? "Bạn chốt đầu bài trong Hộp chờ. " : "Agent tự chuyển đầu bài cho Dev. "}
              {draft.handover === "manual" ? "Bạn duyệt thêm một lần sau QA." : "QA đạt thì hệ thống tự bàn giao."}
            </Alert>
          </Stack>
        )}
        <Box sx={{ position: "sticky", bottom: 0, zIndex: 1, pt: 1, pb: "max(8px, env(safe-area-inset-bottom))", bgcolor: "background.default" }}>
          <Stack direction="row" spacing={1}>
            {step === 0
              ? <Button href="#jobs" variant="outlined">Hủy</Button>
              : <Button type="button" variant="outlined" onClick={() => changeStep(0)}>Quay lại</Button>}
            <Button id={step === 0 ? "go-options" : "submit-job"} type="submit" variant="contained"
              endIcon={<ArrowForward />} disabled={step === 1 && !online} sx={{ flex: 1 }}>
              {step === 0 ? "Tiếp tục" : "Giao việc"}
            </Button>
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}
