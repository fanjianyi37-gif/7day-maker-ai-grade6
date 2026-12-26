import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useState,
} from "cursor/canvas";

type Tab = "round2" | "remain" | "files";

export default function MakerAi04ParentReview() {
  const [tab, setTab] = useState<Tab>("round2");

  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H1>04 家长与开课说明 · 三路对抗审查</H1>
        <Text tone="secondary">
          第二轮家长、学生、老师都判定通过。04 可以发给家庭。下一份开始做 03。
        </Text>
      </Stack>

      <Row gap={16} wrap>
        <Stat value="通过" label="第二轮家长" tone="success" />
        <Stat value="通过" label="第二轮学生" tone="success" />
        <Stat value="通过" label="第二轮老师" tone="success" />
        <Stat value="4 页" label="现行 PDF" />
      </Row>

      <Row gap={8} wrap>
        <Pill active={tab === "round2"} onClick={() => setTab("round2")}>
          第二轮结论
        </Pill>
        <Pill active={tab === "remain"} onClick={() => setTab("remain")}>
          未阻断残留
        </Pill>
        <Pill active={tab === "files"} onClick={() => setTab("files")}>
          现行文件
        </Pill>
      </Row>

      {tab === "round2" && <Round2 />}
      {tab === "remain" && <Remain />}
      {tab === "files" && <Files />}
    </Stack>
  );
}

function Round2() {
  return (
    <Stack gap={16}>
      <Callout tone="success" title="第二轮三路都通过">
        发给家庭后，完成、作业、同意和安全规则能和 05 对上。作业仍归孩子，家长没有必须完成的每晚任务。
      </Callout>
      <Grid columns={3} gap={12}>
        <Card>
          <CardHeader>家长 · 通过</CardHeader>
          <CardBody>
            <Text>仍能看清孩子做什么、自己可以怎样帮、哪些事先问。第 7 天未完成时可记暂缓。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>学生 · 通过</CardHeader>
          <CardBody>
            <Text>作业和想法仍归孩子。第 5 晚补上成片后仍要请人试。挺好玩不能当成过关。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>老师 · 通过</CardHeader>
          <CardBody>
            <Text>结业暂缓、素材口径、第 5 晚步骤都已和 05 对齐。一位老师按 04 说明，另一位按 05 打分，不会说出两套规则。</Text>
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}

function Remain() {
  return (
    <Stack gap={16}>
      <Callout tone="info" title="这些残留没有改变本轮通过结论">
        04 比 05 写得薄，但没有另写一套相反规则。完成标准仍以 05 为准。
      </Callout>
      <Table
        headers={["来源", "残留", "为何未阻断"]}
        rows={[
          ["家长", "结业是/否/暂缓的收口用语写得比 05 薄", "第 7 天未齐会先记暂缓，不会写成最终失败"],
          ["学生", "第 5 晚右栏可被单独摘出来读", "连着左栏和总规则读，补上后仍要请人"],
          ["老师", "第 7 天缺席补做、班级网盘范围没有写全", "还有可补的事先记暂缓；公开链接仍要先问老师"],
        ]}
      />
    </Stack>
  );
}

function Files() {
  return (
    <Stack gap={16}>
      <Text>`/Users/fanjianyi/本地课件/7天成果课_六年级/04_家长与开课说明.html`</Text>
      <Text>`/Users/fanjianyi/本地课件/7天成果课_六年级/04_家长与开课说明.pdf`</Text>
      <Divider />
      <Text tone="secondary">制作顺序：04 已通过，接着做 03 学员成果手册。</Text>
    </Stack>
  );
}
