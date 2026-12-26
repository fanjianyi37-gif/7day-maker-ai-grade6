import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useState,
} from "cursor/canvas";

type Tab = "locked" | "days" | "homework" | "files" | "tools" | "build";

const TABS: { id: Tab; label: string }[] = [
  { id: "locked", label: "已确认" },
  { id: "days", label: "7 次课" },
  { id: "homework", label: "课后完善" },
  { id: "files", label: "6 份文件" },
  { id: "tools", label: "工具分工" },
  { id: "build", label: "制作顺序" },
];

export default function MakerAiCourseProductionPlan() {
  const [tab, setTab] = useState<Tab>("locked");

  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H1>六年级及以上 · 第一阶段 7 天最终方案</H1>
        <Text tone="secondary">
          7 天做个人网页、小游戏、视频、应用。每件作品都在下一次课开头分享。本页已锁定，等你确认后开始制作第 1 份文件。
        </Text>
      </Stack>

      <Callout tone="success" title="本轮范围已锁定">
        歌曲先不做。网页第 1 次课做出来，第 2 次课开头分享。游戏定为一局能玩完的小游戏。每做出一件作品，下节课开头分享。
      </Callout>

      <Row gap={16} wrap>
        <Stat value="六年级+" label="授课对象" />
        <Stat value="7 次" label="本轮只做这些" />
        <Stat value="4 类成果" label="网页 / 游戏 / 视频 / 应用" />
        <Stat value="下节课开头" label="分享上一件作品" />
      </Row>

      <Row gap={8} wrap>
        {TABS.map((item) => (
          <Pill key={item.id} active={tab === item.id} onClick={() => setTab(item.id)}>
            {item.label}
          </Pill>
        ))}
      </Row>

      {tab === "locked" && <Locked />}
      {tab === "days" && <Days />}
      {tab === "homework" && <Homework />}
      {tab === "files" && <Files />}
      {tab === "tools" && <Tools />}
      {tab === "build" && <Build />}
    </Stack>
  );
}

function Locked() {
  return (
    <Stack gap={16}>
      <H2>已确认事项</H2>
      <Table
        headers={["事项", "决定"]}
        rows={[
          ["年龄", "小学六年级及以上"],
          ["本轮范围", "只做第一阶段 7 次课"],
          ["7 天成果", "个人网页、一局能玩完的小游戏、视频、应用"],
          ["歌曲", "本轮先不做"],
          ["课时", "每次 120–150 分钟"],
          ["网页节奏", "第 1 次课做出来，第 2 次课开头分享"],
          ["分享规则", "每做出一件作品，下一次课开头分享"],
          ["课后作业", "每次课后完善作品，并请 1 个人试用，不超过 30 分钟"],
          ["视频工具", "即梦为主，可灵备用"],
          ["第二阶段", "先不做"],
        ]}
      />
    </Stack>
  );
}

function Days() {
  return (
    <Stack gap={16}>
      <H2>7 次课</H2>
      <Text>每次课固定走五步：先想这件作品应该是什么样，看 3 个案例，一步步做出来，布置课后完善，下一次课开头分享。</Text>
      <Table
        headers={["课次", "开头 20–25 分钟", "当堂主任务", "下课交出"]}
        rows={[
          ["1", "认识课程与安全", "网页：先想、看案例、做出第一版", "能打开的个人网页"],
          ["2", "分享个人网页", "游戏：先想、看案例、做出一局能玩完的小游戏", "别人能玩完的一局游戏"],
          ["3", "分享游戏", "视频：先想、看案例、做出 8–15 秒", "静音也能看懂的视频"],
          ["4", "分享视频", "应用：先想、看案例、做出第一版", "别人能按说明完成一件小事"],
          ["5", "分享应用", "把游戏、视频、应用装进个人网页", "作品集网页"],
          ["6", "互玩作品集", "按意见只改一处，补使用说明", "改后的作品集"],
          ["7", "正式展示", "作者先不讲解；再做换题小测", "展示记录 + 小测结果"],
        ]}
      />
      <H3>分享时每人只讲三句</H3>
      <Text>里面有什么。为什么这么做。想听哪一条意见。每人 60–90 秒。</Text>
      <H3>最小完成标准</H3>
      <Table
        headers={["成果", "标准"]}
        rows={[
          ["个人网页", "能打开；别人 30 秒内知道这是谁、能看到什么"],
          ["小游戏", "别人不用讲解就能玩完一局，并知道怎样算完成"],
          ["视频", "8–15 秒；关掉声音也能看懂发生了什么变化"],
          ["应用", "别人能按说明完成一件小事"],
        ]}
      />
    </Stack>
  );
}

function Homework() {
  return (
    <Stack gap={16}>
      <H2>课后完善</H2>
      <Table
        headers={["课后", "作业", "下节课带回"]}
        rows={[
          ["第 1 次后", "完善网页，请 1 个人自己打开", "对方第一句话 + 自己改了哪一处"],
          ["第 2 次后", "完善游戏，请 1 个人自己玩一局", "对方卡在哪 + 自己改了哪一处"],
          ["第 3 次后", "静音把视频放给 1 个人看", "对方说出的变化 + 自己改了哪一处"],
          ["第 4 次后", "请 1 个人按说明使用应用", "做成或卡住的那一步"],
          ["第 5 次后", "请 1 个人从网页找到三件作品", "三件是否都能被找到"],
          ["第 6 次后", "再请 1 个人试用作品集", "对方最想改的一条意见"],
          ["第 7 次后", "把作品集发给一位家人", "准备采纳哪一条及理由"],
        ]}
      />
    </Stack>
  );
}

function Files() {
  return (
    <Stack gap={16}>
      <H2>6 份文件</H2>
      <Table
        headers={["文件", "按本方案要写成什么样"]}
        rows={[
          ["01 主课件", "每次课按五步排页；第 2–5 次课开头留分享页"],
          ["02 教师手册", "写清案例选择、分享计时、示范用另一道题、作业怎么收"],
          ["03 学员手册", "每件作品一页：我先想的、我做的、别人试的、我改的、我分享的三句话"],
          ["04 家长说明", "写清四类成果、课后完善与试用、每次不超过 30 分钟"],
          ["05 验收标准", "四类成果验收卡，加上分享三句话和试用证据"],
          ["06 路演页", "对外讲 7 天做出网页、游戏、视频、应用"],
        ]}
      />
    </Stack>
  );
}

function Tools() {
  return (
    <Stack gap={16}>
      <H2>工具分工</H2>
      <Table
        headers={["用途", "主工具", "备用"]}
        rows={[
          ["思考、写说明、找漏洞", "DeepSeek 对话", "全班默认"],
          ["个人网页", "WorkBuddy", "DeepSeek Harness"],
          ["一局小游戏", "WorkBuddy 或 DeepSeek Harness", "先保证能玩完一局"],
          ["视频分镜与画面", "LiblibAI", "即梦出图也可"],
          ["视频成片", "即梦", "可灵"],
          ["应用", "WorkBuddy", "DeepSeek Harness"],
        ]}
      />
    </Stack>
  );
}

function Build() {
  return (
    <Stack gap={16}>
      <H2>制作顺序</H2>
      <Table
        headers={["顺序", "文件"]}
        rows={[
          ["1", "05 验收标准与样例"],
          ["2", "04 家长与开课说明"],
          ["3", "02 教师手册"],
          ["4", "01 主课件"],
          ["5", "03 学员成果手册"],
          ["6", "06 路演页"],
        ]}
      />
      <Divider />
      <Text>每做完一份，开家长、学生、老师三路对抗性审查。审查未通过，不开始下一份。</Text>
    </Stack>
  );
}
