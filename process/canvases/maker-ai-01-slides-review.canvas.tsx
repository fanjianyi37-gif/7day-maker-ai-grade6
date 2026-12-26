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

type Tab = "round5" | "remain" | "files";

export default function MakerAi01SlidesReview() {
  const [tab, setTab] = useState<Tab>("round5");

  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H1>01 主课件 · 三路对抗审查</H1>
        <Text tone="secondary">
          第五轮家长、学生、老师都判定通过。01 可以投影上课。下一份开始做 06 路演页。
        </Text>
      </Stack>

      <Row gap={16} wrap>
        <Stat value="通过" label="第五轮家长" tone="success" />
        <Stat value="通过" label="第五轮学生" tone="success" />
        <Stat value="通过" label="第五轮老师" tone="success" />
        <Stat value="34 页" label="现行课件" />
      </Row>

      <Row gap={8} wrap>
        <Pill active={tab === "round5"} onClick={() => setTab("round5")}>
          第五轮结论
        </Pill>
        <Pill active={tab === "remain"} onClick={() => setTab("remain")}>
          未阻断残留
        </Pill>
        <Pill active={tab === "files"} onClick={() => setTab("files")}>
          现行文件
        </Pill>
      </Row>

      {tab === "round5" && <Round5 />}
      {tab === "remain" && <Remain />}
      {tab === "files" && <Files />}
    </Stack>
  );
}

function Round5() {
  return (
    <Stack gap={16}>
      <Callout tone="success" title="第五轮三路都通过">
        作业仍归学生。课上已过关后，空泛作业不改成未判定。代课老师可以按投影页执行看见、改记过关、复测、第 7 天补试和结业。
      </Callout>
      <Grid columns={3} gap={12}>
        <Card>
          <CardHeader>家长 · 通过</CardHeader>
          <CardBody>
            <Text>第 1–6 晚仍可拒绝试用，也不能按家长想法重做。过关保持和第 7 天补试没有变成家长任务。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>学生 · 通过</CardHeader>
          <CardBody>
            <Text>第四轮四条必改都已写上。空泛作业不再撤销课上过关，失败句和空泛句也不计入结业 4 次。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>老师 · 通过</CardHeader>
          <CardBody>
            <Text>看见、改记过关、过关保持、复测、第 7 天补试都已能按投影页执行，不必另编规则。</Text>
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
        过关、打分、结业仍以 05 为准。课堂顺序以 02 为准。
      </Callout>
      <Table
        headers={["来源", "残留", "为何未阻断"]}
        rows={[
          ["老师 / 学生 / 家长", "第 04 页页脚仍写“挺好玩记未判定”", "正文已写课上已过关则保持"],
          ["老师 / 学生", "第 10、18、22 页保持过关主要写了挺好玩，没写作业失败", "第 04、14、27、29 页已写失败也保持"],
          ["家长 / 学生 / 老师", "03、04 仍常写只写挺好玩就未判定", "本轮只审 01；收作业和打分以 05 为准"],
          ["老师", "配对、缺席换人、复测分钟仍在 02", "01 负责投影，代课当天同时打开 02"],
        ]}
      />
    </Stack>
  );
}

function Files() {
  return (
    <Stack gap={16}>
      <Text>`/Users/fanjianyi/本地课件/7天成果课_六年级/01_主课件.html`</Text>
      <Divider />
      <Text tone="secondary">制作顺序：05、04、03、02、01 已通过。下一份做 06 路演页。</Text>
    </Stack>
  );
}
