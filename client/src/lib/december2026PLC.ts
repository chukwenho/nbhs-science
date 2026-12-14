import type { PLCSession, Resource } from "./plcData";
import paths from "./december2026Resources.json";

const asset = (filename: string) =>
  import.meta.env.BASE_URL === "/nbhs-science/"
    ? `assets/plc/${filename}`
    : paths[filename as keyof typeof paths];

const protocolAsset = (filename: string, storagePath: string) =>
  import.meta.env.BASE_URL === "/nbhs-science/"
    ? `assets/plc/${filename}`
    : storagePath;

const lessonTool: Resource = {
  title: "Lesson Internalization Tool (2026–27)",
  description:
    "Connect learning criteria, student assets and language demands, anticipated responses, access, feedback, pacing, and after-lesson reflection.",
  url: protocolAsset(
    "LessonInternalizationTool_2026-27.pdf",
    "/manus-storage/LessonInternalizationTool_2026-27_377e44bf.pdf",
  ),
  type: "pdf",
};

const preLesson: Resource = {
  title: "Pre-Lesson Sharing Guide",
  description:
    "Share the teaching and learning focus; colleagues examine the task and anticipated responses before the teacher chooses one feasible change.",
  url: protocolAsset(
    "PLC_Pre_Lesson_Sharing.pdf",
    "/manus-storage/PLC_Pre_Lesson_Sharing_dc352c2e.pdf",
  ),
  type: "pdf",
};

const postLesson: Resource = {
  title: "Post-Lesson Sharing Guide",
  description:
    "What Happened → What Does the Evidence Tell Us → What’s Next. Describe actual student work before choosing a response.",
  url: protocolAsset(
    "PLC_Post_Lesson_Sharing.pdf",
    "/manus-storage/PLC_Post_Lesson_Sharing_1d0305bc.pdf",
  ),
  type: "pdf",
};

const weeklyOverviewPdf: Resource = {
  title: "December 7–11 PLC Weekly Overview (PDF)",
  description:
    "The three-session arc: plan one evidence-linked response, rehearse feedback and a comparable check, then review the follow-up and choose what comes next.",
  url: asset("NBHS_Science_PLC_Weekly_Overview_2026-12-07_to_11.pdf"),
  type: "pdf",
};

const weeklyOverviewDocx: Resource = {
  title: "December 7–11 PLC Weekly Overview (Word)",
  description:
    "Editable weekly overview for the December 7, 8, and 11 PLC sessions.",
  url: asset("NBHS_Science_PLC_Weekly_Overview_2026-12-07_to_11.docx"),
  type: "doc",
};

const completePackage: Resource = {
  title: "December 7, 8 & 11 — Complete PLC Package",
  description:
    "Eleven files organized by session: three editable PowerPoints, three agendas in Word and PDF, and the weekly overview in Word and PDF.",
  url: asset("NBHS_Science_PLC_Complete_Package_Dec7_8_11_2026.zip"),
  type: "archive",
};

const agendaResource = (filename: string, date: "07" | "08" | "11" | "14" | "15" | "18", format: "pdf" | "doc"): Resource => {
  return {
    title: `December ${Number(date)}, 2026 — ${format === "pdf" ? "Printable Agenda (PDF)" : "Editable Agenda (Word)"}`,
    description:
      format === "pdf"
        ? "The provided printable December 2026 PLC agenda with the five timed meeting blocks."
        : "The provided editable December 2026 PLC agenda with the five timed meeting blocks.",
    url: asset(filename),
    type: format === "pdf" ? "pdf" : "doc",
  };
};

const deckResource = (filename: string, title: string): Resource => ({
  title,
  description: "The provided editable six-slide PLC presentation for this session.",
  url: asset(filename),
  type: "slides",
});

const audience = "Grades 9–12 Science Teachers — All Science Courses (OSE + non-OSE)";
const duration = "46 Minutes";
const agendaVersion = "Provided December 2026 agenda in PDF and Word";

export const december2026PLCSessions: PLCSession[] = [
  {
    id: "plc-2026-12-07-plan-next-lesson",
    date: "2026-12-07",
    displayDate: "Monday, December 7, 2026",
    title: "Plan the Next Lesson from Student Evidence",
    subtitle: "Carry Friday’s finding into one focused response.",
    duration,
    audience,
    alignment:
      "Lesson Internalization Tool (2026–27): Every Day Q1–Q2 and After the Lesson, p. 4; Pre-Lesson Sharing.",
    objectives: [
      "Cite a specific response against the criterion and separate an observation from a prediction.",
      "Work the next task as a student and clarify its content objective, language objective, relevance, and observable criterion.",
      "Choose one evidence-linked lesson adjustment that preserves the learning demand and required supports.",
      "Plan a brief individual check, teaching date, evidence date, and later review when the move remains untested.",
    ],
    whatToBring: [
      "Friday’s finding, task, and criterion; bring 3–5 anonymized responses if available.",
      "One upcoming science lesson and its existing notes or materials.",
      "If Friday evidence is missing, aligned recent work; keep the interpretation tentative and label the move untested.",
    ],
    agenda: [
      {
        time: "0:00",
        duration: "4 min",
        activity: "Return to Friday’s finding",
        description:
          "Cite a specific response and what it shows against the criterion. Name what remains uncertain. Distinguish observation from prediction. Without aligned work, plan the check rather than claim a finding.",
        lead: "all",
      },
      {
        time: "4:00",
        duration: "6 min",
        activity: "Work the next task as a student",
        description:
          "Answer the key question and locate the reasoning gap. Clarify content and language objectives, relevance, and one observable criterion. Consider identities, home language, and access barriers. If no exemplar exists, write one for comparison.",
        lead: "all",
      },
      {
        time: "10:00",
        duration: "18 min",
        activity: "Pre-lesson sharing in pairs or triads",
        description:
          "Pairs take two 9-minute turns: context (2), colleague questions (4), teacher decision (3). Triads take three 6-minute turns: 1/3/2. Examine the task, thinking, and supports that preserve demand. Ask questions before advice; the teacher chooses an adjustment or explains why the plan holds.",
        lead: "all",
      },
      {
        time: "28:00",
        duration: "12 min",
        activity: "Plan one response and the check",
        description:
          "Choose re-engagement through a sharper question, data, or model; adjust access with a diagram, frame, glossary, or home-language resource; or extend secure reasoning to a new context. Preserve demand. Name the evidence students revisit, the prompt, and a brief individual check on the same criterion.",
        lead: "all",
      },
      {
        time: "40:00",
        duration: "6 min",
        activity: "Record the next step",
        description:
          "Record one evidence-linked adjustment, the individual check, teaching and evidence dates, and the lesson, task, and criterion to bring Tuesday. If untaught, label the move untested, keep a realistic teaching date, and set a later review; predictions are not results.",
        lead: "all",
      },
    ],
    facilitatorNotes: [
      {
        slide: "Slides 1–6",
        role: "all",
        note:
          "Use the six-slide deck with the provided agenda. Keep the teacher’s decision central, preserve required accommodations, language and home-language supports, models, and lab safety, and keep student work anonymized.",
      },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-07_Plan_Next_Lesson_Professional.pptx"),
    slidesDownloads: [
      {
        label: "December 7 PLC — Editable PowerPoint",
        filename: "2026-12-07_Plan_Next_Lesson_Professional.pptx",
        url: asset("2026-12-07_Plan_Next_Lesson_Professional.pptx"),
        type: "pptx",
      },
    ],
    agendaPdf: {
      label: "December 7 PLC — Printable Agenda",
      filename: "NBHS_Science_PLC_Agenda_2026-12-07.pdf",
      url: asset("NBHS_Science_PLC_Agenda_2026-12-07.pdf"),
      type: "pdf",
    },
    agendaVersion,
    resources: [
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-07.pdf", "07", "pdf"),
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-07.docx", "07", "doc"),
      deckResource(
        "2026-12-07_Plan_Next_Lesson_Professional.pptx",
        "December 7 PLC — Original Editable PowerPoint",
      ),
      lessonTool,
      preLesson,
      weeklyOverviewPdf,
      weeklyOverviewDocx,
      completePackage,
    ],
    sessionInfo: {
      overview:
        "Teachers carry Friday’s finding into one upcoming science lesson. They read a specific response against the criterion, work the next task as a student, and clarify the content, language, and access demands before choosing one focused adjustment.\n\nPre-lesson sharing gives each teacher a chance to test the task and anticipated thinking with colleagues. The teacher chooses the adjustment, keeps required supports, and plans a brief individual check. When aligned evidence is missing, the plan remains a prediction and the move remains untested.",
      whyItMatters:
        "A specific response can guide a useful lesson change when the criterion and uncertainty are visible. Working the task first helps keep the scientific reasoning with students.",
      learningArc:
        "December 7 plans one evidence-linked response and individual check → December 8 rehearses feedback, revision, and a comparable check → December 11 reviews the follow-up evidence and chooses what comes next.",
      teacherTakeaways: [
        "One supported finding or a clearly labeled evidence gap.",
        "An annotated task and observable criterion.",
        "One chosen lesson adjustment that preserves demand.",
        "A dated individual check and later review plan when needed.",
      ],
    },
  },
  {
    id: "plc-2026-12-08-rehearse-feedback",
    date: "2026-12-08",
    displayDate: "Tuesday, December 8, 2026",
    title: "Rehearse Feedback and Plan the Learning Check",
    subtitle: "Make the student action after feedback clear.",
    duration,
    audience,
    alignment:
      "Lesson Internalization Tool (2026–27): Every Day Q1 and Q3–Q4; Pre-Lesson Sharing and feedback-to-revision planning.",
    objectives: [
      "Return to Monday’s same lesson, adjustment, objectives, task, and criterion.",
      "Identify the reasoning gap in actual work or a clearly labeled anticipated response.",
      "Rehearse one prompt that names the gap, points to evidence, and names the student action.",
      "Plan a revision and a new comparable individual check while retaining required supports and recording an honest review plan.",
    ],
    whatToBring: [
      "Monday’s lesson, task, criterion, and selected adjustment.",
      "One actual response or one clearly labeled anticipated response.",
      "Existing lesson notes; keep the instructional focus unchanged.",
    ],
    agenda: [
      {
        time: "0:00",
        duration: "4 min",
        activity: "Return to Monday’s focus",
        description:
          "Revisit the same lesson, adjustment, content and language objectives, task, and criterion. Use actual work if taught. If untaught, label the move untested and distinguish actual work from anticipated responses. Keep the focus unchanged.",
        lead: "all",
      },
      {
        time: "4:00",
        duration: "6 min",
        activity: "Locate the reasoning gap",
        description:
          "Use one actual or clearly labeled anticipated response. Name what is missing against the criterion; point to the text, data, model, or step to revisit. Specify the student’s next action, not just ‘explain more.’ A practice response is not a result.",
        lead: "all",
      },
      {
        time: "10:00",
        duration: "18 min",
        activity: "Rehearse the feedback move",
        description:
          "Pairs take two 9-minute turns: context (2), rehearsal (4), refinement (3). Triads take three 6-minute turns: 1/3/2. A partner plays the student honestly: partial, mistaken, or thin. Rehearse ‘name the gap, point to evidence, name the action’; refine one thing—wording, wait time, evidence, or follow-up.",
        lead: "all",
      },
      {
        time: "28:00",
        duration: "12 min",
        activity: "Plan revision and a new check",
        description:
          "Plan revision of the initial response after feedback, then a new comparable individual task on the same criterion. Revision shows feedback use; the new check shows application, not just correction. Use new text, data, or context as appropriate, with no further corrective prompt. Protect thinking time and required supports.",
        lead: "all",
      },
      {
        time: "40:00",
        duration: "6 min",
        activity: "Prepare Friday’s evidence",
        description:
          "Record realistic teaching and review dates. Choose 3–5 anonymized new-check responses across a range, linked by anonymous ID to initial responses and revisions if completed. Record supports and prompts actually used and uncertainty. If untaught, keep the move untested and schedule a later review.",
        lead: "all",
      },
    ],
    facilitatorNotes: [
      {
        slide: "Slides 1–6",
        role: "all",
        note:
          "Use the six-slide deck with the provided agenda. Keep the same instructional focus, rehearse the student action after feedback, retain required accommodations and language supports, and keep all work anonymous.",
      },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-08_Rehearse_Feedback_Professional.pptx"),
    slidesDownloads: [
      {
        label: "December 8 PLC — Editable PowerPoint",
        filename: "2026-12-08_Rehearse_Feedback_Professional.pptx",
        url: asset("2026-12-08_Rehearse_Feedback_Professional.pptx"),
        type: "pptx",
      },
    ],
    agendaPdf: {
      label: "December 8 PLC — Printable Agenda",
      filename: "NBHS_Science_PLC_Agenda_2026-12-08.pdf",
      url: asset("NBHS_Science_PLC_Agenda_2026-12-08.pdf"),
      type: "pdf",
    },
    agendaVersion,
    resources: [
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-08.pdf", "08", "pdf"),
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-08.docx", "08", "doc"),
      deckResource(
        "2026-12-08_Rehearse_Feedback_Professional.pptx",
        "December 8 PLC — Original Editable PowerPoint",
      ),
      lessonTool,
      preLesson,
      weeklyOverviewPdf,
      weeklyOverviewDocx,
      completePackage,
    ],
    sessionInfo: {
      overview:
        "Teachers return to Monday’s same lesson, adjustment, task, and criterion. They locate a reasoning gap in actual work or in a clearly labeled anticipated response, then rehearse feedback that points to evidence and names the student’s next action.\n\nThe session plans revision of the initial response and a new comparable individual check on the same criterion. Required accommodations, language and home-language supports, models, safety, and thinking time remain in place. Preparation is not implementation, so an untaught move stays untested and receives a later review date.",
      whyItMatters:
        "Feedback has a clear purpose when the student can act on a named gap and revisit evidence. A new comparable check separates feedback use from application of the same reasoning.",
      learningArc:
        "December 7 plans one evidence-linked response and individual check → December 8 rehearses the feedback-to-revision routine and new comparable check → December 11 reviews initial work, revision, and application evidence.",
      teacherTakeaways: [
        "One identified reasoning gap and student next action.",
        "One rehearsed feedback prompt.",
        "A planned revision and new comparable individual task.",
        "An evidence plan that keeps actual, anticipated, and untested distinctions clear.",
      ],
    },
  },
  {
    id: "plc-2026-12-11-review-follow-up",
    date: "2026-12-11",
    displayDate: "Friday, December 11, 2026",
    title: "Review the Follow-Up and Choose What Comes Next",
    subtitle: "Compare what students showed before deciding what to change.",
    duration,
    audience,
    alignment:
      "Lesson Internalization Tool (2026–27), p. 4: After the Lesson—Reflection and Forward Planning; Post-Lesson Sharing.",
    objectives: [
      "Name the actual lesson, teaching date, task, criterion, supports, and prompts used.",
      "Read initial responses, revisions, and new individual checks separately against the same criterion.",
      "Separate observation from inference, identify one limitation or unanswered question, and avoid class-wide or causal claims.",
      "Choose one next task and follow-up check with a teaching date and review date.",
    ],
    whatToBring: [
      "The criterion and task from the December 7–8 plan.",
      "Three to five linked anonymized responses, including revisions and new comparable individual checks when completed.",
      "Notes on supports and prompts actually used and the teaching date.",
    ],
    agenda: [
      {
        time: "0:00",
        duration: "4 min",
        activity: "Name what was taught",
        description:
          "Name the actual lesson, teaching date, task, criterion, and supports or prompts. State whether the planned move was used. Describe instruction rather than preparation; if untaught, label the move untested.",
        lead: "all",
      },
      {
        time: "4:00",
        duration: "6 min",
        activity: "Read the evidence first",
        description:
          "Read silently against the same criterion. Separate initial response, revision for feedback use, and new individual check for application. Mark a strength, remaining gap, and unanswered question. Participation is context, not mastery; a small sample is not classwide or causal proof.",
        lead: "all",
      },
      {
        time: "10:00",
        duration: "18 min",
        activity: "Post-lesson sharing",
        description:
          "Pairs take two 9-minute turns: actual context (2), evidence and questions (4), teacher decision (3). Triads take three 6-minute turns: 1/3/2. Cite responses against the criterion, prior instruction, prompts, and supports. Separate observation from inference and name uncertainty. Evidence comes before advice; the teacher decides.",
        lead: "all",
      },
      {
        time: "28:00",
        duration: "12 min",
        activity: "Choose what comes next",
        description:
          "Retain provisionally when the new check shows target reasoning and keep checking beyond the sample. Refine a remaining gap without lowering demand, or extend secure reasoning into a new context. Record one next task, the same criterion, and a follow-up check. If evidence is missing, use actual recent work and keep the planned move’s effect untested.",
        lead: "all",
      },
      {
        time: "40:00",
        duration: "6 min",
        activity: "Record the finding and the revisit",
        description:
          "In existing notes, cite a response, what it shows, and one limitation or open question. Record the next action, teaching date, follow-up check, and review date. If untaught or incomplete, keep realistic teaching and later review dates; do not invent a result.",
        lead: "all",
      },
    ],
    facilitatorNotes: [
      {
        slide: "Slides 1–6",
        role: "all",
        note:
          "Use the six-slide deck with the provided agenda. Read actual work before advice, distinguish revision from new-check application, retain required supports, and keep findings limited to the available anonymized sample.",
      },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-11_Review_Follow_Up_Professional.pptx"),
    slidesDownloads: [
      {
        label: "December 11 PLC — Editable PowerPoint",
        filename: "2026-12-11_Review_Follow_Up_Professional.pptx",
        url: asset("2026-12-11_Review_Follow_Up_Professional.pptx"),
        type: "pptx",
      },
    ],
    agendaPdf: {
      label: "December 11 PLC — Printable Agenda",
      filename: "NBHS_Science_PLC_Agenda_2026-12-11.pdf",
      url: asset("NBHS_Science_PLC_Agenda_2026-12-11.pdf"),
      type: "pdf",
    },
    agendaVersion,
    resources: [
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-11.pdf", "11", "pdf"),
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-11.docx", "11", "doc"),
      deckResource(
        "2026-12-11_Review_Follow_Up_Professional.pptx",
        "December 11 PLC — Original Editable PowerPoint",
      ),
      lessonTool,
      postLesson,
      weeklyOverviewPdf,
      weeklyOverviewDocx,
      completePackage,
    ],
    sessionInfo: {
      overview:
        "Teachers name what was actually taught and read the evidence against the same criterion. Initial responses, revisions, and new comparable individual checks remain separate so feedback use is not confused with application. Each interpretation cites a response and identifies a remaining gap or unanswered question.\n\nPost-lesson sharing moves from actual context to evidence and then to the teacher’s decision. The next task keeps the criterion and learning demand in view. When evidence is missing or the planned move was not used, the effect remains untested and the follow-up receives a realistic review date.",
      whyItMatters:
        "Separating the response types makes the instructional decision more precise. A supported finding with a stated limitation is more useful than a broad claim from participation or a small sample.",
      learningArc:
        "December 7 plans one evidence-linked response and individual check → December 8 rehearses feedback, revision, and a comparable check → December 11 reviews what was taught and what the separate samples show before choosing the next action.",
      teacherTakeaways: [
        "An actual context and supported finding.",
        "A marked strength, remaining gap, and unanswered question.",
        "One next instructional action that preserves the criterion.",
        "A follow-up check, teaching date, limitation, and review date.",
      ],
    },
  },
  {
    id: "plc-2026-12-14-plan-one-question",
    date: "2026-12-14",
    displayDate: "Monday, December 14, 2026",
    title: "Plan One Question That Gets Students Explaining",
    subtitle: "Use Friday’s student work to plan a better discussion.",
    duration,
    audience,
    alignment:
      "Lesson Internalization Tool (2026–27): Every Day Q1–Q3—content and language objectives, relevance, evidence of mastery, student knowledge and access, and the key thinking moment; Pre-Lesson Sharing.",
    objectives: [
      "Use December 11’s finding to name one idea students still need to explain, or name the evidence gap.",
      "Try one discussion question as a student and define a clear success criterion for the science explanation.",
      "Plan Think → Share → Write so every student has protected thinking time and gives an individual explanation.",
      "Choose one change, retain required supports, and record the individual check, teaching date, and evidence-review date.",
    ],
    whatToBring: [
      "December 11’s finding and 3–5 anonymous responses if available.",
      "One upcoming science lesson with its text, data, or model.",
      "Existing lesson notes; without aligned work, plan the question to check rather than claim a finding.",
    ],
    agenda: [
      {
        time: "0:00",
        duration: "4 min",
        activity: "Return to Friday’s finding",
        description:
          "Point to one response and what it shows. Name one idea students still need to explain. Keep the same lesson focus and criterion. Without aligned work, plan the question to check rather than claim a finding.",
        lead: "all",
      },
      {
        time: "4:00",
        duration: "6 min",
        activity: "Try the question as a student",
        description:
          "Answer it yourself using the lesson’s text, data, or model. Name what a strong explanation must include, then check the science goal and the language students need. If no exemplar exists, write one.",
        lead: "all",
      },
      {
        time: "10:00",
        duration: "18 min",
        activity: "Share and improve the question",
        description:
          "Pairs: two 9-minute turns—context (2), questions (4), teacher decision (3). Triads: three 6-minute turns—1/3/2. Partners ask where students may get stuck and what support preserves the thinking. The teacher chooses one change or explains why the plan holds.",
        lead: "all",
      },
      {
        time: "28:00",
        duration: "12 min",
        activity: "Plan Think → Share → Write",
        description:
          "Give every student quiet thinking time first, then a partner explanation, then an individual written response. Name the evidence students revisit and the listening prompt you will use. Required accommodations and language supports stay in place.",
        lead: "all",
      },
      {
        time: "40:00",
        duration: "6 min",
        activity: "Save the plan for Tuesday",
        description:
          "Record the question, success criterion, teaching date, and evidence-review date. Bring the same lesson and notes Tuesday, December 15. If the lesson is not taught before Friday, label the plan untested and set a later review.",
        lead: "all",
      },
    ],
    facilitatorNotes: [
      {
        slide: "Slides 1–6",
        role: "all",
        note:
          "Use the provided deck and PDF agenda. Build on December 11’s finding and keep one lesson, question, and criterion across this cycle. Questions come before advice; the teacher chooses the change. Retain required accommodations, language and home-language supports, models, and lab safety. Protect quiet thinking before sharing and keep work anonymous. Talk is practice, not proof of mastery; look at each student’s written explanation. An untaught plan remains untested and needs a later review date.",
      },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-14_Plan_One_Question_Professional.pptx"),
    slidesDownloads: [
      {
        label: "December 14 PLC — Editable PowerPoint",
        filename: "2026-12-14_Plan_One_Question_Professional.pptx",
        url: asset("2026-12-14_Plan_One_Question_Professional.pptx"),
        type: "pptx",
      },
    ],
    agendaPdf: {
      label: "December 14 PLC — Printable Agenda",
      filename: "NBHS_Science_PLC_Agenda_2026-12-14.pdf",
      url: asset("NBHS_Science_PLC_Agenda_2026-12-14.pdf"),
      type: "pdf",
    },
    agendaVersion: "Provided December 2026 agenda in PDF",
    resources: [
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-14.pdf", "14", "pdf"),
      deckResource(
        "2026-12-14_Plan_One_Question_Professional.pptx",
        "December 14 PLC — Original Editable PowerPoint",
      ),
      lessonTool,
      preLesson,
    ],
    sessionInfo: {
      overview:
        "Teachers use December 11’s student-work finding to plan one question that asks students to explain the science. They keep the lesson focus and criterion, answer the question using the lesson’s text, data, or model, and name what a strong explanation must include. Without aligned work, they plan what to check rather than claim a finding.\n\nPre-lesson sharing helps the teacher choose one change or explain why the plan holds. Think → Share → Write protects quiet thinking, gives students a partner explanation, and ends with each student’s written response. Required accommodations, language and home-language supports, models, and lab safety stay in place. Teachers use existing notes to record the question, criterion, individual check, and dates; an untaught plan stays untested until a later evidence review.",
      whyItMatters:
        "Trying the question first makes the science and language demands visible. Partner talk gives students practice, but participation is not mastery; the individual explanation provides evidence to read against the criterion.",
      learningArc:
        "December 11’s finding → December 14 plans one question and Think → Share → Write → December 15 rehearses the prompt, revision, and new individual check → December 18 reviews the work and chooses the next step. Keep the same lesson, question, and criterion across December 14, 15, and 18.",
      teacherTakeaways: [
        "One discussion question linked to a finding or a clearly stated evidence gap.",
        "A clear success criterion and a strong explanation or exemplar.",
        "A Think → Share → Write plan with an individual check and required supports.",
        "Existing notes with teaching and evidence-review dates, including a later review if untaught.",
      ],
    },
  },
  {
    id: "plc-2026-12-15-practice-discussion-check",
    date: "2026-12-15",
    displayDate: "Tuesday, December 15, 2026",
    title: "Practice the Discussion, Then Check Each Student",
    subtitle: "Make the student’s next action after a prompt clear.",
    duration,
    audience,
    alignment:
      "Lesson Internalization Tool (2026–27): Every Day Q3–Q4—the key thinking moment, anticipated responses, prompts that maintain cognitive lift, supports, pacing, and materials; Pre-Lesson Sharing.",
    objectives: [
      "Keep Monday’s same lesson, question, criterion, and Think → Share → Write plan.",
      "Anticipate a strong response and a partial or mistaken response, then identify the reasoning and evidence to revisit.",
      "Rehearse one prompt that returns the thinking to the student and allows at least five seconds of wait time.",
      "Plan revision for feedback use and a new individual task for application, with required supports and an honest evidence-review plan.",
    ],
    whatToBring: [
      "Monday’s lesson, question, criterion, and Think → Share → Write plan.",
      "Any actual student response since Monday; if untaught, use a clearly labeled anticipated response.",
      "Your planned individual check and existing lesson notes.",
    ],
    agenda: [
      {
        time: "0:00",
        duration: "4 min",
        activity: "Return to Monday’s plan",
        description:
          "Keep the same question, criterion, and Think → Share → Write steps. If the lesson was taught, use an actual student response. If not, say so and work from a clearly labeled anticipated response.",
        lead: "all",
      },
      {
        time: "4:00",
        duration: "6 min",
        activity: "Anticipate two student responses",
        description:
          "Describe one strong response and one partial or mistaken response. Identify the missing reasoning and the evidence, data, text, or model the student should revisit. Do not plan to supply the answer.",
        lead: "all",
      },
      {
        time: "10:00",
        duration: "18 min",
        activity: "Rehearse one teacher prompt",
        description:
          "Pairs: two 9-minute turns—context (2), rehearsal (4), refinement (3). Triads: three 6-minute turns—1/3/2. One partner plays the student. Ask a prompt that sends the student back to evidence, wait at least five seconds, then refine the wording.",
        lead: "all",
      },
      {
        time: "28:00",
        duration: "12 min",
        activity: "Plan the revision and the check",
        description:
          "Students revise their first answer after the discussion, then complete a short new task alone on the same criterion. Keep required accommodations and language supports. Plan what you will look for in each piece.",
        lead: "all",
      },
      {
        time: "40:00",
        duration: "6 min",
        activity: "Prepare Friday’s evidence",
        description:
          "Choose 3–5 anonymous individual responses across a range of understanding. Note the teaching date, supports used, and whether the work is initial, revised, or a new check. Bring the work Friday, December 18, or set a later review.",
        lead: "all",
      },
    ],
    facilitatorNotes: [
      {
        slide: "Slides 1–6",
        role: "all",
        note:
          "Use the provided deck and PDF agenda with Monday’s same lesson, question, and criterion. The teacher chooses the prompt after rehearsal; do not supply the answer. Protect thinking time, including at least five seconds after the prompt, and retain required accommodations, language and home-language supports, models, and lab safety. Revision shows feedback use; the new comparable individual task shows application, with no further corrective prompt and required supports intact. Keep initial, revised, and new-check work separate and anonymous. Participation is not mastery, and an untaught plan remains untested with a later review date.",
      },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-15_Practice_Discussion_and_Check_Professional.pptx"),
    slidesDownloads: [
      {
        label: "December 15 PLC — Editable PowerPoint",
        filename: "2026-12-15_Practice_Discussion_and_Check_Professional.pptx",
        url: asset("2026-12-15_Practice_Discussion_and_Check_Professional.pptx"),
        type: "pptx",
      },
    ],
    agendaPdf: {
      label: "December 15 PLC — Printable Agenda",
      filename: "NBHS_Science_PLC_Agenda_2026-12-15.pdf",
      url: asset("NBHS_Science_PLC_Agenda_2026-12-15.pdf"),
      type: "pdf",
    },
    agendaVersion: "Provided December 2026 agenda in PDF",
    resources: [
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-15.pdf", "15", "pdf"),
      deckResource(
        "2026-12-15_Practice_Discussion_and_Check_Professional.pptx",
        "December 15 PLC — Original Editable PowerPoint",
      ),
      lessonTool,
      preLesson,
    ],
    sessionInfo: {
      overview:
        "Teachers return to Monday’s same lesson, question, criterion, and Think → Share → Write plan. They use actual work when available or a clearly labeled anticipated response when untaught. A strong response and a partial or mistaken response help locate the reasoning gap and the evidence the student should revisit.\n\nPairs or triads rehearse one prompt, let the student act, wait at least five seconds, and refine the wording. Teachers plan revision of the first answer for feedback use and a short new comparable individual task for application of the same reasoning, without another corrective prompt. Required accommodations, language and home-language supports, models, lab safety, and protected thinking time remain. Existing notes identify initial, revised, and new-check work, supports used, and realistic teaching and review dates; an untaught plan stays untested.",
      whyItMatters:
        "A prompt is useful when it points students back to evidence without taking over their reasoning. Revision shows use of discussion or feedback; a new individual task shows application. Keeping both distinct avoids treating participation or a corrected answer as mastery.",
      learningArc:
        "December 11’s finding → December 14 plans one question and Think → Share → Write → December 15 rehearses the prompt, revision, and new individual check → December 18 reviews the work and chooses the next step. Keep the same lesson, question, and criterion across December 14, 15, and 18.",
      teacherTakeaways: [
        "A strong and a partial or mistaken response, with the missing reasoning and evidence to revisit.",
        "One rehearsed teacher prompt with protected wait time.",
        "A revision task and a new comparable individual check on the same criterion, with required supports.",
        "A plan for 3–5 anonymous responses, labeled by work type, with teaching and evidence-review dates.",
      ],
    },
  },
  {
    id: "plc-2026-12-18-review-work-next-step",
    date: "2026-12-18",
    displayDate: "Friday, December 18, 2026",
    title: "Look at Student Work, Then Choose the Next Step",
    subtitle: "Check the explanation, not only who participated.",
    duration,
    audience,
    alignment:
      "Lesson Internalization Tool (2026–27), p. 4: After the Lesson—Reflection and Forward Planning; Post-Lesson Sharing: What Happened, What the Evidence Tells Us, What’s Next.",
    objectives: [
      "Name the actual lesson, question, criterion, teaching date, discussion, and supports used.",
      "Read each response against the same criterion and separate initial work, revision for feedback use, and new-check application.",
      "Cite one response to support a finding, name a remaining gap or uncertainty, and limit claims to the available work.",
      "Choose one next step—keep, change, or extend—and record the next task, individual check, teaching date, review date, and limitation.",
    ],
    whatToBring: [
      "The same lesson, question, and success criterion from December 14–15.",
      "3–5 anonymous individual responses, with initial, revision, and new-check work when available.",
      "Existing notes on the discussion, supports actually used, and teaching dates; if untaught, keep the plan untested and set a later review.",
    ],
    agenda: [
      {
        time: "0:00",
        duration: "4 min",
        activity: "Name what was taught",
        description:
          "State the lesson, question, criterion, and teaching date. Describe the discussion and the supports students used. Name which planned move was actually tried and what changed in the moment.",
        lead: "all",
      },
      {
        time: "4:00",
        duration: "6 min",
        activity: "Read the work first",
        description:
          "Read the same criterion across every response before speaking. Mark one strength and one remaining gap in each. Keep revisions and new-check responses separate; they answer different questions.",
        lead: "all",
      },
      {
        time: "10:00",
        duration: "18 min",
        activity: "What happened → evidence → next",
        description:
          "Pairs: two 9-minute turns—context (2), evidence and questions (4), teacher decision (3). Triads: three 6-minute turns—1/3/2. Cite one response. Name what remains uncertain. Questions come before advice; the teacher who taught decides.",
        lead: "all",
      },
      {
        time: "28:00",
        duration: "12 min",
        activity: "Choose keep, change, or extend",
        description:
          "Keep a routine that supported the reasoning, change one prompt or support for a shared gap, or extend secure reasoning to a new context. Choose one response. Keep grade-level demand and required supports.",
        lead: "all",
      },
      {
        time: "40:00",
        duration: "6 min",
        activity: "Record the next action",
        description:
          "Record the finding, the next task, the brief individual check, and both dates. Note one limitation: how many responses you read and who is not represented. If the lesson was not taught, the move remains untested.",
        lead: "all",
      },
    ],
    facilitatorNotes: [
      {
        slide: "Slides 1–6",
        role: "all",
        note:
          "Use the provided deck and PDF agenda. Read anonymous individual work before advice, using the same lesson, question, and criterion. Separate revision for feedback use from new-check application; participation is context, not proof of mastery. Cite a response, distinguish observation from inference, and do not make class-wide or causal claims from a small sample. The teacher who taught chooses one next step. Preserve grade-level demand, required accommodations, language and home-language supports, models, lab safety, and protected thinking time. If evidence is missing, plan the check rather than claim improvement; an untaught move remains untested with realistic teaching and later review dates, including after the break if needed.",
      },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-18_Review_Work_and_Choose_Next_Step_Professional.pptx"),
    slidesDownloads: [
      {
        label: "December 18 PLC — Editable PowerPoint",
        filename: "2026-12-18_Review_Work_and_Choose_Next_Step_Professional.pptx",
        url: asset("2026-12-18_Review_Work_and_Choose_Next_Step_Professional.pptx"),
        type: "pptx",
      },
    ],
    agendaPdf: {
      label: "December 18 PLC — Printable Agenda",
      filename: "NBHS_Science_PLC_Agenda_2026-12-18.pdf",
      url: asset("NBHS_Science_PLC_Agenda_2026-12-18.pdf"),
      type: "pdf",
    },
    agendaVersion: "Provided December 2026 agenda in PDF",
    resources: [
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-18.pdf", "18", "pdf"),
      deckResource(
        "2026-12-18_Review_Work_and_Choose_Next_Step_Professional.pptx",
        "December 18 PLC — Original Editable PowerPoint",
      ),
      lessonTool,
      postLesson,
    ],
    sessionInfo: {
      overview:
        "Teachers name what was actually taught using the same lesson, question, and criterion from December 14–15. They describe the discussion, supports, and changes in the moment, then read individual work silently before speaking. Initial work, revision for feedback use, and new-check application remain separate so each finding answers the right question.\n\nPost-lesson sharing moves from what happened to evidence and then to the teacher’s decision. Each teacher cites one response, names uncertainty, and chooses one next step: keep, change, or extend. Participation is not mastery, and a small sample cannot represent every student or establish cause. The next task preserves grade-level demand, required accommodations, language and home-language supports, models, lab safety, and protected thinking time. Existing notes record the finding, limitation, individual check, and teaching and review dates; missing evidence calls for a check, while an untaught plan remains untested until a later review.",
      whyItMatters:
        "Reading individual explanations against one criterion keeps the next teaching step tied to scientific reasoning rather than who talked. Separating feedback use from application and naming who is not represented makes the finding useful without overstating what the work shows.",
      learningArc:
        "December 11’s finding → December 14 plans one question and Think → Share → Write → December 15 rehearses the prompt, revision, and new individual check → December 18 reviews the work and chooses the next step. Keep the same lesson, question, and criterion, then set a realistic follow-up review date rather than assume another PLC session.",
      teacherTakeaways: [
        "An actual lesson context and work marked against the same criterion.",
        "One supported finding, with revision and new-check application kept separate.",
        "One chosen next step and task that preserve grade-level demand and required supports.",
        "A brief individual check, teaching and review dates, and a limitation or open question.",
      ],
    },
  },
];
